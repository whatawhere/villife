(function () {
  const ru = () => lang !== "en";
  const tx = (a, b) => (ru() ? a : b);
  const store = {
    get(key, fallback) { try { const value = localStorage.getItem(key); return value === null ? fallback : value; } catch (error) { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, String(value)); } catch (error) {} }
  };

  const icons = {
    heart: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-8.5-5.4-8.5-11A4.7 4.7 0 0 1 12 7.2 4.7 4.7 0 0 1 20.5 10c0 5.6-8.5 11-8.5 11Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="lib-pin"><path d="m14.5 3 6.5 6.5-2.2.7-3.3 3.3.3 3.7-1.6 1.6-3.6-3.6L5 20l-1-1 4.8-5.1-3.6-3.6 1.6-1.6 3.7.3 3.3-3.3z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.2 12a7.8 7.8 0 1 0 2.4-5.6"/><path d="M4.2 4.6v3.8H8"/><path d="M12 8v4.2l2.8 1.8"/></svg>',
    lib: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="4" height="16" rx="1.3"/><rect x="9.5" y="4" width="4" height="16" rx="1.3"/><path d="M15.6 5.8l3.4-.9 2.6 13-3.4.9z"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="9" r="4.4"/><path d="M3.5 21a8.5 8.5 0 0 1 17 0z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.2 5.4C8 4.7 9.2 4.6 10.2 5.2l8.4 5.4c1 .7 1 2.1 0 2.8l-8.4 5.4c-1 .6-2.2.5-3-.2 1.4-2.4 1.4-10.8 0-13.2z"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 7h3.2c1.5 0 2.8.7 3.6 1.9l3.4 5.2c.8 1.2 2.1 1.9 3.6 1.9h3.2"/><path d="M3.5 17h3.2c1.5 0 2.8-.7 3.6-1.9M13.7 8.9c.8-1.2 2.1-1.9 3.6-1.9h3.2"/><path d="m18 4.7 2.6 2.3L18 9.3M18 14.7l2.6 2.3L18 19.3"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4L4 9m0-5v5h5M4 13a8 8 0 0 0 14 4l2-2m0 5v-5h-5"/></svg>',
    radio: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.2 5.4C8 4.7 9.2 4.6 10.2 5.2l8.4 5.4c1 .7 1 2.1 0 2.8l-8.4 5.4c-1 .6-2.2.5-3-.2 1.4-2.4 1.4-10.8 0-13.2z"/></svg>'
  };

  homeText.ru.favorites_liked = "Любимые";
  const baseArtistHtml = artistHtml;
  window.artistHtml = function (entity) {
    const html = baseArtistHtml(entity);
    if (!html || !entity || !entity.source) return html;
    const source = String(entity.source).toLowerCase();
    return '<span class="src-dot" data-src="' + esc(source) + '"></span>' + html;
  };
  const sourceNames = { youtube: "YouTube", soundcloud: "SoundCloud", spotify: "Spotify", yandex: "Yandex Music", deezer: "Deezer", local: "Villife" };
  const sourceColors = { youtube: "#ff2a2a", soundcloud: "#ff5500", spotify: "#1db954", yandex: "#ffcc00", deezer: "#a238ff" };

  const nav = { stack: [{ kind: "view", name: "search" }], index: 0, silent: false };

  function currentEntry() { return nav.stack[nav.index]; }
  function pushEntry(entry) {
    if (nav.silent) return;
    const current = currentEntry();
    if (current && current.kind === entry.kind && (entry.kind === "view" ? current.name === entry.name : current.ref === entry.ref)) return;
    nav.stack = nav.stack.slice(0, nav.index + 1);
    nav.stack.push(entry);
    if (nav.stack.length > 60) nav.stack.shift();
    nav.index = nav.stack.length - 1;
    syncNavButtons();
  }
  function syncNavButtons() {
    $("nav-back").disabled = nav.index <= 0;
    $("nav-forward").disabled = nav.index >= nav.stack.length - 1;
  }
  function restoreEntry(entry) {
    nav.silent = true;
    try {
      if (entry.kind === "view") showView(entry.name);
      else if (entry.kind === "playlist") {
        showView("favorites");
        openPlaylist(entry.ref);
      }
    } finally { nav.silent = false; }
    scheduleLib();
  }
  function go(delta) {
    const next = nav.index + delta;
    if (next < 0 || next >= nav.stack.length) return;
    nav.index = next;
    restoreEntry(nav.stack[next]);
    syncNavButtons();
  }

  const baseShowView = showView;
  window.showView = function (next) {
    baseShowView(next);
    if (next !== "settings") pushEntry({ kind: "view", name: next });
    document.querySelector('[data-go="settings"]').classList.toggle("active", !$("view-settings").hidden);
    $("nav-home").classList.toggle("active", next === "search" || next === "wave");
    scheduleLib();
  };
  const baseOpenPlaylist = openPlaylist;
  window.openPlaylist = function (playlist) {
    if (!nav.silent && ["queue", "history", "wave", "settings"].includes(view)) baseShowView("favorites");
    pushEntry({ kind: "playlist", ref: playlist });
    scheduleLib();
    return baseOpenPlaylist(playlist);
  };
  const baseCloseSettings = closeSettings;
  window.closeSettings = function (restore) {
    baseCloseSettings(restore);
    document.querySelector('[data-go="settings"]').classList.remove("active");
  };

  document.addEventListener("click", event => {
    const target = event.target.closest("[data-go]");
    if (!target) return;
    const name = target.dataset.go;
    if (name === "settings") {
      if (!$("view-settings").hidden && !$("view-settings").classList.contains("is-closing")) closeSettings(true);
      else showView("settings");
      document.querySelector('[data-go="settings"]').classList.toggle("active", !$("view-settings").hidden);
    } else showView(name);
  });
  $("nav-back").addEventListener("click", () => {
    if ($("artist-detail").style.display !== "none") { $("artist-back").click(); return; }
    go(-1);
  });
  $("nav-forward").addEventListener("click", () => go(1));

  function playlistArt(playlist) {
    const art = playlist.artwork || (Array.isArray(playlist.tracks) && (playlist.tracks.find(item => item && item.artwork) || {}).artwork);
    return art ? '<img src="' + esc(art) + '" alt="" loading="lazy" draggable="false">' : icons.note;
  }
  function likedPlaylist() {
    return { id: "villife-favorites", source: "local", type: "playlist", title: ht("favorites_liked"), tracks: favorites, isFavorites: true };
  }
  function totalMinutes(tracks) {
    return Math.max(0, Math.round(tracks.reduce((sum, item) => sum + (Number(item && item.duration) || 0), 0) / 60));
  }

  let libFilter = store.get("vl_lib_filter", "all");
  let libSort = store.get("vl_lib_sort", "recent");
  let libQuery = "";
  let libFrame = 0;
  let libMode = "library";
  function scheduleLib() {
    if (libFrame) return;
    libFrame = requestAnimationFrame(() => { libFrame = 0; renderLibPanel(); });
  }

  function activeLibKey() {
    if ($("artist-detail").style.display !== "none") return "";
    if ($("playlist-detail").style.display !== "none" && activePlaylist) return activePlaylist.isFavorites ? "liked" : "pl:" + activePlaylist.id;
    if (view === "history") return "history";
    if (view === "library") return "library";
    return "";
  }

  function libItem(key, artClass, art, title, sub, attrs) {
    return '<button type="button" class="lib-item' + (activeLibKey() === key ? " active" : "") + '" data-lib-key="' + esc(key) + '" ' + (attrs || "") + ">" +
      '<span class="lib-art ' + artClass + '">' + art + "</span>" +
      '<span class="lib-copy"><strong>' + esc(title) + "</strong><small>" + sub + "</small></span></button>";
  }

  function renderAccount() {
    const account = loadAccount();
    const avatar = $("lib-avatar");
    const photo = account && account.photo;
    const initials = account ? accountInitials(account) : "";
    const nick = account ? String(account.username || account.name || "").trim() : "";
    const signature = (photo || "") + "|" + initials + "|" + nick;
    if (avatar.dataset.sig === signature) return;
    avatar.dataset.sig = signature;
    avatar.innerHTML = photo ? '<img src="' + esc(photo) + '" alt="">' : (account && initials ? esc(initials) : icons.person);
    $("lib-nick").textContent = nick || tx("Войти", "Sign in");
  }
  function queueItem(track, index) {
    const art = track.artwork ? '<img src="' + esc(track.artwork) + '" alt="" loading="lazy" draggable="false">' : icons.note;
    return '<button type="button" class="lib-item' + (index === qIndex ? " active" : "") + '" data-lib-q="' + index + '"><span class="lib-art">' + art + '</span><span class="lib-copy"><strong>' +
      esc(track.title || "") + "</strong><small>" + esc(track.artist || "") + "</small></span></button>";
  }
  function renderQueuePanel(list) {
    if (!queue.length) { list.innerHTML = '<div class="lib-empty">' + tx("Очередь пуста", "The queue is empty") + "</div>"; return; }
    const parts = [];
    if (qIndex >= 0 && queue[qIndex]) parts.push('<div class="lib-section">' + tx("Сейчас играет", "Now playing") + "</div>" + queueItem(queue[qIndex], qIndex));
    const next = [];
    for (let i = qIndex + 1; i < queue.length && next.length < 200; i++) next.push(queueItem(queue[i], i));
    if (next.length) parts.push('<div class="lib-section">' + tx("Далее", "Next up") + "</div>" + next.join(""));
    list.innerHTML = parts.join("");
  }
  function toggleQueuePanel() {
    libMode = libMode === "queue" ? "library" : "queue";
    renderLibPanel();
  }
  function renderLibPanel() {
    const list = $("lib-list");
    if (!list) return;
    const panel = $("lib-panel");
    panel.classList.toggle("queue-mode", libMode === "queue");
    $("lib-queue").classList.toggle("active", libMode === "queue");
    $("lib-title-text").textContent = libMode === "queue" ? tx("Очередь", "Queue") : tx("Ваша библиотека", "Your library");
    renderAccount();
    if (libMode === "queue") { renderQueuePanel(list); return; }
    $("lib-create-text").textContent = tx("Создать", "Create");
    $("lib-sort-text").textContent = libSort === "recent" ? tx("Недавние", "Recent") : tx("По алфавиту", "A–Z");
    $("lib-filter-input").placeholder = tx("Поиск в библиотеке", "Search your library");
    document.querySelectorAll("[data-lib-filter]").forEach(chip => chip.setAttribute("aria-pressed", String(chip.dataset.libFilter === libFilter)));
    const query = libQuery.trim().toLocaleLowerCase();
    const match = text => !query || String(text || "").toLocaleLowerCase().includes(query);
    const parts = [];
    const showPlaylists = libFilter === "all" || libFilter === "playlists";
    const showArtists = libFilter === "all" || libFilter === "artists";
    const showOther = libFilter === "all" || libFilter === "tracks";
    if (showPlaylists) {
      const items = [];
      if (match(ht("favorites_liked"))) {
        items.push({ pinned: true, html: libItem("liked", "liked", icons.heart, ht("favorites_liked"), icons.pin + trackCountText(favorites.length), 'data-lib-liked="1"') });
      }
      let saved = savedPlaylists.map((playlist, index) => ({ playlist, index })).filter(item => match(item.playlist.title));
      saved = libSort === "alpha"
        ? saved.sort((a, b) => String(a.playlist.title || "").localeCompare(String(b.playlist.title || "")))
        : saved.reverse();
      saved.forEach(item => {
        const count = Array.isArray(item.playlist.tracks) ? item.playlist.tracks.length : Number(item.playlist.trackCount) || 0;
        items.push({ html: libItem("pl:" + item.playlist.id, "", playlistArt(item.playlist), item.playlist.title || t("playlist"), trackCountText(count), 'data-lib-playlist="' + item.index + '"') });
      });
      items.forEach(item => parts.push(item.html));
    }
    if (showArtists) {
      let artists = favoriteArtists().filter(item => match(item.name));
      if (libSort === "alpha") artists = artists.sort((a, b) => a.name.localeCompare(b.name));
      artists.forEach((item, index) => {
        const art = item.track.artwork ? '<img src="' + esc(item.track.artwork) + '" alt="" loading="lazy" draggable="false">' : icons.person;
        const attr = item.artistId && item.source !== "spotify" ? 'data-artist="' + esc(item.artistId) + '"' : 'data-artist-name="' + esc(item.name) + '"';
        parts.push('<button type="button" class="lib-item" data-lib-artist="' + index + '" ' + attr + '><span class="lib-art round">' + art + '</span><span class="lib-copy"><strong>' +
          esc(item.name) + "</strong><small>" + tx("Исполнитель", "Artist") + "</small></span></button>");
      });
    }
    if (showOther) {
      if (match(t("nav_library"))) parts.push(libItem("library", "", icons.lib, t("nav_library"), trackCountText(lib.length), 'data-lib-view="library"'));
      if (match(ht("history_title"))) parts.push(libItem("history", "", icons.clock, ht("history_title"), trackCountText(historyTracks.length), 'data-lib-view="history"'));
    }
    list.innerHTML = parts.length ? parts.join("") : '<div class="lib-empty">' + tx("Ничего не найдено", "Nothing found") + "</div>";
  }

  $("lib-list").addEventListener("click", event => {
    const queued = event.target.closest("[data-lib-q]");
    if (queued) { playAt(queue, parseInt(queued.dataset.libQ, 10), undefined, true); return; }
    const artist = event.target.closest("[data-lib-artist]");
    if (artist) {
      showView("favorites");
      openArtistFromLink(artist);
      return;
    }
    const liked = event.target.closest("[data-lib-liked]");
    if (liked) {
      openPlaylist(likedPlaylist());
      return;
    }
    const playlist = event.target.closest("[data-lib-playlist]");
    if (playlist) {
      const item = savedPlaylists[parseInt(playlist.dataset.libPlaylist, 10)];
      if (item) openPlaylist(item);
      return;
    }
    const target = event.target.closest("[data-lib-view]");
    if (target) showView(target.dataset.libView);
  });

  document.querySelectorAll("[data-lib-filter]").forEach(chip => {
    chip.addEventListener("click", () => {
      libFilter = libFilter === chip.dataset.libFilter ? "all" : chip.dataset.libFilter;
      store.set("vl_lib_filter", libFilter);
      renderLibPanel();
    });
  });
  $("lib-sort").addEventListener("click", () => {
    libSort = libSort === "recent" ? "alpha" : "recent";
    store.set("vl_lib_sort", libSort);
    renderLibPanel();
  });
  $("lib-search-btn").addEventListener("click", () => {
    const box = $("lib-filter");
    box.hidden = !box.hidden;
    if (box.hidden) { libQuery = ""; $("lib-filter-input").value = ""; renderLibPanel(); }
    else $("lib-filter-input").focus();
  });
  $("lib-filter-input").addEventListener("input", event => { libQuery = event.target.value; renderLibPanel(); });
  $("lib-create").addEventListener("click", () => {
    const base = tx("Мой плейлист", "My playlist");
    const used = savedPlaylists.filter(item => String(item.title || "").startsWith(base)).length;
    const playlist = { id: "local-" + Date.now(), source: "local", type: "playlist", title: base + " № " + (used + 1), tracks: [] };
    savedPlaylists.push(playlist);
    savePlaylists();
    saveLib();
    renderLibPanel();
    openPlaylist(playlist);
  });
  $("lib-eq").addEventListener("click", () => setFxPopover(!fxPopoverOpen()));
  $("lib-queue").addEventListener("click", toggleQueuePanel);
  $("pl-queue").addEventListener("click", toggleQueuePanel);
  const baseRenderQueue = renderQueue;
  window.renderQueue = function (preserve) { baseRenderQueue(preserve); if (libMode === "queue") scheduleLib(); };

  const npPref = () => store.get("vl_np_panel", "on") !== "off";
  function npTrack() { return qIndex >= 0 ? queue[qIndex] : null; }
  function syncLikeButtons() {
    const track = npTrack();
    ["np-panel-like", "pl-like"].forEach(id => {
      const button = $(id);
      if (!button.firstChild) button.innerHTML = favoriteIconSvg();
      button.classList.toggle("is-liked", !!track && isFavorite(track));
    });
  }
  function renderNpPanel() {
    const track = npTrack();
    const app = $("app");
    const on = !!track && npPref();
    app.classList.toggle("has-np", on);
    $("np-panel-toggle").setAttribute("aria-pressed", String(npPref()));
    if (!track) return;
    $("np-panel-art").innerHTML = artHtml(track);
    $("np-panel-title").textContent = track.title || "";
    $("np-panel-artist").innerHTML = baseArtistHtml(track);
    $("np-panel-bg").style.setProperty("--np-art", track.artwork ? 'url("' + String(track.artwork).replace(/"/g, "%22") + '")' : "none");
    const names = Array.isArray(track.artistNames) && track.artistNames.length ? track.artistNames : String(track.artist || "").split(",").map(name => name.trim()).filter(Boolean);
    $("np-credits").hidden = !names.length;
    $("np-credits-title").textContent = "Credits";
    $("np-credit-name").textContent = names.join(", ");
    $("np-credit-role").textContent = tx("Исполнитель", "Artist");
    $("np-credit-open").textContent = tx("Открыть", "Open");
    const album = track.album || track.albumTitle;
    $("np-album").hidden = !album;
    if (album) {
      $("np-album-label").textContent = tx("Альбом", "Album");
      $("np-album-name").textContent = String(album) + (track.year ? " • " + track.year : "");
      $("np-album-art").innerHTML = track.artwork ? '<img src="' + esc(track.artwork) + '" alt="">' : "";
    }
    const source = String(track.source || "").toLowerCase();
    $("np-source").hidden = !source;
    $("np-source-label").textContent = tx("Источник аудио", "Audio source");
    $("np-source-name").innerHTML = '<span class="np-source-dot" style="background:' + (sourceColors[source] || "#666") + '">' + icons.play.replace("<svg", '<svg width="8" height="8"') + "</span>" + esc(sourceNames[source] || source);
    syncLikeButtons();
  }

  const baseRenderPlayer = renderPlayer;
  window.renderPlayer = function () {
    baseRenderPlayer();
    renderNpPanel();
  };
  const baseSyncLike = syncNowPlayingLike;
  window.syncNowPlayingLike = function () {
    baseSyncLike();
    syncLikeButtons();
  };

  ["np-panel-like", "pl-like"].forEach(id => $(id).addEventListener("click", () => {
    const track = npTrack();
    if (track) toggleFavorite(track);
    syncLikeButtons();
  }));
  $("np-credit-open").addEventListener("click", () => openTrackArtist(npTrack()));
  $("pl-more").addEventListener("click", event => {
    const track = npTrack();
    if (!track) return;
    const rect = event.currentTarget.getBoundingClientRect();
    openTrackMenu(rect.left, rect.top - 8, track);
  });
  $("np-panel-toggle").addEventListener("click", () => {
    store.set("vl_np_panel", npPref() ? "off" : "on");
    renderNpPanel();
  });

  const menu = document.createElement("div");
  menu.className = "app-menu";
  menu.hidden = true;
  document.body.appendChild(menu);
  function closeMenu() { menu.hidden = true; $("app-menu-btn").setAttribute("aria-expanded", "false"); }
  $("app-menu-btn").addEventListener("click", event => {
    event.stopPropagation();
    if (!menu.hidden) { closeMenu(); return; }
    const items = [
      [tx("Настройки", "Settings"), () => showView("settings")],
      [tx("Профиль", "Profile"), () => showView("profile")],
      [tx("Мини-плеер", "Mini player"), () => toggleMiniPlayer()],
      [tx("Полный экран", "Fullscreen"), () => toggleFullscreenMode()]
    ];
    menu.innerHTML = "";
    items.forEach(item => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = item[0];
      button.addEventListener("click", () => { closeMenu(); item[1](); });
      menu.appendChild(button);
    });
    const rect = event.currentTarget.getBoundingClientRect();
    menu.style.left = rect.left + "px";
    menu.style.top = rect.bottom + 6 + "px";
    menu.hidden = false;
    event.currentTarget.setAttribute("aria-expanded", "true");
  });
  document.addEventListener("pointerdown", event => { if (!menu.hidden && !event.target.closest(".app-menu, #app-menu-btn")) closeMenu(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

  function enhanceDetail() {
    const heading = document.querySelector("#playlist-detail .detail-heading");
    if (!heading.querySelector("#detail-shuffle")) {
      const actions = document.createElement("div");
      actions.className = "detail-actions";
      const play = $("detail-play");
      play.parentNode.insertBefore(actions, play);
      actions.appendChild(play);
      const shuffle = document.createElement("button");
      shuffle.type = "button";
      shuffle.id = "detail-shuffle";
      shuffle.className = "detail-round";
      shuffle.innerHTML = icons.shuffle;
      actions.appendChild(shuffle);
      shuffle.addEventListener("click", () => {
        const tracks = activePlaylistTracks.filter(track => track && (trackSrc(track) || track.source === "spotify"));
        if (!tracks.length) return;
        if (!shuffleEnabled) toggleShuffle();
        playAt(activePlaylistTracks, activePlaylistTracks.indexOf(tracks[Math.floor(Math.random() * tracks.length)]), "playlist");
      });
    }
    if (!$("detail-recs")) {
      const recs = document.createElement("section");
      recs.id = "detail-recs";
      recs.className = "detail-recs";
      recs.hidden = true;
      $("playlist-detail").appendChild(recs);
    }
  }

  let recsPool = [];
  function renderRecs() {
    enhanceDetail();
    const box = $("detail-recs");
    const isLiked = !!activePlaylist && activePlaylist.isFavorites;
    if (!isLiked) { box.hidden = true; return; }
    const have = new Set(favorites.map(item => String(item.id)));
    const unique = [];
    const seen = new Set();
    historyTracks.concat(lib, recsPool).forEach(track => {
      if (!track || !track.id || have.has(String(track.id)) || seen.has(String(track.id)) || isNotInterested(track)) return;
      seen.add(String(track.id));
      unique.push(track);
    });
    const shown = unique.slice(0, 8);
    box.hidden = !shown.length;
    box.innerHTML = '<div class="recs-head"><div><h2>' + tx("Рекомендуется для вас", "Recommended for you") + "</h2><p>" +
      tx("Треки, которые мы выбрали для добавления в список понравившихся песен", "Tracks we picked to add to your liked songs") +
      '</p></div><button type="button" class="recs-refresh" id="recs-refresh" aria-label="' + tx("Обновить", "Refresh") + '">' + icons.refresh + "</button></div>" +
      '<div class="list recs-list">' + shown.map((track, index) =>
        '<div class="row recs-row" data-rec="' + index + '"><div class="row-art">' + artHtml(track) + '</div><div class="row-info"><div class="row-title">' + esc(track.title) +
        '</div><div class="row-sub"><span class="t">' + artistHtml(track) + '</span></div></div><div class="row-actions"><button class="btn btn-ghost btn-icon btn-sm favorite-button favorite-control" data-rec-like="' + index +
        '" aria-label="' + esc(ht("search_favorite_add")) + '">' + favoriteIconSvg() + '</button><span class="row-dur">' + fmt(track.duration) + "</span></div></div>").join("") + "</div>";
    box._shown = shown;
  }
  document.addEventListener("click", event => {
    const box = $("detail-recs");
    if (!box || !box._shown) return;
    const like = event.target.closest("[data-rec-like]");
    if (like && box.contains(like)) {
      event.stopPropagation();
      toggleFavorite(box._shown[parseInt(like.dataset.recLike, 10)]);
      if (activePlaylist && activePlaylist.isFavorites) { activePlaylist.tracks = favorites; activePlaylistTracks = favorites; renderPlaylistDetail(activePlaylist, favorites); }
      renderRecs();
      return;
    }
    const row = event.target.closest("[data-rec]");
    if (row && box.contains(row) && !event.target.closest(".artist-link")) playAt(box._shown, parseInt(row.dataset.rec, 10), "recs");
    const refresh = event.target.closest("#recs-refresh");
    if (refresh) {
      const seed = favorites[Math.floor(Math.random() * favorites.length)] || historyTracks[0];
      if (!seed) return;
      getJson("/api/search?q=" + encodeURIComponent(seed.artist || seed.title || "")).then(data => {
        recsPool = Array.isArray(data) ? uniqueSearchTracks(data).filter(track => trackSrc(track)) : [];
        renderRecs();
      }).catch(() => renderRecs());
    }
  }, true);

  const baseRenderPlaylistDetail = renderPlaylistDetail;
  window.renderPlaylistDetail = function (playlist, tracks) {
    baseRenderPlaylistDetail(playlist, tracks);
    const sub = $("detail-sub");
    if (playlist.isFavorites) {
      sub.innerHTML = '<span class="detail-chip">' + tx("Вы", "You") + " • " + trackCountText(tracks.length).replace(/\s+/, " ") + ", " + totalMinutes(tracks) + " " + tx("мин", "min") + "</span>";
    } else {
      const count = trackCountText(tracks.length);
      sub.innerHTML = '<span class="detail-chip">' + (playlist.artist ? esc(playlist.artist) + " • " : "") + count + (tracks.length ? ", " + totalMinutes(tracks) + " " + tx("мин", "min") : "") + "</span>";
    }
    $("detail-play").querySelector("span").textContent = tx("Слушать", "Play");
    $("playlist-detail").style.setProperty("--detail-art", playlist.isFavorites ? "none" : 'url("' + String((playlist.artwork || (tracks.find(item => item && item.artwork) || {}).artwork || "")).replace(/"/g, "%22") + '")');
    document.querySelector("#playlist-detail").classList.toggle("has-detail-art", !playlist.isFavorites && !!(playlist.artwork || tracks.some(item => item && item.artwork)));
    renderRecs();
    scheduleLib();
  };

  const baseSavePlaylists = savePlaylists;
  window.savePlaylists = function () { baseSavePlaylists(); scheduleLib(); };
  const baseSaveFavorites = saveFavorites;
  window.saveFavorites = function () {
    baseSaveFavorites();
    if ($("playlist-detail").style.display !== "none" && activePlaylist && activePlaylist.isFavorites) {
      activePlaylist.tracks = favorites;
      activePlaylistTracks = favorites;
      renderPlaylistDetail(activePlaylist, favorites);
    }
    scheduleLib();
  };
  const baseSaveLib = saveLib;
  window.saveLib = function () { baseSaveLib(); scheduleLib(); };
  const baseRecordHistory = recordHistory;
  window.recordHistory = function (track) { baseRecordHistory(track); scheduleLib(); };
  const baseApplyI18n = applyI18n;
  window.applyI18n = function () { baseApplyI18n(); scheduleLib(); renderNpPanel(); picks.render(); };

  const picks = (function () {
    const host = document.createElement("section");
    host.id = "home-picks";
    host.className = "home-picks";
    host.hidden = true;
    $("home-hero").after(host);
    let pool = [];
    let index = 0;
    let loading = false;
    let seeded = false;

    function shuffled(list) {
      const copy = list.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    function baseList() {
      const seen = new Set();
      return favorites.concat(historyTracks, lib).filter(track => {
        if (!track || !track.id || seen.has(String(track.id)) || isNotInterested(track)) return false;
        seen.add(String(track.id));
        return true;
      });
    }
    async function fill(force) {
      if (loading) return;
      loading = true;
      const base = baseList();
      const have = new Set(base.map(track => String(track.id)));
      let fresh = [];
      const seed = base.length ? base[Math.floor(Math.random() * base.length)] : null;
      if (seed) {
        try {
          const data = await getJson("/api/search?q=" + encodeURIComponent(seed.artist || seed.title || ""));
          fresh = Array.isArray(data) ? uniqueSearchTracks(data).filter(track => track && !have.has(String(track.id)) && trackSrc(track) && !isNotInterested(track)) : [];
        } catch (error) { fresh = []; }
      }
      pool = shuffled(fresh).slice(0, 10).concat(shuffled(base).slice(0, Math.max(0, 12 - Math.min(fresh.length, 10))));
      index = 0;
      seeded = true;
      loading = false;
      render();
    }
    function openMix() {
      const list = pool.filter(track => track && trackSrc(track));
      if (!list.length) return;
      const names = [];
      list.forEach(track => { if (track.artist && !names.includes(track.artist) && names.length < 3) names.push(track.artist); });
      openPlaylist({ id: "mix-" + Date.now(), type: "playlist", source: "local", title: tx("Радио", "Radio"), artist: names.join(", "), artwork: list[0].artwork, tracks: list });
    }
    function layout() {
      const widths = [350, 252, 196, 150, 120];
      host.querySelectorAll(".pick").forEach((node, i) => {
        const offset = i - index;
        const abs = Math.abs(offset);
        let x = 0;
        if (offset !== 0) {
          const dir = offset > 0 ? 1 : -1;
          x = 175 + 72;
          for (let k = 1; k < abs; k++) x += widths[Math.min(k, 4)] + 44;
          x += widths[Math.min(abs, 4)] / 2;
          x *= dir;
        }
        const scale = offset === 0 ? 1 : widths[Math.min(abs, 4)] / 350;
        node.style.transform = "translate(calc(-50% + " + x + "px), " + (offset === 0 ? 0 : (350 - widths[Math.min(abs, 4)]) / 2 - 20) + "px) scale(" + scale + ")";
        node.style.opacity = abs > 3 ? 0 : offset === 0 ? 1 : Math.max(0.25, 0.8 - (abs - 1) * 0.25);
        node.style.zIndex = String(10 - abs);
        node.style.pointerEvents = abs > 3 ? "none" : "";
        node.classList.toggle("active", offset === 0);
      });
      const track = pool[index];
      if (track) {
        host.querySelector(".picks-title").textContent = track.title || "";
        host.querySelector(".picks-artist").textContent = track.artist || "";
      }
      host.querySelectorAll(".picks-dots i").forEach((dot, i) => dot.classList.toggle("on", i === index));
    }
    function pickCard(track, i) {
      return '<button type="button" class="shelf-card" data-pick="' + i + '"><span class="shelf-art">' + artHtml(track) + "</span><strong>" + esc(track.title || "") + "</strong><small>" + esc(track.artist || "") + "</small></button>";
    }
    function stackCard() {
      const covers = pool.filter(track => track && track.artwork).slice(0, 4);
      const names = [];
      pool.forEach(track => { if (track.artist && !names.includes(track.artist) && names.length < 3) names.push(track.artist); });
      const layers = (covers.length ? covers : pool.slice(0, 1)).map((track, k) => '<span class="stack-layer" style="--k:' + k + '">' + artHtml(track) + "</span>").reverse().join("");
      return '<button type="button" class="shelf-card stack-card" data-radio="1"><span class="shelf-art stack">' + layers + "</span><strong>" + tx("Радио", "Radio") + "</strong><small>" + esc(names.join(", ")) + "</small></button>";
    }
    function render() {
      const visible = !lastQuery.trim() && !!pool.length;
      host.hidden = !visible;
      document.body.classList.toggle("home-picks-on", visible);
      if (!visible) return;
      host.innerHTML = '<div class="shelf"><h2>' + tx("Подобрано для вас", "Picked for you") + '</h2><div class="shelf-row">' + stackCard() + pool.map(pickCard).join("") + "</div></div>";
    }
    host.addEventListener("click", event => {
      if (event.target.closest("[data-radio]")) { openMix(); return; }
      const pick = event.target.closest("[data-pick]");
      if (pick) playAt(pool, parseInt(pick.dataset.pick, 10), "picks");
    });
    return {
      render,
      refresh() { if (!seeded || !pool.length) fill(false); else render(); }
    };
  })();

  const recent = (function () {
    const host = document.createElement("section");
    host.id = "home-recent";
    host.className = "home-recent";
    host.hidden = true;
    $("home-hero").after(host);
    let list = [];
    function render() {
      list = (typeof historyTracks !== "undefined" ? historyTracks : []).filter(track => track && track.id).slice(0, 30);
      const visible = !lastQuery.trim() && list.length > 0;
      host.hidden = !visible;
      if (!visible) return;
      host.innerHTML = "<h2>" + tx("Недавнее", "Recent") + '</h2><div class="recent-grid">' + list.map((track, i) =>
        '<button type="button" class="recent-item" data-i="' + i + '"><span class="recent-art">' + artHtml(track) + '</span><span class="recent-text"><strong>' + esc(track.title || "") + "</strong><small>" + esc(track.artist || "") + "</small></span><em>" + (track.duration ? fmt(track.duration) : "") + "</em></button>").join("") + "</div>";
    }
    host.addEventListener("click", event => {
      const item = event.target.closest(".recent-item");
      if (item) playAt(list, parseInt(item.dataset.i, 10), "recent");
    });
    return { render };
  })();

  const shelves = (function () {
    const host = document.createElement("section");
    host.id = "home-shelves";
    host.className = "home-shelves";
    host.hidden = true;
    $("home-picks").after(host);
    let rows = null;
    let loading = false;
    let lists = {};

    function topArtists() {
      const count = new Map();
      favorites.concat(historyTracks, lib).forEach(track => {
        const name = track && String(track.artist || "").split(/\s*,\s*/)[0].trim();
        if (name) count.set(name, (count.get(name) || 0) + 1);
      });
      return [...count.entries()].sort((a, b) => b[1] - a[1]).map(entry => entry[0]);
    }
    async function load() {
      if (loading) return;
      loading = true;
      const artists = topArtists();
      const owned = new Set(favorites.concat(historyTracks, lib).filter(Boolean).map(track => String(track.id)));
      const ownedArtists = new Set(artists.map(name => name.toLowerCase()));
      const find = async term => {
        try {
          const data = await getJson("/api/search?q=" + encodeURIComponent(term));
          return Array.isArray(data) ? uniqueSearchTracks(data).filter(track => track && trackSrc(track) && !owned.has(String(track.id)) && !isNotInterested(track)) : [];
        } catch (error) { return []; }
      };
      const findLists = async term => {
        try {
          const data = await getJson("/api/search/playlists?q=" + encodeURIComponent(term));
          return Array.isArray(data) ? data.filter(item => item && item.id && item.title) : [];
        } catch (error) { return []; }
      };
      const pick = artists.slice(0, 4);
      const [a, b, c, found] = await Promise.all([
        pick[0] ? find(pick[0]) : [],
        pick[1] ? find(pick[1]) : [],
        pick[2] ? find(pick[2]) : [],
        pick[0] ? findLists(pick[0]) : []
      ]);
      const fresh = list => list.filter(track => !ownedArtists.has(String(track.artist || "").split(/\s*,\s*/)[0].trim().toLowerCase()));
      const similar = [];
      for (let i = 0; i < 12; i++) { if (a[i]) similar.push(a[i]); if (b[i]) similar.push(b[i]); }
      const seenKey = new Set();
      const unique = similar.filter(track => { const key = (track.title + "|" + track.artist).toLowerCase(); if (seenKey.has(key)) return false; seenKey.add(key); return true; });
      similar.length = 0;
      similar.push(...unique);
      const used = new Set(similar.map(track => String(track.id)));
      const newcomers = fresh(c.concat(a, b)).filter((track, i, all) => all.findIndex(other => String(other.id) === String(track.id)) === i && !used.has(String(track.id))).slice(0, 14);
      const own = savedPlaylists.filter(item => item && item.tracks && item.tracks.length);
      const listed = own.concat(found.filter(item => !own.some(mine => mine.id === item.id))).slice(0, 14);
      lists = { similar: similar.slice(0, 14), lists: listed, newcomers };
      rows = [
        { key: "similar", title: tx("Похоже на ", "Similar to ") , tail: pick.slice(0, 3).join(", "), items: lists.similar },
        { key: "lists", title: tx("Плейлисты", "Playlists"), items: lists.lists },
        { key: "newcomers", title: tx("Новые исполнители", "New artists"), items: lists.newcomers }
      ].filter(row => row.items.length);
      loading = false;
      render();
    }
    function card(row, item, i) {
      const sub = row.key === "lists"
        ? ((item.tracks && item.tracks.length) || item.trackCount ? trackCountText((item.tracks && item.tracks.length) || item.trackCount) : (item.artist || ""))
        : (item.artist || "");
      return '<button type="button" class="shelf-card" data-shelf="' + row.key + '" data-i="' + i + '"><span class="shelf-art">' + artHtml(item) + "</span><strong>" + esc(item.title || "") + "</strong><small>" + esc(sub) + "</small></button>";
    }
    function render() {
      const visible = !lastQuery.trim() && !!rows && rows.length > 0;
      host.hidden = !visible;
      if (!visible) return;
      host.innerHTML = rows.map(row => '<div class="shelf"><h2>' + esc(row.title) + (row.tail ? "<span>" + esc(row.tail) + "</span>" : "") + '</h2><div class="shelf-row">' +
        row.items.map((item, i) => card(row, item, i)).join("") + "</div></div>").join("");
    }
    host.addEventListener("click", event => {
      const button = event.target.closest(".shelf-card");
      if (!button) return;
      const list = lists[button.dataset.shelf] || [];
      const i = parseInt(button.dataset.i, 10);
      if (button.dataset.shelf === "lists") openPlaylist(list[i]);
      else playAt(list, i, "shelf");
    });
    return {
      render,
      refresh() { if (!rows) load(); else render(); }
    };
  })();

  const baseRenderResults = renderResults;
  window.renderResults = function () {
    baseRenderResults();
    picks.refresh();
    recent.render();
    shelves.refresh();
    document.body.classList.toggle("home-picks-on", !$("home-picks").hidden);
  };

  $("search-input").addEventListener("input", () => setTimeout(() => { picks.render(); recent.render(); shelves.render(); }, 0));
  setTimeout(() => { recent.render(); shelves.refresh(); }, 0);

  setInterval(() => { if (!$("app").classList.contains("hidden")) { renderLibPanel(); } }, 4000);
  window.addEventListener("load", () => {
    renderLibPanel();
    renderNpPanel();
    picks.refresh();
    syncNavButtons();
  });
  if (document.readyState === "complete") {
    renderLibPanel();
    renderNpPanel();
    picks.refresh();
    syncNavButtons();
  }
  enhanceDetail();
})();

(function () {
  const $ = id => document.getElementById(id);
  const PLATS = [
    { id: "deezer", name: "Deezer", color: "#a238ff", host: /(^|\.)(deezer\.com|deezer\.page\.link|dzr\.page\.link)$/, logo: "data:image/png;base64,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" },
    { id: "spotify", name: "Spotify", color: "#1ed760", host: /(^|\.)(spotify\.com|spotify\.link|spoti\.fi)$/, logo: "data:image/png;base64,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" },
    { id: "yandex", name: "Yandex Music", color: "#fdbc0d", host: /(^|\.)yandex\.[a-z.]+$/, logo: "data:image/png;base64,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" },
    { id: "ytmusic", name: "YouTube Music", color: "#ff2a2a", host: /(^|\.)(music\.youtube\.com|youtube\.com|youtu\.be)$/, logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAACQCAYAAADnRuK4AAAhkUlEQVR42u19e5BV1Znvb6219zmnm+6mm9N0IyDd0LwJdGhQoBVFwRhfgC/MTUXrphJRM5rKxWgmqZq6VVM1d5LMaOreMVVjnJibyqi5DWYAZzSMRIyoOMpDHkI0qJCER0Pz6KYfZ+/1+O4fa+/zQB5N0/TZpz276hTtsfuctdf67e/9/T6GQXQRwGFfxACd/h+MAY6D4089NXTI6tVj6PDhCbytrZ48b5zQVGe0vIwRVUOpcmKsHNq4XHrg2oAAkOAwbhwQXDKg0wjewRlvI+EeJoftZyWln5qqqk9lbe0f5e237x/28MPtUAogyl6bAMAAGAaYwbLnbBCBRjPAnhjn2Ky1O+mmhVNinx5oQuepWSLlNZLnj2NK1gitXWgNGHO2z7ywzeIcEAJaCAnXPYKY+4mOx7abymFb1ZgxW/a/8sofviCEH34f2Y8SgwFMrEBBEx5ABjSui5NLl44v/eij61lb23Xo6LhCSNnApAS0zvl7Yw+NTtsHFvzAzvPddBrOwn8Zt0DOXEIArgsdj39CZaXvUnXNhu7RDesr//OlTyDl2e+lCKBLKm1YWj25Do5dv3DakI8/vk2cOHErenqucHw/BqXSJ8sAZTL3ynsDkotYH2UwCuL2PSf9ZY4D7TgpKivbppNV/9456vLV1Rs37s4CkwjU76BRcVEBjqDw0LlA57e+NaJnysSH5PDkGyqRkMQ5kbU4SANKAUpbuUMmzy9tXzpYkwrXSZyTTCSkrK7e2DNp/INHli+/DEKkpVIApuJ1scBJ/4frouuqq+amxlz+rCorO0ZCZINGantAxkQANOcBlAnWKtNgEoJkWdnx1JjLn22fP78ZrnvmPShefQBOPI6uK6643a8d/iolEjmSplBA0wswZSRTIkFebe36ritnLQURKwLpAm2cwM7B/yTi3U2Ny7xk8r8oFguBYwodNL0AkyGAKBYjObz63VNNjctCIGXvT/E6zatKP2GOg/ZZs26WNTXvhMAJ7Bk12EBzDjApDegQSF5NzTudc2bdDMf5rE1YBE8AHMZwYvGXZ3ojRqyheDxbTenPC3DOACSdVm+xGHmXXbb25N1LZ4GxolrLljptL79c0dPQ8GM1pNTLkjifW+CcBUiaAFJDSr2ehoYff/SrX1V8bqVR+skRAu1XXnmLrBr2YeiKf55UVV9UWxgC8KuqPmyfd8WtWa6/+LyAxwGAtl/9qsIfN+5nlIhnu+KmCJReGdsy7bHV1f3zxy0tQ7P3dtCrrPb585v9YVV7iLGiurpYtcYY+cnkhx0Lrr5q0Kq0tOvpuuieNOlRWVIiQ6lTBMNFA0kSQLKkRHZPmfLdMAg5aNz9UOrsamkp6xkz5tfkumE8pyh1+g1ETBNgyHUpVVf3/46uXl0+KOyiUCe3Lr2nwU8mtwQqq2jrXErbiDHyq6u3nbznnoaCtovChXfMnXuVrKg4VFRZA6zSKioOtc+b11yQICLAAWPoamq6XZaUdhNAquieD7i7r0pLuzsaG5eCscIBUbjQzskT7jMliXQqoniwA++lEUAqHjedEybcVxCSiAAXjKNr2rSHgjxW0UXPP4g0xWLUNW3aQ+DMnlGUJU/XtGkPBbksVTSWo2FcE6AoHrcgiqIkSqutiRPvDSRPETxRBFEsRp2TJ9wXKZsoXEj79KmLVVHyRB5EOpGg9unTF0dCEqVTE83N82RJSU/R5ikMm0iVlHS3NzfP649gI78I8HAG6JNf/eq4kl271jg9PQljOx6KFXOIbAsONwBET09Jya5da07c/bWxzIKKIw+JUX5o3bohqerqHcUyjMKME6Wqq3ccWrduSFAqywasL4wAhzmO6r7sspUlf/nLXYZIscFcSjA4qyMUZ8xJXX75ypJDB5eRVA4D1CVXYUGjnOoeP35FyaFDd4FIFsFTkOrMAZFMHDx4d/eEiY8yK5WcgTGaFyyYoxIJScXE6GDwzKRKJGT7ggVz+mJUc1xYPzrtamkpK9m583mRSjnGGtLF7oDClULMAFykUk7Jjh3P7WppKYNtn2KXRvpwju66umfCsoziUzyIMviMUXdd/TPgHBsuQJWx3oKHAfrk3LlfHrpt2yvwPDVo6m8Zy331akMo9zU4pJFCPO60z5x5U+U77/w2PPN+c9lbW1rKvMrKTwZFNSHnZByHjBC9IUY492cJYT+LczKMFXqQ0XiVlZ+0trSUtfSytpr1SvowprvG1f+49NP9jxljCtNl59y+lMohkjKOAEaNBurrQXX1YKMuA6qHA+XlQDwGAgPzPODUKaCtDXTgINj+fcC+fcCBA+BK5W6i41i34izkVZF37Tl3usfW/cOQT/Y9TkTnlUKsF8XwdPz226dVrPvtVqe7hxec4SxE0FUf0NUBMI2NwPz5YPPngzXOAKurB0skevVEhQqLUinQ/v2g7dtBb74JvPEG+I4d4KFK49yqRKMLhjaKLKeR0SUlumfRoqayl17aHSh501cACSaE7kkmX04cOXKTsSxaomCAEzCTEQA9Yzpw111gty0Gb2wEZ/37DBgimO3bQS+tBVa9CLFjR2Zzs9ZSACDSHBCpmuEvlxw7fgtpfU4pxM5rOF955ZeGvv/+Ovi+Logqf87Txq3hHHrJEvAHloMvWgQuAs1rjP29LKlCngccPQJqbQW1HQPraLfvAWDxOKiiAixZDVZbC9TUgMXjuZuX9ZlGK5j1v4N5+mnwNWsgjAFjDMRYQag2AjSPxUTnjBk3lG/evL5PBjUBvIVIpKqHbS6IXBdjaaNYAeQtW0byvXfJUHApFf5EhojU4cMk164h+b3vkX/DDSTr60mWlpLKMp6zjWgdfK4sKSFZP5bkokUkv/c4yTVrSB0+lPmerO8yRCTfe5e8ZctIZRvdETe207myYcPeayESF5xsDSVN18yZd5DrRh88AVuZBshrbiZ/w4bMgfp+BjStreQ/+3Pyb72FZFVV5lBPByLnGe8q9NayvCzK+n0FkKyqIv+WW8j/+c9Jtbae8bv9Da+Rd1Uz6fDvz+MBRgJErksdM2feecER6lD6+MOGbQ1JnSJ7s45DBiBZVkb+k0+Q1toenudlpMD728h76EGSw4enQUOnu/O9dcNPB1hACpEG0/Bq8h56kPz3t2WAFKxFG03+k0+SLCvLWXuEpZDxq6q2EFHvia1CpHXOmnVL0EWqoqyyNEDe3Lkkd+6whyVlBjg7tpP31a+SDA4q/eT3txoJ1WcgCQ1A0nHsd+/YngFSsDa5cyd5c+da9RhhlUaBFGpvnHVLr6UQARxCoCeZfD2y0ocxIs4teB58gJSXsgeUsv+qE8fJW7GCZDyeAY7jDMxBMUbGcTJAisfJW7GC1PHjuWv0UuQ98IBVaRENQoZSqGd48nU4zvn77bOkT5OKxQxFMeLMGBnGSAHkP/GEfbq1JlLK2hovvUReQ0OurcHysc7TbLOGBvJfesmuVykire16n3jCqtXgviIohbSOxUzn3LlN55VCYcK0a/To/xvJVuRgk6UQ5D/3r8ETHdgXSpH33e9mDOOBkji9lEhp7/DRR0mHHmEgOf3n/pVkqMoiBqKwVbpr1KhfgPOzAyjMe3QsX14th5S2h/UikQIP5xY8q1bZA+jpseqgtZVSCxdm1AHn0cy/cW5BtHAhqdbWnHvwX3zRgihi6izEgBxS2n5gxfLqbKycmQxh3LgHA7o5GSmbRzhWbT3/XC54PvqQvMmTrEEaYa8m22vUAHmTJ5H68MNcED3/HCmASDiRAhEBkjinrvHjHjxrOxABHI6DVHLY25ELHAab7j/5ZC54du0kf9TIyLvEZw09jBpJatfOXBA9+WTkHoYwsOhVJ98+ozEdvtF+442TVDwhA+8rMkFCDZC3fLk1QEMv5o8fkT9yZCa6W2glFIGBLUeOJPXHj9IemiEib/nyjIsfkXkfBBiVSMijt946+TMMaKFIStXV/XXgHsuobLIByJs9m7Tv2ciu1qSOHqHUxAkFEdHt1f1NnEDq6BHrTfo+ad8jb/bswHYS0TGmOafusWO//xk1RgCDI+BVVkZHfTFmh5CUlpLcsyfwWnzrbV23oHBsnt7aRNddZ70zz6Y/5J49JEtLiSISaEyrsaqqTYEaYznq69CNS+plIpEyvanCG0DV5f/kJ7ni/dEVdn2u27cnPopRX5tvJO/RFTlq2v/JTyKjykJMyEQidWLJkvo0djYHfDGdU6feH4xQkpER7VdeYXNbQS7Jf/llG+e5WMkTRbXnBF7myy+n82dGa/KuvCIyayZAkhDUNX36cgAWO2HwMFVT8+vIBA85J8UY+W++mc4hqZMnyRszJpPMvJD4EUCyro68H/yAZHn5Z8o/IhMnYoy8ujGkTp5M5838N98kdaH3fImDiqma4S+AsUz3xi6imFdWti8SdHSh9LnzDivOPc+qru98p292T7Dxctw4W9Kxdy95992bW58TlcBjaA/9j+/k3vudd0RCCoW0eX55+b5dRLG0EX38mmumq3jcUBQiz5yTEoLk++8TGUOkNcndH5B03b4lHUMAjR1Lprsrk6l/4w3yrr8uWoVeQZJYxmIkd++2XpkxJN9/n5QTDaATYFQ8bo4vWjQ9DaCeSZO+TtZolZGQPosX2yfQl/YJXLas709gNoB8zx5KVsmH//zz5E+eknEc8p1DC/fgnmW5e7B4cVSkkCQhqGfSpK+nG+tSI0Y8FQn7JyjRkOtfDWpPDcldO0k6jpU+fbUtsgEUfC4pZf8lItXVRf4Pf0iyujq3bgj5yeIT56Qch+Sunek1yvWvWpDnWQql7aARI56yjZiOgDd06Bt5j/8EG+NPnUpaynR5hrd8+cWlKs4GoDPUSqs//5n8b32LlOPmJEDzlepIR9+VIi0l+VOn5txTXuNBQ4e+AccB3/N3/6scSjVcLGNZv3RTAMB/+wq44wCMwxw7Br5ypY1YXaq2mLBvTCmI0aPh/PSnoHc2Qd12G7QxYMbY32ED2AqntR1yv3IlzLFjAON2T75yT+5e5emkAABKNez5u78r56P/49V6rtTwkK0hb8vSGkZwsCVLgmUymLVrwE6cAIWHfCn74x0HIALTGs6sWXDWrgWtXQvZ1ASjNRiR/Z2BABIRSAiwEydg1q6xrZwA2NKlMHnuMQsxIpQaPnrdurGcHzs0wdHaNfnsnwx6uczUaeDTvpDuIsXKlf3eAHheIAkBBJLHve02iHfegf7pU1CjR9u2aCL7OwOxLYwBK1favTAGfNoXYKZOtWvIoxQyAAmtXd7aOp6zY8fqA0SbvKuvBQvAg5ZgOnoU7K237ZM/0M14YR+91uCui9i3/gp82zbIxx+HLi21EiAE2yU7JQNGBPbW2zBHjwKM2b1ZsCAKasxAa7Bjx+o59/1xeacoIQIBYPPnpyWB2bQJrKMDFHaa5rOvXmnw6mq4P/oRsHkz5Fe+AhMOchDi0hwmEYhzuwebNqVVJ5s/30qkCJwZV6aBM7D6vFrPjFn7x3HAvtiYef+tN+2aOM8/f5BjgcSUhjNlCtwXXoD53e8gr54Po4Oiz0thH3Fu9+CttzLL+WIjjONkpGA+t8boOs60GhHoL5a3AwKAUaPAx9RlGDC2bM2QOSEiRFROYB9pDff66+FsfAPml7+EHj8epJRVt/2p1sJ737IlbaDyMXXAqFG5e5cXWxpgRl/GiUz1xVD+9huA6scC8bjdN88D9n4cLQBl20eBJ8SJ4N53H/jWLdB/+7dQVZWgwAXvFyCF9753b5roAfE4UF8fCQARmeGcSV2W9ycbAOrrMu8dOQK0Ho4mgLLto0D98vIKuH/zN8DWbVDf/AZUYICz0Bi/WAC1tto9Cd/OP4Ds10s1hEPwirzHgABg1Mj0Aqi1FSyVshsUdQ7CrECkU18P95l/Ad5+C/LGG6FCprK+BiKJAMbAUilQa2v60WejRiLf7K4EgLio4EwbNxJHlKzO/NzWZsHEeeEQdQbUdkxrOHPmwv3tb2FeXAU5fTpI674/CJzbvWhrO/Ne5VOba+1wSC8ah1Benvn5VAcK8grtoyAQGbvjTjibNsE89RT0xIkXxgR7+pW9J9l7lVcV5oHzCFCvUWgchv8dGoyMFS6QArXGhwwBvv51mC98oW/3FPw+eX5mf2LxSNAuMm2Ko5kuRYANSgFCwDgO/Kd/Bqqvg/ub3yBNhTeILscIAaF0vo0ywMuoUhZKo0Ij8Q4i0+Q40Js3wzz+PYgNr0EANqLeF/AQWcM5nqkgZb6HKMhmIzg43Fg0Nv/UqSwdX1FYwMnytnR7O+TjjwPNzXA3vAYuxEWTaxIAqqg4817l83LjcEgIyYD8e2LHsryM6qTNjUVd3If5MNtoB7VqJfD9H8DZu9cSbPdH6UVQmcCSyRwvFdGQQIpDm46QZDqvqzlwML0AVjsClEik4yCRVVeB+64++gjyzjvA714Gd+9eMMexUudiwRPEwSiRAKsdkXE4Dh7IOyE5sw94BydXdOb9KQbs6IDwqqkBamuDhAuLptQRAsb34f/wh8Ds2XB/82/gXFhbJ6wb6q8ofcBNnb727Y+EjUiu08UZ422nsfjnD0BZxN4Y32AXFCUAKWVrlYSAXL8eet48ON//PpxTp4L4j+5fLyu89/HjM46F52UetvwBKDgafpSTcA4H5Rz5BdCBAzB/2p/xypqaohMLMkGvhuNAHTwIef83wW+4Ae7Wrf2nrs4FoKamtNdl9u8HDhyIBIBIiMOcQPvyWo4YlEBwpUDvb8+8f9XVdk35FNNhTIdzGMbg/+xnoFmz4P7Lz8EZ6191dZbvNwDo6qsyb23fDh7EmfKtwrQQ+7mJxT7J+1POmH3CNm7MvDVvHqi8HCxfhVNZRrLcvBlq4fUQDzwA9/DhnAlAl3RPtAaVl4PPnZcB0MaN0bANGQN3nL2cksl9Qe0Kz6uKAECvvw4TxFR4TQ2oudmqh4FMqmbFdEx7O/zHHwNrbob72oZMTGcg0j+cgxgDNc8Dr6kBjLF78/rrUYhocwgBXVW1j5tk8o9KCMnzWc5hjEX07t0wH+zKZKDvusvWHg+wuiLOIVethJ49G+4//COElJmRTQOoNgwRcNfd6coE88Eu8N27gwleJp+NYUwJIU1t7V6euuWWfeQ4R/MeCxICXGvQ6jWZou2lS0BDKy+9GjstpqOCmI6zd2+m1nkgk86h+hpaCb50SRq0tHo1eFjIn8cYEACQ4xxN3Xjjp4DjRLu1+RvfuDg6u3O1Noc98kSkPI/8v//7NH9QXvmmQ5qXb3zjtNbmKVFqbf49HMeivbumJjLkCiokVzABucL27SSF6H9yhWyGjvWvktfUFJlRTBQQqsvt2+1ajSVXUFEiV6ipeQqMgYMIrKpiSz7FYo5lD8D8n3+CYVa1iBkzYJYuAYWlof0Y09EHD0J+85vgiwYgpnMBqpyMAS1dAjFjhm15YoD53/9kvZwoxMWEAFVVbUnbg8cXLYoUwZQ8nWBq505S4VyvfiCY0kTkPf00+SNGWKkTEQq5kHZPOQ7JnTtzCKakiDDB1GYiN7IUd75vbaGHH+4bzUsWxZ0mIrl5M3nXZTGTOSJ6lL8P/1XuvUeM4s4rK9u3a1dAcbcBcAKSzRciTbJ5/Dh5o0ZdHMnmoytIuU40KX9Dks1Ro0gdP5ZFsrkxgiSbNS+AcYudkOa3a+rU5ZGn+V27xg4jGcw0v2vXpGl+dVRpfqdOzaH5tUTjt902ViVKok80/sjDfXfro0o0HqquRx6OPNG4SpTkEo3njDqoqtwU6VEHvk/a9yl19VWDbtRB6uqrSPt+etJzVEcdpCqHvg0h0qMOwiSTgNLQw6peCvJOFIXCLSJAdHfD3HsvjLRtLdxx4KxcBTV2LFiYlS7USwgwpaDGjoWzcpWlsQNgpA9z770Q3d3WU45GcwGBcZiKoWuCMIf4zLino1/60uTojnu6P3fc0+4PyK+pKdyJPcG4J7+mhtTu3TlqOrX8/miOe4rHZfvChRM/M+4pe+Ccl0wWzsC5bdvIr63NTGUuILVFAPm1NaS2bSucgXPJ5Ftnnd4czn/qGh/NkZcmHHn53GkjLz/4ID2luaBGXjaMI/XBrjOOvDQRHXnZMXH8Q+caeckA4EABDt2VBw9Q6tprrKiN0uyL0+I8wTQASl1zDamDB3LBs2pVxIfuDmk/+Mgjw886dDd77Hf3qFG/KJyx39Ym0r5P3re/fdrYb0Rv7Pe3H7HeVra7PhjGfmcPlT85Z84sHY8T5TutcQ4QKYD8J56whrXW6fIP/zcvkldfl4ll5dMQDQxlA5BXV0f+b15Ml2eQ1na9Tzxhg6MRBE+gvrSKxUzn3LlN2Rg5F4g4HAddyeTrgTemogiiYLYreQ88QCp4ktMeWttR8h55hFQw1ZAGMogYJERD4CjXtWtpO5q7Ri9F3oMPZGbdRxA8gfFseoYnXz+r8Xz6FQ4R62xqupVclyiKAMo6KA2QN2cOyZ070nmz9EinrVvJW7aMZGATpYHU32AKh9dlA4dz8pfdTXLrVkpP5gjWJnfuJG/u3IyrHsXoeFDkSzGX2mfPvi0bG70pW+QtRMKvqtoSWSl0+gz2sjLyn3zC5s6CXFIaSFs2k3f//SSTybSNZMHE7d9fiPEaJjaFSP9tGjQAyWTSfteWzRngBGvRRpP/5JMky8oiP+s+lD6pYVVbiUjQhTRdhHquY+aMO8gOhFWFEJTTAHnNzeRveC1zeIHBaohIHTpE/jPPkH/TTSQrKzMG97kAcgaAUdbvK4BkZSX5N91E/jM/I3Xo0Bm/29/wGnlXNUem6rFXAHJd6pgx445e2T5nkkJExFNVw96LXGDxXGok9HaWLSP53ruZw8wa62TBdJDkmtUkH3+M/EWLSNbXkywpJZWVONSn/awAkiUl9ncXLSL/scfIX72a1KGDlDVAKv1dhojke+/atUQ9oXumvNewYe+1nEf6sHNJIQbok7Nm3TB0587/NL6v2YWiMJ/0ckTQnMMsWQL+wHLwRYvAhZMpa83qNSMEtHpHjoBaW0HH2uyIAc+zQY9EHFRRAZasBguIDlg8nrt5WZ9ptIJZ/zuYp58GX7MawlCGH7EAGMoI0DwWE+0zp3+p8r+2vBpi4YIAlAaRELonmfyPxJEjNxugMEAU0u8Gtc0GgJkxHbjzTrDFi8Ebv9jvU4AMEcz27aC1a4FVqyB27sxsbp5HNF0weACRqhn+csmx47eQ1mcFT28AxAFQ5513Tk288vI2p7uHGzu9ihVSxju7DdmCqRG4Zj7Y/PlgjTPA6urBEole3VSYF6dUCrR/H2j7DtCbG4E3NoLv2AEeZs6DqUOFApyw54sDRpUkdM8NX5pZvnbtnqCM3/QJQGkpxJjuqh/349L9nz5mjFGst+5c1FRbSIaQBQbjCGDUaKC+HlRXZwnPq4dbKt2Ql9DzgVOnQG1HwQ4cAvbvsxQrB/4CrnTuJgZ80YVIpkmA4pw73Zdf/qMhf/rTXxORwwB1sR/KCOCtLS1lXmXlJ4Fbrwsm8322+uPQuzpPGYPuTZWj4wT5N1awexIUzBuvsvKT1paWMgI49ULAsN669QzQJ+fO/fLQbdtegecpKkQpdDYOnuxXb/vos1+DYRsAhXjcaW+a8eXKTe+tO5fh3Kcr7N7orq9/hhiLXqK1+Lq4hClj1F1X90yQMHUuhX7MqLJk8uNI9JAVX/3X65UctvfQunVDequ6+goiAQBt1147VyUSkgAZqZqh4uuCa30IkCqRkO0LFszpU8S5DyByAKB78uQVZEsz/eJhFOaLAJ8ch05NnrzirJWG/WFEnwlEzHFU98iRLSV//vPdhqgwXfvP8UWA4ow5qcsvX1ly8OAyUqpPLntfueM0KcVPPPXUf/eGDdvOAYf602IvXpe6P0dzwPGSyR0nn1n7dVKKY6DPL0ywnfja18b6Q4ceIYA0Y0WjukCMZr+iovXQ3XePPWOLzgCCSABAe3PzPFVS0h1wuBdBFG3waFlS0tN+zTXzBsRo7q1R3T59+mKdSBABquiZRdbjUioep/bp0xf31Wi+dCBiDJ2TJ99HsVgRRBEFD8Vi1Dll4r2RAs9nGhOnTXuIbEdHEURRAk88Tl3Tpj0EMEQ2DUWAC8YtiKwkKtpEEbB5KBaz4GHMnlHE4wvWJpow4b7AJiJVBFHevC0Vj5v2CRPui6TaOp9N1NHUdLsqLe0uiJrqwQUeRQDJ0tKejsbGpQUFns9IonnzmmVFxaFItkoP1sw6QP7Qoa0dV9sxPwVbehMu/OQ99zSkqqu3hWUgReP60hjLYVlGqrp628mvfW18QYPn9GDjntWry3suv/yFIAFrilHr/q8mJNelVF3dr/esXl0eiSBhf6c94DjonjLlu7KkRBZVWv+qLJVI+N2TJj0K10Ve0xOXEEQs3fF67bVX+zXDPwpUWtHV76PU0YAmxshPJj/MsncEFVLXTF/too9bWoZ6dWP/mQJXv2gbXaCtAxAlEuSPHfv0xy0tQweFvXOhdhGEQPu8ebfKqqo/BLR6RXe/F+45cU6yquoP7fPm3Rqy1A4ae6cvKu3o6tXlPQ0NP1KlpV5Ya10MPp5BXQGkSku9noaGHx/NMpQHtcrqtTRiDJ033/xFr7Z2dZBLI23zafpzDhwrdeJx8kaMWHNi8eKZYfvR507q9EYawXHQOXv2TV519dtBPi29kZ8nVRVKHIrFSNbWbuq8et6tCIjIP/dS55yUMqH7GY/jVGPjMplMvhMCKWtzzSA1jhXZ7LkFTlXVpu7GxmUgYp/Zn+J13k5Ye8Vi6LryyqVebe16E6i2LPVW0GAKQZNWUwCZeJy82tr1XbNmLUEs9llVX7z6YB8Fqq19zpw5qTFjnpVlZceD0VTZIYCCAFMWaGS6OVoIkmVlx1NjxjzbNWfOnDAYyIrA6T8gpXW+EDiyfPllPZMmPehVV29UiYQfhgBCyaQCG0JHZM5EsBZJ2aDhnFQiIWVNzcaeKRMfOrJ8+WVZLjkrFOCwAkyJsHTTv+ui49prp8T2779dnDh+M+vumS18Px5SuFBAGmAy98qDH9glWl/ItGBguXZsD12WFNWu61FpyWaqGvbvqfr6NRW///0eSJktcelcfDxFAPWT1xaMG9IsPDTXRc/SpePx0R+uc9qOX4+OjiuElA1MyjORPBkT/B23p83CvTgfuLJAkvMvzwIossmtXBfKdT9Gefm7qnb4773xE39Xufrf9kKqs98LCorVY1AkannOAXCOzVq7kxYunBI7eHAmOjpm81TPDObLcVCqVmjtQuuzkkDRhW4W54AQ0EJIuO4RuO7HOpHYYSort6oxY7a88sorf1gmhB9+XxZoTCFJm0EJoLOAiXK4bRgDHIG2Z39RUf7L5+vo2OEJvK2tnjxvnNBUZ4waCa2HcaXKNOdDmTEu930wrQEQSAiYWBxgzGdEp+A6nWC8jYR7mATbxxKl+0yy6hNZW7tX3n77/mEPP9wOpXK4gwL1xAYDaLKv/w95Tw2ZkcY72AAAAABJRU5ErkJggg==" }
  ];
  const T = {
    ru: { head: "Платформа", sub: "Откуда импортировать плейлист", title: "Импорт плейлиста", btn: "Импорт", from: "Импорт из ", hint: "Вставьте ссылку на плейлист ", na: " пока недоступен", bad: "Неверная ссылка" },
    en: { head: "Platform", sub: "Where to import the playlist from", title: "Import playlist", btn: "Import", from: "Import from ", hint: "Paste a playlist link from ", na: " import is not available yet", bad: "Invalid link" }
  };
  const tx = () => (typeof lang !== "undefined" && lang === "en") ? T.en : T.ru;
  let sel = 1;
  try {
    const saved = PLATS.findIndex(p => p.id === localStorage.getItem("vl_import_platform"));
    if (saved >= 0) sel = saved;
  } catch (e) {}

  function paint(block) {
    const cards = block.querySelectorAll(".plat-card");
    cards.forEach((card, i) => {
      const d = Math.abs(i - sel);
      card.style.setProperty("--s", d === 0 ? 1 : d === 1 ? 0.82 : 0.7);
      card.style.setProperty("--b", d === 0 ? "0px" : d === 1 ? "5px" : "9px");
      card.style.setProperty("--o", d === 0 ? 1 : d === 1 ? 0.78 : 0.5);
      card.style.zIndex = 10 - d;
      card.classList.toggle("on", d === 0);
    });
    block.querySelectorAll(".plat-zone").forEach((zone, i) => zone.setAttribute("aria-pressed", i === sel ? "true" : "false"));
    block.style.setProperty("--plat", PLATS[sel].color);
    const sub = block.querySelector(".plat-import-sub");
    if (sub) sub.textContent = PLATS[sel].name;
  }

  function choose(block, i) {
    if (i === sel) return;
    sel = i;
    try { localStorage.setItem("vl_import_platform", PLATS[i].id); } catch (e) {}
    paint(block);
  }

  function importContext(id) {
    const plat = PLATS.find(p => p.id === id) || PLATS[1];
    const overlay = $("import-overlay");
    overlay.dataset.platform = plat.id;
    $("import-title").textContent = tx().from + plat.name;
    $("import-text").placeholder = tx().hint + plat.name + "…";
    $("import-logo").src = plat.logo;
  }

  function build() {
    const section = document.querySelector('[data-settings-panel="integrations"]');
    if (!section || section.querySelector(".plat-block")) return;
    const k = tx();
    const block = document.createElement("div");
    block.className = "plat-block";
    block.dataset.vlGen = "1";
    block.innerHTML =
      '<div class="plat-head"><strong>' + k.head + "</strong><small>" + k.sub + "</small></div>" +
      '<div class="plat-stage">' +
      PLATS.map((p, i) => '<div class="plat-card" style="--i:' + i + ";--c:" + p.color + '"><img src="' + p.logo + '" alt=""><span>' + p.name + "</span></div>").join("") +
      PLATS.map((p, i) => '<button type="button" class="plat-zone" style="--i:' + i + '" aria-label="' + p.name + '"></button>').join("") +
      "</div>" +
      '<div class="settings-row plat-import"><span class="settings-row-copy"><span class="settings-row-title"><strong>' + k.title + '</strong></span><small class="plat-import-sub"></small></span>' +
      '<button type="button" class="btn btn-outline plat-import-btn">' + k.btn + "</button></div>";
    const anchor = section.querySelector(".settings-description");
    if (anchor) anchor.after(block); else section.prepend(block);
    block.querySelectorAll(".plat-zone").forEach((zone, i) => {
      zone.addEventListener("mouseenter", () => choose(block, i));
      zone.addEventListener("focus", () => choose(block, i));
      zone.addEventListener("click", () => choose(block, i));
    });
    block.querySelector(".plat-import-btn").addEventListener("click", () => {
      openImport();
      importContext(PLATS[sel].id);
    });
    paint(block);
  }

  const baseBuild = buildSettingsExtras;
  window.buildSettingsExtras = function () {
    baseBuild();
    build();
  };
  build();

  function linksMatch(plat, text) {
    const links = text.match(/https?:\/\/[^\s,]+/g) || [];
    return links.every(link => {
      try { return plat.host.test(new URL(link).hostname.toLowerCase()); } catch (error) { return false; }
    });
  }
  $("import-go").addEventListener("click", event => {
    const id = $("import-overlay").dataset.platform || "spotify";
    const plat = PLATS.find(p => p.id === id) || PLATS[1];
    if (!linksMatch(plat, $("import-text").value)) {
      event.stopImmediatePropagation();
      $("import-status").textContent = tx().bad;
      return;
    }
    if (id === "spotify") return;
    event.stopImmediatePropagation();
    $("import-status").textContent = plat.name + tx().na;
  }, true);
  $("import-text").addEventListener("paste", () => {
    setTimeout(() => {
      if (/^https?:\/\/\S+$/.test($("import-text").value.trim())) $("import-go").click();
    }, 0);
  });
})();

(function () {
  const $ = id => document.getElementById(id);
  const app = $("app");
  const button = $("lib-collapse");
  const en = () => typeof lang !== "undefined" && lang === "en";
  let mini = false;
  try { mini = localStorage.getItem("vl_lib_mini") === "1"; } catch (e) {}
  const tip = document.createElement("div");
  tip.className = "lib-tip";
  tip.hidden = true;
  document.body.appendChild(tip);

  function apply() {
    app.classList.toggle("lib-mini", mini);
    button.dataset.tip = mini ? (en() ? "Expand sidebar" : "Развернуть сайдбар") : (en() ? "Collapse sidebar" : "Свернуть сайдбар");
    button.setAttribute("aria-label", button.dataset.tip);
  }
  function hideTip() { tip.hidden = true; }
  function showTip(node, text) {
    if (!text) return;
    tip.textContent = text;
    tip.hidden = false;
    const rect = node.getBoundingClientRect();
    tip.style.left = Math.round(rect.right + 10) + "px";
    tip.style.top = Math.round(rect.top + rect.height / 2) + "px";
  }
  function tipFor(node) {
    if (node.closest("#lib-collapse")) return button.dataset.tip;
    if (node.closest("#lib-create")) return en() ? "Create" : "Создать";
    if (!mini) return "";
    const item = node.closest(".lib-item");
    if (item) { const name = item.querySelector("strong"); return name ? name.textContent : ""; }
    const foot = node.closest(".lib-foot-btn");
    return foot ? foot.getAttribute("aria-label") : "";
  }

  button.addEventListener("click", () => {
    mini = !mini;
    try { localStorage.setItem("vl_lib_mini", mini ? "1" : "0"); } catch (e) {}
    apply();
    hideTip();
    setTimeout(() => showTip(button, button.dataset.tip), 260);
  });
  $("lib-panel").addEventListener("mouseover", event => {
    const node = event.target.closest("#lib-collapse, #lib-create, .lib-item, .lib-foot-btn");
    if (!node) { hideTip(); return; }
    const text = tipFor(node);
    if (text) showTip(node, text); else hideTip();
  });
  $("lib-panel").addEventListener("mouseleave", hideTip);
  $("lib-list").addEventListener("scroll", hideTip);

  const baseApply = applyI18n;
  window.applyI18n = function () { baseApply(); apply(); };
  apply();
})();
