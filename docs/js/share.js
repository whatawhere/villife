(function () {
  var params = new URLSearchParams(location.search);
  var route = params.get("s") || "";
  var match = route.match(/^\/(playlists|track)\/([A-Za-z0-9._-]{6,64})\/?$/);
  if (!match) return;

  var kind = match[1];
  var shareHash = location.hash;
  history.replaceState(null, "", route + shareHash);

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function decode() {
    var found = shareHash.match(/[#&]d=([A-Za-z0-9_-]+)/);
    if (!found) return null;
    try {
      var text = found[1].replace(/-/g, "+").replace(/_/g, "/");
      while (text.length % 4) text += "=";
      var data = JSON.parse(decodeURIComponent(escape(atob(text))));
      if (!data || typeof data.t !== "string" || !data.t) return null;
      return {
        title: data.t,
        artist: data.a || "",
        artwork: /^https?:\/\//.test(data.c || "") ? data.c : "",
        duration: Number(data.d) || 0,
        source: data.s || "",
        id: data.i || "",
        url: data.u || "",
        album: data.al || ""
      };
    } catch (error) {
      return null;
    }
  }

  function fmt(seconds) {
    var total = Math.max(0, Math.round(seconds));
    var minutes = Math.floor(total / 60);
    var rest = total % 60;
    return minutes + ":" + (rest < 10 ? "0" : "") + rest;
  }

  var icons = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.2 5.4C8 4.7 9.2 4.6 10.2 5.2l8.4 5.4c1 .7 1 2.1 0 2.8l-8.4 5.4c-1 .6-2.2.5-3-.2 1.4-2.4 1.4-10.8 0-13.2z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    player: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
  };

  var track = kind === "track" ? decode() : null;
  var ru = !/^en/i.test(navigator.language || "ru");
  var word = {
    track: ru ? "Трек" : "Track",
    playlist: ru ? "Плейлист" : "Playlist",
    listen: ru ? "Слушать" : "Play",
    copy: ru ? "Скопировать ссылку" : "Copy link",
    copied: ru ? "Ссылка скопирована" : "Link copied",
    player: ru ? "Открыть плеер" : "Open player",
    about: ru ? "Об этом треке" : "About this track",
    none: ru ? "Не удалось открыть трек" : "Couldn't open this track",
    noneText: ru ? "В этой ссылке нет данных о треке. Скорее всего, её скопировали из старой версии Villife. Попросите отправить ссылку заново из обновлённого приложения." : "This link has no track data. It was probably copied from an older version of Villife. Ask for a fresh link from the updated app.",
    list: ru ? "Плейлист в Villife" : "Playlist on Villife",
    listText: ru ? "Плейлисты по ссылке пока не открываются. Откройте плеер и найдите музыку через поиск." : "Playlist links can't be opened yet. Open the player and find music through search."
  };

  var root = document.createElement("div");
  root.className = "share-page";

  function close() {
    root.hidden = true;
    document.documentElement.style.overflow = "";
    history.replaceState(null, "", "/");
  }

  function sideHtml() {
    return '<aside class="share-side"><img src="/villife-flower.png" alt="Villife"><button type="button" data-share-close title="' + esc(word.player) + '" aria-label="' + esc(word.player) + '">' + icons.player + "</button></aside>";
  }

  function render() {
    if (!track) {
      var isList = kind === "playlists";
      root.innerHTML = sideHtml() +
        '<section class="share-main"><div class="share-body"><div class="share-kind">' + esc(isList ? word.playlist : word.track) + "</div>" +
        '<h1 class="share-title is-small">' + esc(isList ? word.list : word.none) + "</h1>" +
        '<div class="share-artist share-note">' + esc(isList ? word.listText : word.noneText) + "</div>" +
        '<div class="share-actions"><button type="button" class="share-play" data-share-close>' + icons.player + esc(word.player) + "</button></div>" +
        '<div class="share-foot">Villife</div></div></section>';
      return;
    }
    var art = track.artwork
      ? '<img src="' + esc(track.artwork) + '" alt="" referrerpolicy="no-referrer">'
      : icons.note;
    var liked = typeof isFavorite === "function" && isFavorite(shareTrackObject());
    root.innerHTML = sideHtml() +
      '<section class="share-main">' +
        '<div class="share-glow">' + (track.artwork ? '<img src="' + esc(track.artwork) + '" alt="" referrerpolicy="no-referrer">' : "") + "</div>" +
        '<div class="share-body"><div class="share-head">' +
          '<div class="share-cover">' + art + "</div><div>" +
            '<div class="share-kind">' + esc(word.track) + "</div>" +
            '<h1 class="share-title">' + esc(track.title) + "</h1>" +
            '<div class="share-artist">' + esc(track.artist) + "</div>" +
            '<div class="share-actions">' +
              '<button type="button" class="share-play" data-share-play>' + icons.play + esc(word.listen) + "</button>" +
              '<button type="button" class="share-round' + (liked ? " is-on" : "") + '" data-share-like aria-label="Нравится">' + icons.heart + "</button>" +
              '<button type="button" class="share-round" data-share-copy>' + icons.link + esc(word.copy) + "</button>" +
            "</div></div></div>" +
          '<button type="button" class="share-row" data-share-play><span>1</span><span>' + esc(track.title) + "</span><span>" + (track.duration ? fmt(track.duration) : "") + "</span></button>" +
          '<div class="share-foot">© ' + new Date().getFullYear() + " Villife</div>" +
        "</div></section>" +
      '<aside class="share-panel"><button type="button" class="share-close" data-share-close aria-label="Закрыть">' + icons.close + "</button>" +
        '<div class="share-kind">' + esc(word.track) + "</div><h2>" + esc(track.title) + "</h2>" +
        '<div class="share-artist">' + esc(track.artist) + "</div>" +
        '<h3>' + esc(word.about) + "</h3>" +
        '<div class="share-album"><div class="share-cover">' + art + "</div><div><strong>" + esc(track.album || track.title) + "</strong><small>" + (track.duration ? fmt(track.duration) : "") + "</small></div></div>" +
      "</aside>";
  }

  function shareTrackObject() {
    var out = {
      title: track.title,
      artist: track.artist,
      artwork: track.artwork,
      duration: track.duration,
      source: track.source,
      id: track.id
    };
    if (track.url) out.url = track.url;
    if (track.album) out.album = track.album;
    return out;
  }

  root.addEventListener("click", function (event) {
    if (event.target.closest("[data-share-close]")) { close(); return; }
    if (event.target.closest("[data-share-play]")) {
      var item = shareTrackObject();
      close();
      if (typeof playAt === "function") playAt([item], 0, "library");
      return;
    }
    if (event.target.closest("[data-share-like]")) {
      if (typeof toggleFavorite !== "function") return;
      toggleFavorite(shareTrackObject());
      var button = root.querySelector("[data-share-like]");
      if (button) button.classList.toggle("is-on", typeof isFavorite === "function" && isFavorite(shareTrackObject()));
      return;
    }
    if (event.target.closest("[data-share-copy]")) {
      navigator.clipboard.writeText(location.href).then(function () {
        var note = document.createElement("div");
        note.textContent = word.copied;
        note.style.cssText = "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);padding:10px 18px;border-radius:999px;background:#fff;color:#000;font-weight:700;font-size:13px;z-index:1200";
        document.body.appendChild(note);
        setTimeout(function () { note.remove(); }, 1800);
      }).catch(function () {});
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !root.hidden) close();
  });

  render();
  document.documentElement.style.overflow = "hidden";
  document.body.appendChild(root);
  if (track && track.artwork) document.title = track.title + " — Villife";
})();
