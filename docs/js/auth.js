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

const VILLIFE_CLIENT_ID = "c68beaeb-2b07-4a86-a56f-f40f5a319657";
const VILLIFE_TENANT = "e2b609df-e29d-42c3-84f2-75e4a9390e74";
const VILLIFE_REDIRECT = location.origin + "/signin/";
const VILLIFE_AUTHORITY = "https://login.microsoftonline.com/" + VILLIFE_TENANT + "/oauth2/v2.0";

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
