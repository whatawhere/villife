function villifeProfileKey(profile) {
  return "profile_" + String((profile && (profile.email || profile.username)) || "").toLowerCase();
}

function villifeRestoreProfile(profile) {
  const email = String(profile.email || profile.username || "").toLowerCase();
  if (!email) return profile;
  const merged = Object.assign({}, profile);
  ["signup", "profile_" + email].forEach(key => {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
    if (!saved || typeof saved !== "object") return;
    if (String(saved.email || saved.username || "").toLowerCase() !== email) return;
    if (!merged.photo && saved.photo) merged.photo = saved.photo;
    if (!merged.tint && saved.tint) merged.tint = saved.tint;
    if (!merged.birthDate && saved.birthDate) merged.birthDate = saved.birthDate;
    if (!merged.publicPlaylists && saved.publicPlaylists) merged.publicPlaylists = saved.publicPlaylists;
    if (!merged.playlists && saved.playlists) merged.playlists = saved.playlists;
    if (!merged.following && saved.following) merged.following = saved.following;
    if (!merged.followedArtists && saved.followedArtists) merged.followedArtists = saved.followedArtists;
  });
  return merged;
}

function villifeSaveProfile(profile) {
  try {
    localStorage.setItem("signup", JSON.stringify(profile));
    const key = villifeProfileKey(profile);
    if (key !== "profile_") localStorage.setItem(key, JSON.stringify(profile));
  } catch (e) {}
}

let VILLIFE_CLIENT_ID = "";
let VILLIFE_TENANT = "";
const VILLIFE_REDIRECT = location.origin + "/signin/";
let VILLIFE_AUTHORITY = "";

async function villifeLoadConfig() {
  if (VILLIFE_CLIENT_ID && VILLIFE_TENANT) return;
  try {
    const response = await fetch((window.VLF_API || "") + "/auth/config");
    const config = await response.json();
    VILLIFE_CLIENT_ID = config.clientId || "";
    VILLIFE_TENANT = config.tenant || "";
    VILLIFE_AUTHORITY = "https://login.microsoftonline.com/" + VILLIFE_TENANT + "/oauth2/v2.0";
  } catch (error) {}
}

function villifeBase64url(bytes) {
  let value = "";
  for (const byte of bytes) value += String.fromCharCode(byte);
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function villifeRandom(length) {
  const values = new Uint8Array(length);
  crypto.getRandomValues(values);
  return villifeBase64url(values);
}

function villifeDecodeJwt(token) {
  const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const padded = part + "=".repeat((4 - part.length % 4) % 4);
  return JSON.parse(atob(padded));
}

async function villifeMicrosoftSignIn() {
  await villifeLoadConfig();
  const verifier = villifeRandom(48);
  const state = villifeRandom(24);
  const nonce = villifeRandom(24);
  sessionStorage.setItem("pkce", verifier);
  sessionStorage.setItem("state", state);
  sessionStorage.setItem("nonce", nonce);
  localStorage.setItem("pkce", verifier);
  localStorage.setItem("state", state);
  localStorage.setItem("nonce", nonce);
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  const params = new URLSearchParams({
    client_id: VILLIFE_CLIENT_ID,
    response_type: "code",
    redirect_uri: VILLIFE_REDIRECT,
    scope: "openid profile email User.Read",
    state: state,
    nonce: nonce,
    code_challenge: villifeBase64url(new Uint8Array(digest)),
    code_challenge_method: "S256"
  });
  location.href = VILLIFE_AUTHORITY + "/authorize?" + params.toString();
}

async function villifeServerSession(idToken) {
  const base = window.VLF_API || "";
  if (!base || !idToken) return null;
  try {
    const csrfResponse = await fetch(base + "/auth/csrf", { credentials: "include" });
    const csrf = (await csrfResponse.json()).token;
    const response = await fetch(base + "/auth/social", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf },
      body: JSON.stringify({ idToken: idToken })
    });
    return response.ok ? await response.json() : null;
  } catch (error) {
    return null;
  }
}

async function villifeMicrosoftCallback() {
  await villifeLoadConfig();
  const params = new URLSearchParams(location.search);
  const code = params.get("code");
  const state = params.get("state");
  const error = params.get("error");
  if (error) {
    history.replaceState(null, "", location.pathname);
    return { error: error };
  }
  if (!code) return null;
  history.replaceState(null, "", location.pathname);
  const savedState = sessionStorage.getItem("state") || localStorage.getItem("state");
  if (savedState !== state) return { error: "state_mismatch" };
  const verifier = sessionStorage.getItem("pkce") || localStorage.getItem("pkce");
  const nonce = sessionStorage.getItem("nonce") || localStorage.getItem("nonce");
  const body = new URLSearchParams({
    client_id: VILLIFE_CLIENT_ID,
    grant_type: "authorization_code",
    code: code,
    redirect_uri: VILLIFE_REDIRECT,
    code_verifier: verifier
  });
  try {
    const response = await fetch(VILLIFE_AUTHORITY + "/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString()
    });
    if (!response.ok) return { error: "token_failed" };
    const tokens = await response.json();
    await villifeServerSession(tokens.id_token);
    const claims = villifeDecodeJwt(tokens.id_token);
    if (claims.aud !== VILLIFE_CLIENT_ID || claims.nonce !== nonce) return { error: "invalid_token" };
    let profile = {
      name: claims.name || claims.preferred_username || "Microsoft user",
      username: claims.preferred_username || claims.email || "",
      email: claims.email || claims.preferred_username || "",
      birthDate: "",
      provider: "microsoft",
      method: "microsoft",
      photo: ""
    };
    if (tokens.access_token) {
      try {
        const photo = await fetch("https://graph.microsoft.com/v1.0/me/photo/$value", {
          headers: { Authorization: "Bearer " + tokens.access_token }
        });
        if (photo.ok) {
          const blob = await photo.blob();
          profile.photo = await new Promise(resolve => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => resolve("");
            reader.readAsDataURL(blob);
          });
        }
      } catch (failure) {
        profile.photo = "";
      }
    }
    profile = villifeRestoreProfile(profile);
    villifeSaveProfile(profile);
    localStorage.setItem("session", "active");
    sessionStorage.removeItem("pkce");
    sessionStorage.removeItem("state");
    sessionStorage.removeItem("nonce");
    localStorage.removeItem("pkce");
    localStorage.removeItem("state");
    localStorage.removeItem("nonce");
    return profile;
  } catch (failure) {
    return { error: "token_failed" };
  }
}

const VLF_API = window.VLF_API;
let vlfCsrf = null;

function vlfDeviceName() {
  const agent = navigator.userAgent;
  if (/Windows NT 10/.test(agent)) return "Windows 11";
  if (/Windows/.test(agent)) return "Windows";
  if (/Macintosh/.test(agent)) return "macOS";
  if (/Android/.test(agent)) return "Android";
  if (/iPhone|iPad/.test(agent)) return "iOS";
  if (/Linux/.test(agent)) return "Linux";
  return "Browser";
}

function vlfMessage(id, text) {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
}

async function vlfCsrfToken() {
  if (vlfCsrf) return vlfCsrf;
  const response = await fetch(VLF_API + "/auth/csrf", { credentials: "include" });
  const data = await response.json();
  vlfCsrf = data.token;
  return vlfCsrf;
}

async function vlfJson(path, options) {
  const method = options && options.method ? options.method.toUpperCase() : "GET";
  const headers = Object.assign({ "Content-Type": "application/json" }, options && options.headers);
  if (method !== "GET" && method !== "HEAD") headers["X-CSRF-Token"] = await vlfCsrfToken();
  const response = await fetch(VLF_API + path, Object.assign({ credentials: "include", headers }, options, { headers }));
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || ("HTTP " + response.status));
  return data;
}

function vlfInitEmail() {
  const toggle = document.getElementById("vlf-email-toggle");
  const form = document.getElementById("vlf-email-form");
  if (!toggle || !form) return;
  toggle.addEventListener("click", () => {
    form.hidden = !form.hidden;
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const email = document.getElementById("vlf-email-address").value.trim();
    const code = document.getElementById("vlf-email-code").value.trim();
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    try {
      if (!code) {
        await vlfJson("/auth/email/request", {
          method: "POST",
          body: JSON.stringify({ email })
        });
        vlfMessage("vlf-email-status", "Код отправлен на " + email);
        document.getElementById("vlf-email-code").focus();
      } else {
        await vlfJson("/auth/email/verify", {
          method: "POST",
          body: JSON.stringify({ email, code })
        });
        vlfMessage("vlf-email-status", "Вход выполнен");
        location.href = "/profile/";
      }
    } catch (error) {
      vlfMessage("vlf-email-status", "Ошибка: " + error.message);
    } finally {
      button.disabled = false;
    }
  });
}

function vlfInitQr() {
  const toggle = document.getElementById("vlf-qr-toggle");
  const panel = document.getElementById("vlf-qr-panel");
  if (!toggle || !panel) return;
  let timer = null;
  toggle.addEventListener("click", async () => {
    panel.hidden = !panel.hidden;
    if (panel.hidden || timer) return;
    try {
      const session = await vlfJson("/auth/qr/create", {
        method: "POST",
        body: JSON.stringify({ device: vlfDeviceName() })
      });
      const target = "https://villife.org/qr/?session=" + encodeURIComponent(session.session) + "&device=" + encodeURIComponent(session.device);
      const image = document.getElementById("vlf-qr-image");
      const link = document.createElement("img");
      link.src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(target);
      link.alt = "QR code";
      image.innerHTML = "";
      image.appendChild(link);
      vlfMessage("vlf-qr-status", "Отсканируй QR в приложении Villife на телефоне");
      timer = setInterval(async () => {
        try {
          const state = await vlfJson("/auth/qr/status?session=" + encodeURIComponent(session.session));
          if (state.status === "approved") {
            clearInterval(timer);
            vlfMessage("vlf-qr-status", "Вход подтверждён");
            location.href = "/profile/";
          } else if (state.status === "denied") {
            clearInterval(timer);
            vlfMessage("vlf-qr-status", "Вход отклонён");
          } else if (state.status === "expired") {
            clearInterval(timer);
            vlfMessage("vlf-qr-status", "Код устарел — открой заново");
          }
        } catch (error) {
          clearInterval(timer);
          vlfMessage("vlf-qr-status", "Ошибка: " + error.message);
        }
      }, 1000);
    } catch (error) {
      vlfMessage("vlf-qr-status", "Ошибка: " + error.message);
    }
  });
}

function vlfInitPassword() {
  const toggle = document.getElementById("vlf-pass-toggle");
  const form = document.getElementById("vlf-pass-form");
  if (!toggle || !form) return;
  toggle.addEventListener("click", () => {
    form.hidden = !form.hidden;
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const email = document.getElementById("vlf-pass-email").value.trim();
    const password = document.getElementById("vlf-pass-password").value;
    try {
      await vlfJson("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      vlfMessage("vlf-pass-status", "Вход выполнен");
      location.href = "/profile/";
    } catch (error) {
      vlfMessage("vlf-pass-status", "Ошибка: " + error.message);
    }
  });
}

vlfInitEmail();
vlfInitPassword();
vlfInitQr();
