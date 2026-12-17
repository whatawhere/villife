const waveStub = { hidden: true, title: "", textContent: "", innerHTML: "", value: "", style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } }, setAttribute() {}, getAttribute() { return null; }, addEventListener() {}, removeEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }, closest() { return null; }, focus() {}, click() {} };
const $wave = id => document.getElementById(id) || waveStub;
const homeText = {
  ru: {
    for_you: "Для тебя", for_you_based: "Подборка из избранных треков",
    discover_recent: "Недавно слушали", search_home_title: "Найди музыку", search_home_subtitle: "Начни вводить название трека или исполнителя.",
    favorites_title: "Коллекция", favorites_empty_title: "Пока ничего нет", favorites_accent: "",
    favorites_liked: "Мне нравится", favorites_kicker: "Твоя музыка", favorites_artists_title: "Исполнители",
    favorites_playlists_title: "Плейлисты", favorites_tab_saved: "Созданные",
    favorites_tab_liked: "Сохранённые", favorites_playlists_empty: "Не добавлено",
    favorites_empty: "Отмечай сердцем треки, к которым захочется вернуться.",
    queue_title: "Очередь", queue_empty: "Добавь треки из поиска — они появятся здесь.",
    history_title: "История", history_empty: "Здесь собраны треки, которые ты недавно слушал.",
    queue_current: "Сейчас играет", queue_added: "Добавлено в очередь", queue_removed: "Удалено из очереди",
    queue_add: "Добавить в очередь", queue_remove: "Убрать из очереди",
    play_track: "Воспроизвести трек",
    playlist_saved: "Плейлист сохранён в библиотеке", playlist_removed: "Плейлист удалён из библиотеки",
    playlist_save: "Сохранить в библиотеку", playlist_unsave: "Удалить из библиотеки",
    playlist_save_error: "Не удалось сохранить плейлист. Попробуй ещё раз.",
    shuffle_label: "Перемешивание", repeat_off: "Повтор выключен", repeat_all: "Повтор очереди", repeat_one: "Повтор трека",
    wave_back: "Назад", wave_prev: "Предыдущий трек", wave_empty_title: "С чего начнём?",
    wave_empty_description: "Добавь в избранное несколько треков — и мы подберём музыку в том же настроении",
    wave_empty_filtered_title: "Пока новых треков нет",
    wave_empty_filtered_description: "Загляни в поиск или верни треки в список рекомендаций",
    wave_find_music: "Найти музыку", wave_playing: "Играет для тебя",
    favorite_added: "Добавлено в избранное", favorite_removed: "Убрано из избранного",
    search_favorite_add: "В избранное", search_favorite_remove: "Убрать из избранного",
    track_not_interested: "Неинтересно", track_interested_again: "Вернуть в подборку",
    track_not_interested_saved: "Понял. Больше не будем предлагать этот трек.",
    track_interested_restored: "Вернули трек в рекомендации.",
    wave_like: "В избранное", wave_unlike: "Убрать из избранного",
    wave_shuffle: "Перемешать", wave_next: "Следующий трек", wave_play: "Воспроизвести", wave_pause: "Пауза",
    menu_like: "Нравится", menu_dislike: "Неинтересно", menu_wave: "Слушать похожее",
    menu_play_next: "Включить следующим", menu_queue_end: "Добавить в очередь",
    menu_add_playlist: "Добавить в плейлист", menu_no_playlists: "Нет плейлистов",
    menu_share: "Поделиться", menu_share_copied: "Ссылка скопирована",
    menu_pin_liked: "Закрепить любимые", menu_unpin_liked: "Открепить любимые", menu_clear: "Очистить",
    liked_pinned: "Любимые закреплены", liked_unpinned: "Любимые откреплены", liked_cleared: "Любимые очищены",
    liked_clear_title: "Очистить любимые?", liked_clear_confirm: "Все треки будут убраны из любимых. Это действие нельзя отменить",
    menu_artist: "Открыть исполнителя", menu_about: "О треке",
    menu_playlist_added: "Трек добавлен в плейлист", menu_playlist_exists: "Трек уже есть в плейлисте",
    menu_duration: "Длительность", menu_source: "Источник", menu_copy_id: "Скопировать ID",
    menu_more: "Ещё", win_fullscreen: "Полный экран", win_fullscreen_exit: "Выйти"
  },
  en: {
    for_you: "For you", for_you_based: "A mix from your favorites",
    discover_recent: "Recently played", search_home_title: "Find music", search_home_subtitle: "Start typing a track or artist.",
    favorites_title: "Collection", favorites_empty_title: "Nothing here yet", favorites_accent: "",
    favorites_liked: "Liked songs", favorites_kicker: "Your music", favorites_artists_title: "Artists",
    favorites_playlists_title: "Playlists", favorites_tab_saved: "Created",
    favorites_tab_liked: "Saved", favorites_playlists_empty: "Nothing added",
    favorites_empty: "Tap the heart on tracks you want to come back to.",
    queue_title: "Queue", queue_empty: "Add tracks from Search and they will appear here.",
    history_title: "History", history_empty: "Tracks you play will show up here.",
    queue_current: "Now playing", queue_added: "Added to queue", queue_removed: "Removed from queue",
    queue_add: "Add to queue", queue_remove: "Remove from queue",
    play_track: "Play track",
    playlist_saved: "Playlist saved to library", playlist_removed: "Playlist removed from library",
    playlist_save: "Save to library", playlist_unsave: "Remove from library",
    playlist_save_error: "Could not save this playlist.",
    shuffle_label: "Shuffle", repeat_off: "Repeat off", repeat_all: "Repeat queue", repeat_one: "Repeat track",
    wave_back: "Back", wave_prev: "Previous track", wave_empty_title: "Where should we start?",
    wave_empty_description: "Like a few tracks and we’ll find more music with the same feel",
    wave_empty_filtered_title: "No new tracks for now",
    wave_empty_filtered_description: "Explore Search or bring tracks back to your recommendations",
    wave_find_music: "Find music", wave_playing: "Playing for you",
    favorite_added: "Added to favorites", favorite_removed: "Removed from favorites",
    search_favorite_add: "Add to favorites", search_favorite_remove: "Remove from favorites",
    track_not_interested: "Not interested", track_interested_again: "Recommend this track",
    track_not_interested_saved: "Got it. This track won't appear in your wave again.",
    track_interested_restored: "This track can appear in your wave again.",
    wave_like: "Add to favorites", wave_unlike: "Remove from favorites",
    wave_shuffle: "Shuffle", wave_next: "Next track", wave_play: "Play", wave_pause: "Pause",
    menu_like: "Like", menu_dislike: "Not interested", menu_wave: "Find similar music",
    menu_play_next: "Play next", menu_queue_end: "Add to queue",
    menu_add_playlist: "Add to playlist", menu_no_playlists: "No playlists",
    menu_share: "Share", menu_share_copied: "Link copied",
    menu_pin_liked: "Pin favorites", menu_unpin_liked: "Unpin favorites", menu_clear: "Clear",
    liked_pinned: "Favorites pinned", liked_unpinned: "Favorites unpinned", liked_cleared: "Favorites cleared",
    liked_clear_title: "Clear favorites?", liked_clear_confirm: "Every track will be removed from your favorites. This cannot be undone",
    menu_artist: "Open artist", menu_about: "About track",
    menu_playlist_added: "Track added to playlist", menu_playlist_exists: "Track is already in this playlist",
    menu_duration: "Duration", menu_source: "Source", menu_copy_id: "Copy ID",
    menu_more: "More", win_fullscreen: "Fullscreen", win_fullscreen_exit: "Exit"
  }
};
const ht = key => (homeText[lang] && homeText[lang][key]) || homeText.ru[key] || key;

const dict = (() => {
  const keys = "nav_search nav_library theme theme_light lang_name import import_go cancel import_title import_ph search_ph section_library section_playlists section_tracks album playlist track_count playlist_empty playlist_error empty_results empty_results_sub empty_lib empty_lib_sub welcome_sub copied import_none import_done import_fail processing play_all rename_playlist track_count_label loading_tracks back seek playback_error spotify_full_track_unavailable search_error search_error_sub no_preview tracks playing artist_kicker followers artist_error welcome_title welcome_ms welcome_gmail welcome_or welcome_identity_ph welcome_password_ph welcome_code_ph welcome_continue welcome_skip".split(" ");
  const values = {
    ru: [
      "Поиск", "Библиотека", "Тёмная тема", "Светлая тема", "Русский", "Импорт", "Импортировать", "Отмена", "Импорт из Spotify",
      "Вставьте ссылку на плейлист Spotify…",
      "Найдите трек или плейлист…", "Библиотека", "Альбомы и плейлисты", "Треки", "Альбом", "Плейлист", "треков",
      "В этом плейлисте нет доступных треков", "Не удалось открыть плейлист", "Ничего не найдено",
      "Начни вводить название трека или артиста", "Библиотека пуста",
      "Импортируй треки и плейлисты из Spotify — они сохранятся в библиотеке", "Выбери язык интерфейса", "ID скопирован",
      "Spotify-ссылки не найдены", "Импортировано", "Не удалось найти трек", "Обработка", "Слушать",
      "Изменить название плейлиста", "треков", "Загружаем треки…", "Назад", "Перемотка",
      "Не удалось запустить воспроизведение", "Не удалось найти полную версию этого трека",
      "Не удалось выполнить поиск", "Проверь подключение к интернету и попробуй ещё раз", "нет превью", "треков", "играет",
      "Исполнитель", "подписчиков", "Не удалось открыть исполнителя",
      "Добро пожаловать в Villife!", "Войти через Microsoft", "Войти через Gmail", "или", "Почта или юзернейм", "Пароль", "Код из письма", "Продолжить", "Продолжить без входа"
    ],
    en: [
      "Search", "Library", "Dark theme", "Light theme", "English", "Import", "Import", "Cancel", "Import from Spotify",
      "Paste a Spotify playlist link…",
      "Find a track or playlist…", "Library", "Albums & playlists", "Tracks", "Album", "Playlist", "tracks",
      "This playlist has no available tracks", "Could not open playlist", "Nothing found",
      "Start typing a track title or artist", "Library is empty",
      "Import Spotify tracks and playlists to save them in your library", "Choose your interface language", "ID copied",
      "No Spotify links found", "Imported", "Track not found", "Processing", "Play all", "Rename playlist", "tracks",
      "Loading tracks…", "Back", "Seek", "Could not start playback",
      "No exact full-length audio match was found", "Search failed", "Check your internet connection and try again",
      "no preview", "tracks", "playing",
      "Artist", "followers", "Could not open artist",
      "Welcome to Villife!", "Sign in with Microsoft", "Sign in with Gmail", "or", "Email or username", "Password", "Email code", "Continue", "Continue without signing in"
    ]
  };
  return Object.fromEntries(Object.entries(values).map(([language, strings]) => [
    language, Object.fromEntries(keys.map((key, index) => [key, strings[index]]))
  ]));
})();

let lang = localStorage.getItem("lang") || "";
if (lang && !dict[lang]) lang = "ru";
let view = "search";
let results = [];
let playlists = [];
let waveTracks = [];
let waveNextPick = null;
let playbackSource = "library";
let lib = loadLibrary();
let favorites = loadFavorites();
let favoritesPlaylistTab = "saved";
let notInterestedTracks = loadNotInterestedTracks();
let savedPlaylists = loadPlaylists();
let historyTracks = loadHistory();
let waveFeedback = loadWaveFeedback();
let queue = [];
let qIndex = -1;
let shuffleEnabled = localStorage.getItem("shuffle") === "true";
let repeatMode = ["off", "all", "one"].includes(localStorage.getItem("repeat"))
  ? localStorage.getItem("repeat")
  : "off";
const PLAYBACK_METRICS_KEY = "playback_metrics";
let playbackStartedAt = 0;
let playbackMetricPending = false;

function recordPlaybackStart() {
  playbackStartedAt = performance.now();
  playbackMetricPending = true;
}

function recordPlaybackReady() {
  if (!playbackMetricPending || !playbackStartedAt) return;
  playbackMetricPending = false;
  const ms = Math.round(performance.now() - playbackStartedAt);
  let values = [];
  try {
    values = JSON.parse(localStorage.getItem(PLAYBACK_METRICS_KEY) || "[]");
  } catch (error) {
    values = [];
  }
  if (!Array.isArray(values)) values = [];
  values.push(ms);
  if (values.length > 100) values = values.slice(-100);
  try {
    localStorage.setItem(PLAYBACK_METRICS_KEY, JSON.stringify(values));
  } catch (error) {}
}

function playbackMetrics() {
  let values = [];
  try {
    values = JSON.parse(localStorage.getItem(PLAYBACK_METRICS_KEY) || "[]");
  } catch (error) {
    values = [];
  }
  if (!Array.isArray(values) || !values.length) return { count: 0, p50: 0, p95: 0, errors: playbackErrorCount() };
  const sorted = values.slice().sort((a, b) => a - b);
  return {
    count: sorted.length,
    p50: sorted[Math.floor((sorted.length - 1) * 0.5)],
    p95: sorted[Math.floor((sorted.length - 1) * 0.95)],
    errors: playbackErrorCount()
  };
}

function playbackErrorCount() {
  try {
    return Number(localStorage.getItem(PLAYBACK_METRICS_KEY + "_errors") || "0");
  } catch (error) {
    return 0;
  }
}

function recordPlaybackFailure() {
  try {
    localStorage.setItem(PLAYBACK_METRICS_KEY + "_errors", JSON.stringify(playbackErrorCount() + 1));
  } catch (error) {}
}

window.villifePlaybackMetrics = playbackMetrics;
let searchTimer = null;
let lastQuery = "";
let searchError = false;
let detailReturnView = "search";
let activePlaylist = null;
let activePlaylistTracks = [];
let playlistLoadId = 0;
let spotifyLibraryRefreshing = false;
let settingsReturnFocus = null;
let settingsCloseTimer = null;
let miniPlayerTransitionTimer = null;
let volumePopoverTimer = null;
let volumeSliderAnimationFrame = 0;
let playbackRequestId = 0;
let lyricsRequestId = 0;
let activeLyricsTrackId = "";
let activeLyricIndex = -1;
let parsedLyrics = [];
let finalLyricEndTime = Infinity;
let lyricsLoadingTimer = null;
let lyricsSearchTimer = null;
let lyricsScrollFrame = 0;
let noLyricsTrackAnimation = null;
let sleepTimerTimeout = null;
let sleepTimerInterval = null;
let sleepTimerEndsAt = 0;
let sleepTimerFinished = false;
let audioContext = null;
let audioDeck;
let standbyDeck;
let audio = new Audio();
let standbyAudio = new Audio();
let crossfadeTimer = null;
let crossfadeId = 0;
let crossfadePending = false;
let crossfadeActive = false;
let crossfadePrevious = null;
const lyricsCache = Object.create(null);
let ambientImage = "b";
let ambientArtwork = "";

const $ = id => document.getElementById(id);
const storedVolumeValue = localStorage.getItem("volume");
const storedVolume = storedVolumeValue === null ? NaN : Number(storedVolumeValue);
audio.volume = Number.isFinite(storedVolume) ? Math.min(1, Math.max(0, storedVolume)) : 0.8;
syncVolumeUi();
audio.preload = "auto";
audio.crossOrigin = "anonymous";
standbyAudio.volume = audio.volume;
standbyAudio.preload = "auto";
standbyAudio.crossOrigin = "anonymous";
audioDeck = { element: audio, gain: null, source: null };
standbyDeck = { element: standbyAudio, gain: null, source: null };
const mediaSession = "mediaSession" in navigator ? navigator.mediaSession : null;
let lastPositionUpdate = 0;

const t = key => (dict[lang] && dict[lang][key]) || dict.ru[key] || key;
const themeAccentColors = {
  default: null,
  blue: "217 91% 60%",
  violet: "262 83% 58%",
  pink: "330 81% 56%",
  green: "150 65% 40%",
  orange: "25 95% 53%"
};
const settingsText = {
  ru: {
    pref_dock: "Положение панели", pref_left: "Слева", pref_right: "Справа", pref_top: "Сверху", pref_bottom: "Снизу", pref_density: "Плотность списков", pref_comfort: "Обычная", pref_compact: "Компактная", pref_corners: "Скругление", pref_sharp: "Малое", pref_normal: "Среднее", pref_round: "Большое", pref_text: "Размер текста", pref_s: "Мелкий", pref_m: "Обычный", pref_l: "Крупный", pref_search: "Строка поиска", pref_show: "Показывать", pref_hide: "Скрыть",
    bg_title: "Фон приложения", bg_choose: "Выбрать фото", bg_clear: "Убрать фото", bg_dim: "Яркость фото", bg_blur: "Размытие фона", bg_panels: "Непрозрачность панелей",
    settings_title: "Настройки", settings_close: "Закрыть настройки", settings_sections_label: "Разделы настроек", settings_search_placeholder: "Поиск в настройках", settings_search_empty_title: "Ничего не найдено", settings_search_empty_description: "Попробуй изменить запрос", settings_group_general: "Приложение", settings_group_data: "Данные", settings_group_other: "Прочее", settings_interface_description: "Язык приложения и внешний вид", settings_description: "Настройки Villife", settings_interface: "Интерфейс",
    settings_collection: "Импорт и экспорт", settings_collection_description: "Перенос плейлистов из Spotify и резервная копия твоей библиотеки",
    settings_theme: "Тема", settings_storage: "Хранилище", settings_playback: "Воспроизведение",
    settings_advanced: "Дополнительно", settings_about: "Об приложении", settings_language_description: "На каком языке показан весь интерфейс Villife",
    settings_theme_description: "Светлое, тёмное или как в Windows", settings_theme_system: "Как в Windows",
    settings_theme_light: "Светлая", settings_theme_dark: "Тёмная", settings_storage_description: "Треки и настройки хранятся на этом устройстве",
    settings_accent_title: "Акцентный цвет", settings_accent_description: "Основной цвет кнопок и активных элементов",
    settings_accent_default: "По умолчанию", settings_accent_blue: "Синий", settings_accent_violet: "Фиолетовый",
    settings_accent_pink: "Розовый", settings_accent_green: "Зелёный", settings_accent_orange: "Оранжевый",
    settings_header_tint: "Цвет шапки", settings_header_tint_description: "Цвет подсветки в верхней части плеера",
    settings_saved_tracks: "Треки в библиотеке", settings_saved_playlists: "Плейлисты",
    settings_storage_used: "Занято настройками и данными", settings_import: "Импортировать из Spotify",
    settings_export: "Экспортировать библиотеку",
    settings_open_storage: "Открыть расположение", settings_website: "Сайт Villife",
    nav_account: "Профиль", settings_account: "Аккаунт", settings_account_description: "Профиль хранится только на этом устройстве",
    account_name: "Имя", account_name_ph: "Как тебя зовут", account_username: "Юзернейм", account_username_ph: "имя_пользователя",
    account_birth: "Дата рождения", account_provider: "Почтовый сервис", account_email: "Почта", account_email_ph: "you@example.com",
    account_save: "Сохранить", account_clear: "Удалить профиль", account_open: "Открыть",
    account_no_profile: "Профиль не создан", account_saved: "Профиль сохранён", account_cleared: "Профиль удалён", account_empty: "Заполни хотя бы одно поле",
    settings_clear_library: "Очистить библиотеку", settings_playback_description: "Громкость и поведение плеера при воспроизведении",
    settings_volume: "Громкость", settings_volume_description: "Уровень громкости звука в плеере",
    settings_crossfade: "Кроссфейд",
    settings_crossfade_description: "Плавный переход между треками",
    settings_autoplay: "Автовоспроизведение",
    settings_autoplay_description: "Автоматически включать следующий трек",
    settings_sleep_timer: "Таймер сна",
    settings_sleep_timer_description: "Остановка музыки по таймеру",
    settings_timer_off: "Выключен",
    settings_sleep_status: "Остановка через {minutes} мин.",
    settings_sleep_stopped: "Таймер завершён — воспроизведение остановлено",
    settings_advanced_description: "Дополнительные параметры внешнего вида и поведения", settings_reduced_motion: "Уменьшить анимации",
    settings_reduced_motion_description: "Переходы становятся короче и спокойнее",
    settings_ambient_transparency: "Прозрачность фона",
    settings_ambient_transparency_description: "Интенсивность размытой обложки на фоне",
    settings_about_eyebrow: "VILLIFE · ПЛЕЕР ДЛЯ WINDOWS",
    settings_app_subtitle: "Музыкальный плеер для Windows",
    settings_about_description: "Треки, плейлисты, тексты песен и воспроизведение",
    settings_about_collection: "Твоя коллекция", settings_about_tracks: "треков",
    settings_about_playlists: "плейлистов", settings_about_local: "Локально",
    settings_about_discover: "Поиск и воспроизведение",
    settings_about_discover_description: "Треки, альбомы, плейлисты и тексты песен",
    settings_clear_title: "Очистить библиотеку?", settings_clear_cancel: "Отмена", settings_clear_action: "Очистить",
    settings_clear_confirm: "Очистить библиотеку и сохранённые плейлисты? Избранное останется. Это действие нельзя отменить",
    settings_export_error: "Не удалось экспортировать библиотеку"
  },
  en: {
    pref_dock: "Panel position", pref_left: "Left", pref_right: "Right", pref_top: "Top", pref_bottom: "Bottom", pref_density: "List density", pref_comfort: "Comfortable", pref_compact: "Compact", pref_corners: "Corners", pref_sharp: "Small", pref_normal: "Medium", pref_round: "Large", pref_text: "Text size", pref_s: "Small", pref_m: "Default", pref_l: "Large", pref_search: "Search bar", pref_show: "Show", pref_hide: "Hide",
    bg_title: "App background", bg_choose: "Choose photo", bg_clear: "Remove photo", bg_dim: "Photo brightness", bg_blur: "Background blur", bg_panels: "Panel opacity",
    settings_title: "Settings", settings_close: "Close settings", settings_sections_label: "Settings sections", settings_search_placeholder: "Search settings", settings_search_empty_title: "No settings found", settings_search_empty_description: "Try changing your search", settings_group_general: "App", settings_group_data: "Data", settings_group_other: "Other", settings_interface_description: "App language and appearance", settings_description: "Villife settings", settings_interface: "Interface",
    settings_collection: "Import & export", settings_collection_description: "Moving playlists over from Spotify and a backup copy of your library",
    settings_theme: "Theme", settings_storage: "Storage", settings_playback: "Playback",
    settings_advanced: "Advanced", settings_about: "About", settings_language_description: "The language used across the Villife interface",
    settings_theme_description: "Light, dark or the same as Windows", settings_theme_system: "System",
    settings_theme_light: "Light", settings_theme_dark: "Dark", settings_storage_description: "Tracks and settings are stored on this device",
    settings_accent_title: "Accent color", settings_accent_description: "Used for buttons, sliders and selected items",
    settings_accent_default: "Default", settings_accent_blue: "Blue", settings_accent_violet: "Violet",
    settings_accent_pink: "Pink", settings_accent_green: "Green", settings_accent_orange: "Orange",
    settings_header_tint: "Header colour", settings_header_tint_description: "The colour of the glow at the top of the player",
    settings_saved_tracks: "Tracks in library", settings_saved_playlists: "Playlists",
    settings_storage_used: "Space used by settings and data", settings_import: "Import from Spotify",
    settings_export: "Export library",
    settings_open_storage: "Open storage location", settings_website: "Villife website",
    nav_account: "Profile", settings_account: "Account", settings_account_description: "Your profile is stored on this device only",
    account_name: "Name", account_name_ph: "Your name", account_username: "Username", account_username_ph: "username",
    account_birth: "Date of birth", account_provider: "Email provider", account_email: "Email", account_email_ph: "you@example.com",
    account_save: "Save", account_clear: "Delete profile", account_open: "Open",
    account_no_profile: "No profile yet", account_saved: "Profile saved", account_cleared: "Profile deleted", account_empty: "Fill in at least one field",
    settings_clear_library: "Clear library", settings_playback_description: "Volume and how the player behaves during playback",
    settings_volume: "Volume", settings_volume_description: "Overall player volume",
    settings_crossfade: "Crossfade between tracks",
    settings_crossfade_description: "The end of one track fades into the start of the next",
    settings_autoplay: "Automatically play next track",
    settings_autoplay_description: "When a track ends, the next one starts right away",
    settings_sleep_timer: "Sleep timer",
    settings_sleep_timer_description: "The music stops by itself after the chosen time",
    settings_timer_off: "Off",
    settings_sleep_status: "Playback stops in {minutes} min",
    settings_sleep_stopped: "Timer finished — playback has stopped",
    settings_advanced_description: "Extra options for appearance and behaviour", settings_reduced_motion: "Reduce motion",
    settings_reduced_motion_description: "Transitions become shorter and calmer",
    settings_ambient_transparency: "Background transparency",
    settings_ambient_transparency_description: "How visible the blurred cover of the playing track is in the background",
    settings_about_eyebrow: "VILLIFE · PLAYER FOR WINDOWS",
    settings_app_subtitle: "Music player for Windows",
    settings_about_description: "Tracks, playlists, lyrics and playback",
    settings_about_collection: "Your collection", settings_about_tracks: "tracks",
    settings_about_playlists: "playlists", settings_about_local: "On this device",
    settings_about_discover: "Search and playback",
    settings_about_discover_description: "Tracks, albums, playlists and lyrics",
    settings_clear_title: "Clear your library?", settings_clear_cancel: "Cancel", settings_clear_action: "Clear library",
    settings_clear_confirm: "Clear the library and saved playlists? Favorites will remain. This cannot be undone",
    settings_export_error: "Could not export the library"
  }
};
const st = key => (settingsText[lang] && settingsText[lang][key]) || settingsText.ru[key] || key;

const FX_FREQS = [60, 150, 400, 1000, 2400, 15000];
const FX_LABELS = ["60", "150", "400", "1k", "2.4k", "15k"];
const FX_BUILTIN = [
  { id: "flat", name: { ru: "Нейтральный", en: "Neutral" }, gains: [0, 0, 0, 0, 0, 0], pre: 0 },
  { id: "bass", name: { ru: "Бас", en: "Bass" }, gains: [6, 4, 1, 0, 0, 0], pre: -3 },
  { id: "vocal", name: { ru: "Вокал", en: "Vocal" }, gains: [-2, -1, 1, 3, 3, 1], pre: 0 },
  { id: "bright", name: { ru: "Яркий", en: "Bright" }, gains: [-1, 0, 0, 2, 4, 6], pre: -2 },
  { id: "night", name: { ru: "Ночной", en: "Night" }, gains: [3, 2, 0, -1, -2, -3], pre: 0 }
];
const FX_SPEEDS = { slowed: 0.85, default: 1, speed: 1.25 };
const FX_SPATIAL = [0, 0.0625, 0.125, 0.25];
const FX_ECHO = [{ wet: 0, fb: 0 }, { wet: 0.22, fb: 0.28 }, { wet: 0.4, fb: 0.48 }];
const FX_LEVEL_NAMES = {
  ru: [["Нет", "Медленно", "Средне", "Быстро"], ["Нет", "Лёгкое", "Сильное"]],
  en: [["Off", "Slow", "Medium", "Fast"], ["Off", "Light", "Strong"]]
};

function fxRead(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null || value === undefined ? fallback : value;
  } catch (error) {
    return fallback;
  }
}
function fxWrite(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) {}
}
function fxDefault() {
  return { mode: "default", rate: 1, preset: "flat", gains: [0, 0, 0, 0, 0, 0], pre: 0, spatial: 0, echo: 0 };
}
function fxClean(raw) {
  const base = fxDefault();
  if (!raw || typeof raw !== "object") return base;
  const num = (value, min, max, fallback) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  };
  base.mode = ["slowed", "default", "speed", "custom"].includes(raw.mode) ? raw.mode : "default";
  base.rate = num(raw.rate, 0.5, 2, 1);
  base.preset = typeof raw.preset === "string" ? raw.preset : null;
  if (Array.isArray(raw.gains) && raw.gains.length === 6) base.gains = raw.gains.map(value => num(value, -12, 12, 0));
  base.pre = num(raw.pre, -12, 12, 0);
  base.spatial = Math.round(num(raw.spatial, 0, FX_SPATIAL.length - 1, 0));
  base.echo = Math.round(num(raw.echo, 0, FX_ECHO.length - 1, 0));
  return base;
}

let fxGlobal = fxClean(fxRead("vl_fx", null));
let fxState = fxClean(fxGlobal);
let fxUserPresets = fxRead("vl_eq_presets", []).filter(item => item && typeof item.id === "string" && Array.isArray(item.gains));
let fxStars = fxRead("vl_eq_stars", []);
let fxTrackMemory = fxRead("vl_track_fx", {});
let fxNodes = null;
let fxNaming = false;

function fxTrackKey(track) {
  return track ? String(track.source || "") + ":" + String(track.id || "") : "";
}
function fxCurrentKey() {
  return qIndex >= 0 && queue[qIndex] ? fxTrackKey(queue[qIndex]) : "";
}
function fxRate() {
  return fxState.mode === "custom" ? fxState.rate : (FX_SPEEDS[fxState.mode] || 1);
}
function fxIsActive() {
  return fxState.gains.some(value => value !== 0) || fxState.pre !== 0 || fxState.spatial > 0 || fxState.echo > 0 ||
    vlGet("normalize") === "on" || vlGet("muffle") === "on";
}
function fxAllPresets() {
  const builtin = FX_BUILTIN.map(item => ({ id: item.id, name: item.name[lang === "en" ? "en" : "ru"], gains: item.gains, pre: item.pre, builtin: true }));
  const user = fxUserPresets.map(item => ({ id: item.id, name: item.name, gains: item.gains, pre: item.pre || 0, builtin: false }));
  return user.concat(builtin).map(item => Object.assign(item, { star: fxStars.includes(item.id) }))
    .sort((a, b) => Number(b.star) - Number(a.star));
}

function buildFxChain(ctx) {
  const input = ctx.createGain();
  const filters = FX_FREQS.map((freq, index) => {
    const filter = ctx.createBiquadFilter();
    filter.type = index === 0 ? "lowshelf" : index === FX_FREQS.length - 1 ? "highshelf" : "peaking";
    filter.frequency.value = freq;
    filter.Q.value = 1.05;
    filter.gain.value = 0;
    return filter;
  });
  const pre = ctx.createGain();
  const panner = ctx.createStereoPanner();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.type = "sine";
  lfo.frequency.value = 0.1;
  lfoGain.gain.value = 0;
  lfo.connect(lfoGain);
  lfoGain.connect(panner.pan);
  lfo.start();
  const delay = ctx.createDelay(1);
  delay.delayTime.value = 0.3;
  const feedback = ctx.createGain();
  feedback.gain.value = 0;
  const wet = ctx.createGain();
  wet.gain.value = 0;
  const dry = ctx.createGain();
  const comp = ctx.createDynamicsCompressor();
  let node = input;
  filters.forEach(filter => { node.connect(filter); node = filter; });
  node.connect(pre);
  pre.connect(panner);
  panner.connect(dry);
  panner.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  dry.connect(comp);
  wet.connect(comp);
  const muffle = ctx.createBiquadFilter();
  muffle.type = "lowpass";
  muffle.frequency.value = 20000;
  muffle.Q.value = 0.7;
  const muffleGain = ctx.createGain();
  comp.connect(muffle);
  muffle.connect(muffleGain);
  muffleGain.connect(ctx.destination);
  return { input, filters, pre, panner, lfo, lfoGain, delay, feedback, wet, dry, comp, muffle, muffleGain };
}

function applyFxNodes() {
  if (!fxNodes || !audioContext) return;
  const now = audioContext.currentTime;
  fxState.gains.forEach((value, index) => fxNodes.filters[index].gain.setTargetAtTime(value, now, 0.02));
  fxNodes.pre.gain.setTargetAtTime(Math.pow(10, fxState.pre / 20), now, 0.02);
  const speed = FX_SPATIAL[fxState.spatial] || 0;
  if (speed) fxNodes.lfo.frequency.setTargetAtTime(speed, now, 0.05);
  fxNodes.lfoGain.gain.setTargetAtTime(speed ? 0.9 : 0, now, 0.15);
  const echo = FX_ECHO[fxState.echo] || FX_ECHO[0];
  fxNodes.wet.gain.setTargetAtTime(echo.wet, now, 0.05);
  fxNodes.feedback.gain.setTargetAtTime(echo.fb, now, 0.05);
  const mono = vlGet("mono") === "on";
  fxNodes.input.channelCountMode = mono ? "explicit" : "max";
  fxNodes.input.channelCount = mono ? 1 : 2;
  fxNodes.input.channelInterpretation = "speakers";
  const normalize = vlGet("normalize") === "on";
  const comp = fxNodes.comp;
  comp.threshold.setTargetAtTime(normalize ? -26 : -1, now, 0.05);
  comp.knee.setTargetAtTime(normalize ? 24 : 0, now, 0.05);
  comp.ratio.setTargetAtTime(normalize ? 4 : 20, now, 0.05);
  comp.attack.setTargetAtTime(normalize ? 0.012 : 0.003, now, 0.05);
  comp.release.setTargetAtTime(normalize ? 0.25 : 0.1, now, 0.05);
  const muffled = vlGet("muffle") === "on";
  fxNodes.muffle.frequency.setTargetAtTime(muffled ? 300 : 20000, now, muffled ? 0.04 : 0.2);
}

function applyFxRate() {
  const rate = fxRate();
  [audio, standbyAudio].forEach(element => {
    if (!element) return;
    try {
      element.defaultPlaybackRate = rate;
      element.playbackRate = rate;
      const keepPitch = fxState.mode === "default" || fxState.mode === "custom";
      element.preservesPitch = keepPitch;
      element.webkitPreservesPitch = keepPitch;
    } catch (error) {}
  });
}

async function applyFx() {
  applyFxRate();
  const gesture = !navigator.userActivation || navigator.userActivation.hasBeenActive;
  if (fxIsActive() && (audioContext || gesture)) {
    try { await ensureAudioGraph(); } catch (error) { console.error("Equalizer could not start.", error); }
  }
  applyFxNodes();
  renderFxPopover();
  const toggle = $("pl-fx-toggle");
  if (toggle) toggle.classList.toggle("is-active", fxIsActive() || fxRate() !== 1);
}

function fxCommit() {
  const key = fxCurrentKey();
  if (key && fxTrackMemory[key]) {
    fxTrackMemory[key] = fxClean(fxState);
    fxWrite("vl_track_fx", fxTrackMemory);
  } else {
    fxGlobal = fxClean(fxState);
    fxWrite("vl_fx", fxGlobal);
  }
  applyFx();
}

function fxOnTrackChange(track) {
  const key = fxTrackKey(track);
  fxState = fxClean(key && fxTrackMemory[key] ? fxTrackMemory[key] : fxGlobal);
  applyFx();
}

function fxSetBand(index, value) {
  fxState.gains[index] = Math.min(12, Math.max(-12, Math.round(value * 2) / 2));
  const user = fxUserPresets.find(item => item.id === fxState.preset);
  if (user) {
    user.gains = fxState.gains.slice();
    user.pre = fxState.pre;
    fxWrite("vl_eq_presets", fxUserPresets);
  } else {
    fxState.preset = null;
  }
}

function fxSelectPreset(id) {
  const preset = fxAllPresets().find(item => item.id === id);
  if (!preset) return;
  fxState.preset = preset.id;
  fxState.gains = preset.gains.slice();
  fxState.pre = preset.pre || 0;
  fxCommit();
}

function fxAddPreset(name, source) {
  const base = source || { gains: fxState.gains, pre: fxState.pre };
  const preset = {
    id: "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    name: String(name || "").trim().slice(0, 24) || (lang === "en" ? "My preset" : "Мой пресет"),
    gains: base.gains.map(Number).slice(0, 6),
    pre: Number(base.pre) || 0
  };
  fxUserPresets.push(preset);
  fxWrite("vl_eq_presets", fxUserPresets);
  fxState.preset = preset.id;
  fxState.gains = preset.gains.slice();
  fxState.pre = preset.pre;
  return preset;
}

const fxIcons = {
  slowed: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 3h6"/></svg>',
  speed: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.66953 9.91436L8.73167 5.77133C10.711 3.09327 11.7007 1.75425 12.6241 2.03721C13.5474 2.32018 13.5474 3.96249 13.5474 7.24712V7.55682C13.5474 8.74151 13.5474 9.33386 13.926 9.70541L13.946 9.72466C14.3327 10.0884 14.9492 10.0884 16.1822 10.0884C18.4011 10.0884 19.5106 10.0884 19.8855 10.7613C19.8917 10.7724 19.8977 10.7837 19.9036 10.795C20.2576 11.4784 19.6152 12.3475 18.3304 14.0857L15.2683 18.2287C13.2889 20.9067 12.2992 22.2458 11.3758 21.9628C10.4525 21.6798 10.4525 20.0375 10.4525 16.7528L10.4526 16.4433C10.4526 15.2585 10.4526 14.6662 10.074 14.2946L10.054 14.2754C9.6673 13.9117 9.05079 13.9117 7.81775 13.9117C5.59888 13.9117 4.48945 13.9117 4.1145 13.2387C4.10829 13.2276 4.10225 13.2164 4.09639 13.205C3.74244 12.5217 4.3848 11.6526 5.66953 9.91436Z"/></svg>',
  custom: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.25 14C10.9069 14 12.25 15.3431 12.25 17C12.25 18.6569 10.9069 20 9.25 20C7.59315 20 6.25 18.6569 6.25 17C6.25 15.3431 7.59315 14 9.25 14Z"/><path d="M14.25 4C12.5931 4 11.25 5.34315 11.25 7C11.25 8.65685 12.5931 10 14.25 10C15.9069 10 17.25 8.65685 17.25 7C17.25 5.34315 15.9069 4 14.25 4Z"/><path d="M8.75 6.20852C9.16421 6.20852 9.5 6.54431 9.5 6.95852C9.5 7.37273 9.16421 7.70852 8.75 7.70852L1.75 7.70852C1.33579 7.70852 1 7.37273 1 6.95852C1 6.54431 1.33579 6.20852 1.75 6.20852H8.75Z"/><path d="M14.75 16.2085C14.3358 16.2085 14 16.5443 14 16.9585C14 17.3727 14.3358 17.7085 14.75 17.7085H21.75C22.1642 17.7085 22.5 17.3727 22.5 16.9585C22.5 16.5443 22.1642 16.2085 21.75 16.2085H14.75Z"/><path d="M1 16.9585C1 16.5443 1.33579 16.2085 1.75 16.2085H3.75C4.16421 16.2085 4.5 16.5443 4.5 16.9585C4.5 17.3727 4.16421 17.7085 3.75 17.7085H1.75C1.33579 17.7085 1 17.3727 1 16.9585Z"/><path d="M21.75 6.20852C22.1642 6.20852 22.5 6.54431 22.5 6.95852C22.5 7.37273 22.1642 7.70852 21.75 7.70852L19.75 7.70852C19.3358 7.70852 19 7.37273 19 6.95852C19 6.54431 19.3358 6.20852 19.75 6.20852H21.75Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.15316 5.40838C10.4198 3.13613 11.0531 2 12 2C12.9469 2 13.5802 3.13612 14.8468 5.40837L15.1745 5.99623C15.5345 6.64193 15.7144 6.96479 15.9951 7.17781C16.2757 7.39083 16.6251 7.4699 17.3241 7.62805L17.9605 7.77203C20.4201 8.32856 21.65 8.60682 21.9426 9.54773C22.2352 10.4886 21.3968 11.4691 19.7199 13.4299L19.2861 13.9372C18.8096 14.4944 18.5713 14.773 18.4641 15.1177C18.357 15.4624 18.393 15.8341 18.465 16.5776L18.5306 17.2544C18.7841 19.8706 18.9109 21.1787 18.1449 21.7602C17.3788 22.3417 16.2273 21.8115 13.9243 20.7512L13.3285 20.4768C12.6741 20.1755 12.3469 20.0248 12 20.0248C11.6531 20.0248 11.3259 20.1755 10.6715 20.4768L10.0757 20.7512C7.77268 21.8115 6.62118 22.3417 5.85515 21.7602C5.08912 21.1787 5.21588 19.8706 5.4694 17.2544L5.53498 16.5776C5.60703 15.8341 5.64305 15.4624 5.53586 15.1177C5.42868 14.773 5.19043 14.4944 4.71392 13.9372L4.2801 13.4299C2.60325 11.4691 1.76482 10.4886 2.05742 9.54773C2.35002 8.60682 3.57986 8.32856 6.03954 7.77203L6.67589 7.62805C7.37485 7.4699 7.72433 7.39083 8.00494 7.17781C8.28555 6.96479 8.46553 6.64194 8.82547 5.99623L9.15316 5.40838Z"/></svg>',
  neutral: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 12.75C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25L20 11.25C20.4142 11.25 20.75 11.5858 20.75 12C20.75 12.4142 20.4142 12.75 20 12.75L4 12.75Z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.2402 5.61426C17.9551 5.61426 19.3127 5.61431 20.1562 6.46094C20.9998 7.30786 21 8.67127 21 11.3975V16.2168C21 18.9429 20.9998 20.3064 20.1562 21.1533C19.3127 21.9998 17.955 22 15.2402 22H12.3604C9.64515 22 8.2869 22.0002 7.44336 21.1533C6.59984 20.3064 6.60059 18.9429 6.60059 16.2168V11.3975C6.60059 8.67128 6.59984 7.30786 7.44336 6.46094C8.28689 5.61402 9.64506 5.61426 12.3604 5.61426H15.2402Z"/><path d="M15.2402 2C16.7616 2.0001 18.0629 2.94764 18.5898 4.28711C17.7091 4.16822 16.6114 4.16887 15.335 4.16895H12.2656C10.9891 4.16887 9.8886 4.16821 9.00781 4.28711C8.06393 4.41454 7.15966 4.70266 6.42578 5.43945C5.69187 6.17631 5.40523 7.08449 5.27832 8.03223C5.15992 8.91654 5.16008 10.0211 5.16016 11.3027V16.3125C5.1601 17.374 5.16027 18.6502 5.22754 19.5596C3.92032 19.0177 3 17.7249 3 16.2168V10.3789C2.99999 8.60799 3.00049 7.20531 3.14746 6.10742C3.29878 4.97738 3.61751 4.06213 4.33594 3.34082C5.05433 2.61968 5.96542 2.29937 7.09082 2.14746C8.18439 1.99988 9.58168 1.99999 11.3457 2H15.2402Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6.52381C3 6.12932 3.32671 5.80952 3.72973 5.80952H8.51787C8.52437 4.9683 8.61554 3.81504 9.45037 3.01668C10.1074 2.38839 11.0081 2 12 2C12.9919 2 13.8926 2.38839 14.5496 3.01668C15.3844 3.81504 15.4756 4.9683 15.4821 5.80952H20.2703C20.6733 5.80952 21 6.12932 21 6.52381C21 6.9183 20.6733 7.2381 20.2703 7.2381H3.72973C3.32671 7.2381 3 6.9183 3 6.52381Z"/><path d="M11.5956 22H12.4044C15.1871 22 16.5785 22 17.4831 21.1141C18.3878 20.2281 18.4803 18.7749 18.6654 15.8685L18.9321 11.6806C19.0326 10.1036 19.0828 9.31511 18.6289 8.81545C18.1751 8.31579 17.4087 8.31579 15.876 8.31579H8.12404C6.59127 8.31579 5.82488 8.31579 5.37105 8.81545C4.91722 9.31511 4.96744 10.1036 5.06788 11.6806L5.33459 15.8685C5.5197 18.7749 5.61225 20.2281 6.51689 21.1141C7.42153 22 8.81289 22 11.5956 22ZM10.2463 12.1885C10.2051 11.7546 9.83753 11.4381 9.42537 11.4815C9.01321 11.5249 8.71251 11.9117 8.75372 12.3456L9.25372 17.6087C9.29494 18.0426 9.66247 18.3591 10.0746 18.3157C10.4868 18.2724 10.7875 17.8855 10.7463 17.4516L10.2463 12.1885ZM14.5746 11.4815C14.9868 11.5249 15.2875 11.9117 15.2463 12.3456L14.7463 17.6087C14.7051 18.0426 14.3375 18.3591 13.9254 18.3157C13.5132 18.2724 13.2125 17.8855 13.2537 17.4516L13.7537 12.1885C13.7949 11.7546 14.1625 11.4381 14.5746 11.4815Z" fill-rule="evenodd" clip-rule="evenodd"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.0205 3.25C12.4347 3.25005 12.7705 3.58582 12.7705 4V11.25H20C20.4142 11.25 20.75 11.5858 20.75 12C20.75 12.4142 20.4142 12.75 20 12.75H12.7705V20C12.7705 20.4142 12.4347 20.75 12.0205 20.75C11.6063 20.75 11.2705 20.4142 11.2705 20V12.75H4C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25H11.2705V4C11.2705 3.58579 11.6063 3.25 12.0205 3.25Z"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 11.0975V16.0909C21 19.1875 21 20.7358 20.2659 21.4123C19.9158 21.735 19.4739 21.9377 19.0031 21.9915C18.016 22.1045 16.8633 21.0849 14.5578 19.0458C13.5388 18.1445 13.0292 17.6938 12.4397 17.5751C12.1494 17.5166 11.8506 17.5166 11.5603 17.5751C10.9708 17.6938 10.4612 18.1445 9.44216 19.0458C7.13673 21.0849 5.98402 22.1045 4.99692 21.9915C4.52615 21.9377 4.08421 21.735 3.73411 21.4123C3 20.7358 3 19.1875 3 16.0909V11.0975C3 6.80891 3 4.6646 4.31802 3.3323C5.63604 2 7.75736 2 12 2C16.2426 2 18.364 2 19.682 3.3323C21 4.6646 21 6.80891 21 11.0975ZM8.25 6C8.25 5.58579 8.58579 5.25 9 5.25H15C15.4142 5.25 15.75 5.58579 15.75 6C15.75 6.41421 15.4142 6.75 15 6.75H9C8.58579 6.75 8.25 6.41421 8.25 6Z" fill-rule="evenodd" clip-rule="evenodd"/></svg>'
};

function fxText() {
  return lang === "en" ? {
    speed: "Speed", slowed: "Slowed", normal: "Default", fast: "Speed", custom: "Custom", eq: "Equalizer",
    gain: "Gain", unit: "dB", space: "Space", circle: "Around you", echo: "Echo", remember: "Remember for this track",
    forget: "Remembered · forget", copy: "Duplicate", del: "Delete", add: "Save as preset", name: "Preset name", ok: "Save",
    rate: "Speed", noTrack: "Play a track first"
  } : {
    speed: "Скорость", slowed: "Slowed", normal: "Default", fast: "Speed", custom: "Своя", eq: "Эквалайзер",
    gain: "Усиление", unit: "дБ", space: "Пространство", circle: "Звук по кругу", echo: "Эхо", remember: "Запомнить",
    forget: "Запомнено · забыть", copy: "Дублировать", del: "Удалить", add: "Сохранить как пресет", name: "Название пресета", ok: "Сохранить",
    rate: "Скорость", noTrack: "Сначала включи трек"
  };
}

function fxDb(value) {
  const n = Math.round(value * 2) / 2;
  return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toString().replace(".", ",");
}

function renderFxPopover() {
  const box = $("fx-popover");
  if (!box || box.hidden) return;
  const tx = fxText();
  const levels = FX_LEVEL_NAMES[lang === "en" ? "en" : "ru"];
  const presets = fxAllPresets();
  const selected = presets.find(item => item.id === fxState.preset);
  const key = fxCurrentKey();
  const remembered = !!(key && fxTrackMemory[key]);
  const mode = (id, label, icon) => '<button type="button" class="fx-chip' + (fxState.mode === id ? " is-on" : "") + '" data-fx-mode="' + id + '">' + (icon || "") + "<span>" + label + "</span></button>";
  const active = box.contains(document.activeElement) ? document.activeElement.getAttribute("data-fx-focus") : null;
  box.innerHTML =
    '<div class="fx-title">' + tx.speed + "</div>" +
    '<div class="fx-chips">' + mode("slowed", tx.slowed, fxIcons.slowed) + mode("default", tx.normal) + mode("speed", tx.fast, fxIcons.speed) + mode("custom", tx.custom, fxIcons.custom) + "</div>" +
    (fxState.mode === "custom"
      ? '<div class="fx-custom"><input type="range" class="slider fx-rate" min="0.5" max="2" step="0.05" value="' + fxState.rate + '" data-fx-focus="rate" aria-label="' + tx.rate + '"><b>' + fxState.rate.toFixed(2).replace(/\.?0+$/, "") + "×</b></div>"
      : "") +
    '<div class="fx-head"><div class="fx-title">' + tx.eq + '</div><div class="fx-tools">' +
      '<button type="button" class="fx-tool" data-fx-act="copy" title="' + tx.copy + '" aria-label="' + tx.copy + '">' + fxIcons.copy + "</button>" +
      '<button type="button" class="fx-tool" data-fx-act="delete" title="' + tx.del + '" aria-label="' + tx.del + '"' + (selected && !selected.builtin ? "" : " disabled") + ">" + fxIcons.trash + "</button>" +
      '<button type="button" class="fx-tool" data-fx-act="add" title="' + tx.add + '" aria-label="' + tx.add + '">' + fxIcons.plus + "</button>" +
    "</div></div>" +
    (fxNaming
      ? '<form class="fx-name" data-fx-name><input type="text" maxlength="24" placeholder="' + tx.name + '" data-fx-focus="name" autocomplete="off"><button type="submit" class="fx-chip is-on">' + tx.ok + "</button></form>"
      : "") +
    '<div class="fx-chips fx-presets">' + presets.map(item =>
      '<span class="fx-chip fx-preset' + (fxState.preset === item.id ? " is-on" : "") + '" data-fx-preset="' + esc(item.id) + '" role="button" tabindex="0">' +
        '<i class="fx-star' + (item.star ? " is-on" : "") + '" data-fx-star="' + esc(item.id) + '" role="button" aria-label="★">' + (item.id === "flat" && !item.star ? fxIcons.neutral : fxIcons.star) + "</i>" +
        "<span>" + esc(item.name) + "</span></span>").join("") + "</div>" +
    '<div class="fx-bands">' + FX_LABELS.map((label, index) =>
      '<div class="fx-band"><div class="fx-v" data-fx-band="' + index + '" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + label + ' Hz" aria-valuemin="-12" aria-valuemax="12" aria-valuenow="' + fxState.gains[index] + '" aria-valuetext="' + fxDb(fxState.gains[index]) + " " + tx.unit + '">' +
        '<div class="fx-v-in"><i class="fx-v-fill" style="' + fxFillStyle(fxState.gains[index]) + '"></i><b class="fx-v-thumb" style="top:' + fxThumbTop(fxState.gains[index]) + '%"></b></div></div><span>' + label + "</span></div>").join("") + "</div>" +
    '<label class="fx-row fx-gain" style="--p:' + Math.round((fxState.pre + 12) / 24 * 100) + '%"><span>' + tx.gain + "</span><b>" + fxDb(fxState.pre) + " " + tx.unit + '</b><input type="range" min="-12" max="12" step="0.5" value="' + fxState.pre + '" data-fx-focus="pre" aria-label="' + tx.gain + '"></label>' +
    '<div class="fx-title">' + tx.space + "</div>" +
    '<button type="button" class="fx-row" data-fx-cycle="spatial"><span>' + tx.circle + "</span><b>" + levels[0][fxState.spatial] + "</b></button>" +
    '<button type="button" class="fx-row" data-fx-cycle="echo"><span>' + tx.echo + "</span><b>" + levels[1][fxState.echo] + "</b></button>" +
    '<button type="button" class="fx-remember' + (remembered ? " is-on" : "") + '" data-fx-act="remember"' + (key ? "" : " disabled") + ">" + fxIcons.bookmark + "<span>" + (key ? (remembered ? tx.forget : tx.remember) : tx.noTrack) + "</span></button>";
  if (active) {
    const again = box.querySelector('[data-fx-focus="' + active + '"]');
    if (again) again.focus();
  }
  if (fxNaming) {
    const input = box.querySelector("[data-fx-name] input");
    if (input && !active) input.focus();
  }
}

function fxThumbTop(value) {
  return Math.round((1 - (value + 12) / 24) * 1000) / 10;
}
function fxFillStyle(value) {
  const mid = 50;
  const top = fxThumbTop(value);
  return "top:calc(" + Math.min(mid, top) + "% - 0.75rem);height:calc(" + Math.abs(top - mid) + "% + 1.5rem)";
}

function fxPopoverOpen() {
  const box = $("fx-popover");
  return !!box && !box.hidden;
}

let fxPopoverTimer = null;
function setFxPopover(open, returnFocus) {
  const box = $("fx-popover");
  clearTimeout(fxPopoverTimer);
  $("pl-fx-toggle").setAttribute("aria-expanded", String(open));
  if (open) {
    box.hidden = false;
    fxNaming = false;
    renderFxPopover();
    void box.offsetWidth;
    box.classList.add("is-open");
    return;
  }
  box.classList.remove("is-open");
  fxPopoverTimer = setTimeout(() => { box.hidden = true; }, 220);
  if (returnFocus) $("pl-fx-toggle").focus();
}

function initFxUi() {
  const box = $("fx-popover");
  $("pl-fx-toggle").addEventListener("click", () => setFxPopover(box.hidden));
  document.addEventListener("pointerdown", event => {
    if (!box.hidden && !event.target.closest(".pl-right")) setFxPopover(false);
  });

  box.addEventListener("click", event => {
    const star = event.target.closest("[data-fx-star]");
    if (star) {
      event.stopPropagation();
      const id = star.dataset.fxStar;
      fxStars = fxStars.includes(id) ? fxStars.filter(item => item !== id) : fxStars.concat(id);
      fxWrite("vl_eq_stars", fxStars);
      renderFxPopover();
      return;
    }
    const preset = event.target.closest("[data-fx-preset]");
    if (preset) { fxSelectPreset(preset.dataset.fxPreset); return; }
    const modeButton = event.target.closest("[data-fx-mode]");
    if (modeButton) {
      fxState.mode = modeButton.dataset.fxMode;
      fxCommit();
      return;
    }
    const cycle = event.target.closest("[data-fx-cycle]");
    if (cycle) {
      const name = cycle.dataset.fxCycle;
      const max = name === "spatial" ? FX_SPATIAL.length : FX_ECHO.length;
      fxState[name] = (fxState[name] + 1) % max;
      fxCommit();
      return;
    }
    const act = event.target.closest("[data-fx-act]");
    if (!act || act.disabled) return;
    const kind = act.dataset.fxAct;
    if (kind === "add") {
      fxNaming = !fxNaming;
      renderFxPopover();
    } else if (kind === "copy") {
      const current = fxAllPresets().find(item => item.id === fxState.preset);
      fxAddPreset(current ? current.name + " 2" : "", null);
      fxCommit();
    } else if (kind === "delete") {
      const id = fxState.preset;
      fxUserPresets = fxUserPresets.filter(item => item.id !== id);
      fxStars = fxStars.filter(item => item !== id);
      fxWrite("vl_eq_presets", fxUserPresets);
      fxWrite("vl_eq_stars", fxStars);
      fxState.preset = null;
      fxCommit();
    } else if (kind === "remember") {
      const key = fxCurrentKey();
      if (!key) return;
      if (fxTrackMemory[key]) delete fxTrackMemory[key];
      else fxTrackMemory[key] = fxClean(fxState);
      fxWrite("vl_track_fx", fxTrackMemory);
      renderFxPopover();
      toast(fxTrackMemory[key] ? (lang === "en" ? "Sound saved for this track" : "Звук запомнен для этого трека") : (lang === "en" ? "Track settings cleared" : "Настройки трека сброшены"));
    }
  });
  box.addEventListener("keydown", event => {
    const preset = event.target.closest && event.target.closest("[data-fx-preset]");
    if (preset && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      fxSelectPreset(preset.dataset.fxPreset);
    }
  });
  box.addEventListener("submit", event => {
    event.preventDefault();
    const input = box.querySelector("[data-fx-name] input");
    fxAddPreset(input ? input.value : "", null);
    fxNaming = false;
    fxCommit();
  });
  box.addEventListener("input", event => {
    const target = event.target;
    if (target.matches(".fx-rate")) {
      fxState.rate = Number(target.value);
      applyFxRate();
      const label = target.nextElementSibling;
      if (label) label.textContent = fxState.rate.toFixed(2).replace(/\.?0+$/, "") + "×";
    } else if (target.matches('[data-fx-focus="pre"]')) {
      fxState.pre = Number(target.value);
      const user = fxUserPresets.find(item => item.id === fxState.preset);
      if (user) { user.pre = fxState.pre; fxWrite("vl_eq_presets", fxUserPresets); }
      const row = target.closest(".fx-gain");
      row.style.setProperty("--p", Math.round((fxState.pre + 12) / 24 * 100) + "%");
      row.querySelector("b").textContent = fxDb(fxState.pre) + " " + fxText().unit;
      applyFxNodes();
    }
  });
  box.addEventListener("change", event => {
    if (event.target.matches(".fx-rate, [data-fx-focus='pre']")) fxCommit();
  });

  let dragBand = null;
  const bandValue = (element, clientY) => {
    const rect = (element.querySelector(".fx-v-in") || element).getBoundingClientRect();
    return Math.max(-12, Math.min(12, (0.5 - (clientY - rect.top) / rect.height) * 24));
  };
  const paintBand = element => {
    const index = Number(element.dataset.fxBand);
    const value = fxState.gains[index];
    element.querySelector(".fx-v-thumb").style.top = fxThumbTop(value) + "%";
    element.querySelector(".fx-v-fill").setAttribute("style", fxFillStyle(value));
    element.setAttribute("aria-valuenow", String(value));
    element.setAttribute("aria-valuetext", fxDb(value) + " " + fxText().unit);
  };
  box.addEventListener("pointerdown", event => {
    const band = event.target.closest("[data-fx-band]");
    if (!band) return;
    dragBand = band;
    band.setPointerCapture(event.pointerId);
    fxSetBand(Number(band.dataset.fxBand), bandValue(band, event.clientY));
    paintBand(band);
    ensureAudioGraph().then(applyFxNodes).catch(() => {});
    applyFxNodes();
    event.preventDefault();
  });
  box.addEventListener("pointermove", event => {
    if (!dragBand) return;
    fxSetBand(Number(dragBand.dataset.fxBand), bandValue(dragBand, event.clientY));
    paintBand(dragBand);
    applyFxNodes();
  });
  const endDrag = () => {
    if (!dragBand) return;
    dragBand = null;
    fxCommit();
  };
  box.addEventListener("pointerup", endDrag);
  box.addEventListener("pointercancel", endDrag);
  box.addEventListener("dblclick", event => {
    const band = event.target.closest("[data-fx-band]");
    if (!band) return;
    fxSetBand(Number(band.dataset.fxBand), 0);
    fxCommit();
  });
  box.addEventListener("keydown", event => {
    const band = event.target.closest && event.target.closest("[data-fx-band]");
    if (!band) return;
    const step = event.key === "ArrowUp" || event.key === "ArrowRight" ? 0.5 : event.key === "ArrowDown" || event.key === "ArrowLeft" ? -0.5 : 0;
    if (!step) return;
    event.preventDefault();
    const index = Number(band.dataset.fxBand);
    fxSetBand(index, fxState.gains[index] + step);
    paintBand(band);
    applyFxNodes();
    clearTimeout(box._fxKeyTimer);
    box._fxKeyTimer = setTimeout(fxCommit, 350);
  });
  applyFxRate();
  [audio, standbyAudio].forEach(element => element.addEventListener("play", () => {
    if (audioContext && audioContext.state === "suspended") audioContext.resume().catch(() => {});
  }));
  $("pl-fx-toggle").classList.toggle("is-active", fxIsActive() || fxRate() !== 1);
}

async function ensureAudioGraph() {
  if (!audioContext) {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) throw new Error("Web Audio is not supported.");
    audioContext = new AudioContextConstructor();
    fxNodes = buildFxChain(audioContext);
    [audioDeck, standbyDeck].forEach((deck, index) => {
      deck.source = audioContext.createMediaElementSource(deck.element);
      deck.gain = audioContext.createGain();
      deck.gain.gain.value = index === 0 ? 1 : 0;
      deck.source.connect(deck.gain);
      deck.gain.connect(fxNodes.input);
    });
    applyFxNodes();
    if (typeof applyAudioOutput === "function") applyAudioOutput();
  }
  if (audioContext.state === "closed") throw new Error("The audio context is closed.");
  if (audioContext.state !== "running") await audioContext.resume();
}

function clampVolume(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 0.8;
  return Math.min(1, Math.max(0, numeric));
}

function syncVolumeUi() {
  if (volumeSliderAnimationFrame) {
    cancelAnimationFrame(volumeSliderAnimationFrame);
    volumeSliderAnimationFrame = 0;
  }
  const current = clampVolume(audio.volume);
  const percent = Math.round(current * 100);
  [[$("pl-vol"), audio.muted ? 0 : current], [$("settings-volume"), current]].forEach(([slider, value]) => {
    if (!slider) return;
    slider.value = String(value);
    slider.style.setProperty("--value", Math.round(value * 100) + "%");
  });
  const percentText = $("settings-volume-value");
  if (percentText) percentText.value = percent + "%";
  const playerValue = $("pl-volume-value");
  if (playerValue) playerValue.textContent = Math.round((audio.muted ? 0 : current) * 100) + "%";
}

function animatePlayerVolumeSlider(target) {
  const slider = $("pl-vol");
  if (!slider) return;
  if (volumeSliderAnimationFrame) cancelAnimationFrame(volumeSliderAnimationFrame);

  const start = clampVolume(slider.value);
  const end = clampVolume(target);
  const reduceMotion = document.documentElement.classList.contains("reduced-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reduceMotion ? 0 : 220;
  if (start === end || duration === 0) {
    slider.value = String(end);
    slider.style.setProperty("--value", Math.round(end * 100) + "%");
    volumeSliderAnimationFrame = 0;
    return;
  }

  const startedAt = performance.now();
  const animate = now => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = start + (end - start) * eased;
    slider.value = String(value);
    slider.style.setProperty("--value", Math.round(value * 100) + "%");
    if (progress < 1) {
      volumeSliderAnimationFrame = requestAnimationFrame(animate);
    } else {
      slider.value = String(end);
      slider.style.setProperty("--value", Math.round(end * 100) + "%");
      volumeSliderAnimationFrame = 0;
    }
  };
  volumeSliderAnimationFrame = requestAnimationFrame(animate);
}

function setPlaybackVolume(value) {
  const nextVolume = clampVolume(value);
  audio.volume = nextVolume;
  standbyAudio.volume = nextVolume;
  localStorage.setItem("volume", String(nextVolume));
  syncVolumeUi();
}

function setPlaybackMuted(muted) {
  const changed = audio.muted !== muted;
  audio.muted = muted;
  standbyAudio.muted = muted;
  if (changed) animatePlayerVolumeSlider(muted ? 0 : audio.volume);
}

function togglePlaybackMute() {
  if (audio.muted) setPlaybackMuted(false);
  else if (audio.volume === 0) setPlaybackVolume(0.5);
  else setPlaybackMuted(true);
  updateMuteIcon();
}

function finishCrossfade() {
  if (!crossfadeActive) return;
  clearTimeout(crossfadeTimer);
  crossfadeTimer = null;
  const now = audioContext.currentTime;
  audioDeck.gain.gain.cancelScheduledValues(now);
  audioDeck.gain.gain.setValueAtTime(1, now);
  standbyDeck.gain.gain.cancelScheduledValues(now);
  standbyDeck.gain.gain.setValueAtTime(0, now);
  standbyAudio.pause();
  crossfadeActive = false;
  crossfadePrevious = null;
  preloadNextTrack();
}

function recoverCrossfade(error) {
  if (!crossfadeActive || !crossfadePrevious) return false;
  clearTimeout(crossfadeTimer);
  crossfadeTimer = null;
  const failedDeck = audioDeck;
  const previousDeck = standbyDeck;
  const now = audioContext.currentTime;
  failedDeck.gain.gain.cancelScheduledValues(now);
  failedDeck.gain.gain.setValueAtTime(0, now);
  previousDeck.gain.gain.cancelScheduledValues(now);
  previousDeck.gain.gain.setValueAtTime(1, now);
  failedDeck.element.pause();
  audioDeck = previousDeck;
  standbyDeck = failedDeck;
  audio = audioDeck.element;
  standbyAudio = standbyDeck.element;
  queue = crossfadePrevious.queue;
  qIndex = crossfadePrevious.index;
  crossfadeActive = false;
  crossfadePrevious = null;
  console.error("The incoming track failed during crossfade.", error);
  toast(t("playback_error"));
  renderPlayer();
  refreshViews();
  return true;
}

function cancelCrossfade() {
  crossfadeId++;
  crossfadePending = false;
  if (crossfadeActive) {
    finishCrossfade();
    return;
  }
  clearTimeout(crossfadeTimer);
  crossfadeTimer = null;
  standbyAudio.pause();
  if (audioDeck.gain && standbyDeck.gain) {
    audioDeck.gain.gain.value = 1;
    standbyDeck.gain.gain.value = 0;
  }
}

function abortPendingCrossfade(error) {
  if (!crossfadePending) return;
  const previous = crossfadePrevious;
  const targetQueue = queue;
  const targetIndex = qIndex;
  cancelCrossfade();
  crossfadePrevious = null;
  if (previous) {
    queue = previous.queue;
    qIndex = previous.index;
  }
  console.error("The next audio stream failed during crossfade.", error);
  toast(t("playback_error"));
  if (targetQueue[targetIndex]) playAt(targetQueue, targetIndex);
  else renderPlayer();
}

function isHlsStreamSrc(src, id) {
  if (!/\/v1\/stream\/|\/api\/stream\?id=/.test(String(src || ""))) return false;
  const protocol = id ? streamProtocols.get(id) : null;
  return protocol ? protocol === "hls" : true;
}

async function resolveStreamProtocol(track) {
  if (!track) return "other";
  if (streamProtocols.has(track.id)) return streamProtocols.get(track.id);
  if (!/^sc:\d+$/.test(String(track.id || ""))) return "other";
  try {
    const info = await getJson("/api/stream/resolve?id=" + encodeURIComponent(track.id));
    if (info.ok && info.protocol) {
      streamProtocols.set(track.id, info.protocol);
      return info.protocol;
    }
  } catch (error) {}
  return "hls";
}

function preloadNextTrack() {
  if (!$("settings-crossfade").checked || crossfadePending || crossfadeActive || qIndex < 0 || !queue.length) return;
  if (view === "wave" && waveTracks.length) {
    waveNextPick = wavePick(waveTracks, queue[qIndex]);
    if (!waveNextPick && queue[qIndex]) {
      fetchSeedTracks(queue[qIndex]).then(tracks => {
        tracks.forEach(track => {
          if (!waveTracks.some(item => sameTrack(item, track))) waveTracks.push(track);
        });
        waveNextPick = wavePick(waveTracks, queue[qIndex]) || waveNextPick;
      });
    }
    const src = waveNextPick && trackSrc(waveNextPick);
    if (!src || isHlsStreamSrc(src, waveNextPick && waveNextPick.id)) return;
    if (standbyAudio.dataset.src === src) return;
    standbyAudio.pause();
    standbyAudio.dataset.src = src;
    standbyAudio.src = src;
    standbyAudio.load();
    return;
  }
  for (let attempt = 0; attempt < queue.length; attempt++) {
    const index = (qIndex + attempt + 1) % queue.length;
    const nextTrack = queue[index];
    const src = nextTrack && trackSrc(nextTrack);
    if (!src || index === qIndex || isHlsStreamSrc(src, nextTrack && nextTrack.id)) continue;
    if (standbyAudio.dataset.src === src) return;
    standbyAudio.pause();
    standbyAudio.dataset.src = src;
    standbyAudio.src = src;
    standbyAudio.load();
    return;
  }
}

async function beginCrossfade(list, index, duration = 4) {
  const source = list[index] && trackSrc(list[index]);
  if (!list[index] || !source || index < 0) {
    playAt(list, index);
    return;
  }
  const beforeRequestId = playbackRequestId;
  const protocol = await resolveStreamProtocol(list[index]);
  if (beforeRequestId !== playbackRequestId) return;
  if (protocol === "hls") {
    playAt(list, index);
    return;
  }
  if (crossfadeActive) finishCrossfade();
  else cancelCrossfade();
  const transitionId = ++crossfadeId;
  const requestId = ++playbackRequestId;
  const incomingTrack = list[index];
  const incomingSrc = trackSrc(incomingTrack);
  crossfadePrevious = { queue: queue, index: qIndex };
  if (queue[qIndex]) recordWaveCompletion(queue[qIndex]);
  queue = list;
  qIndex = index;
  crossfadePending = true;
  renderPlayer();
  refreshViews();
  try {
    await ensureAudioGraph();
    if (transitionId !== crossfadeId || requestId !== playbackRequestId) return;
    standbyAudio.pause();
    if (standbyAudio.dataset.src !== incomingSrc) {
      standbyAudio.dataset.src = incomingSrc;
      standbyAudio.src = incomingSrc;
      standbyAudio.load();
    } else if (standbyAudio.currentTime > 0) {
      standbyAudio.currentTime = 0;
    }
    standbyAudio.volume = audio.volume;
    standbyAudio.muted = audio.muted;
    standbyDeck.gain.gain.value = 0;
    await standbyAudio.play();
    if (transitionId !== crossfadeId || requestId !== playbackRequestId) {
      standbyAudio.pause();
      return;
    }

    const outgoingDeck = audioDeck;
    audioDeck = standbyDeck;
    standbyDeck = outgoingDeck;
    audio = audioDeck.element;
    standbyAudio = standbyDeck.element;
    crossfadePending = false;
    crossfadeActive = true;
    recordHistory(incomingTrack);

    const now = audioContext.currentTime;
    const end = now + duration;
    audioDeck.gain.gain.cancelScheduledValues(now);
    audioDeck.gain.gain.setValueAtTime(audioDeck.gain.gain.value, now);
    audioDeck.gain.gain.linearRampToValueAtTime(1, end);
    standbyDeck.gain.gain.cancelScheduledValues(now);
    standbyDeck.gain.gain.setValueAtTime(standbyDeck.gain.gain.value, now);
    standbyDeck.gain.gain.linearRampToValueAtTime(0, end);
    crossfadeTimer = setTimeout(finishCrossfade, duration * 1000);
    renderPlayer();
    refreshViews();
    preloadNextTrack();
  } catch (error) {
    if (transitionId !== crossfadeId || requestId !== playbackRequestId) return;
    crossfadePending = false;
    crossfadePrevious = null;
    console.error("Crossfade could not start.", error);
    toast(t("playback_error"));
    playAt(list, index);
  }
}

function maybeCrossfadeAtTrackEnd() {
  if (!$("settings-crossfade").checked || !$("settings-autoplay").checked || repeatMode === "one" ||
      crossfadePending || crossfadeActive || audio.paused || audio.ended ||
      !Number.isFinite(audio.duration) || audio.duration - audio.currentTime > 4) return;
  if (view === "wave" && waveTracks.length) {
    const nextTrack = waveNextPick && waveTracks.some(track => sameTrack(track, waveNextPick)) &&
      !sameTrack(waveNextPick, queue[qIndex]) ? waveNextPick : wavePick(waveTracks, queue[qIndex]);
    if (!nextTrack || !trackSrc(nextTrack)) return;
    const index = waveTracks.findIndex(track => sameTrack(track, nextTrack));
    if (index >= 0 && index !== qIndex) {
      beginCrossfade(waveTracks, index, Math.max(0.1, Math.min(4, audio.duration - audio.currentTime)));
    }
    return;
  }
  const fadeDuration = Math.max(0.1, Math.min(4, audio.duration - audio.currentTime));
  for (let index = qIndex + 1; index < queue.length; index++) {
    const nextTrack = queue[index];
    if (!nextTrack || (!trackSrc(nextTrack) && nextTrack.source !== "spotify")) continue;
    if (trackSrc(nextTrack)) beginCrossfade(queue, index, fadeDuration);
    return;
  }
  if (repeatMode === "all" && queue.length > 1) {
    for (let index = 0; index < qIndex; index++) {
      const nextTrack = queue[index];
      if (nextTrack && trackSrc(nextTrack)) {
        beginCrossfade(queue, index, fadeDuration);
        return;
      }
    }
    return;
  }
  const fadePick = wavePick((favorites.length ? favorites : lib).concat(results), queue[qIndex]);
  if (!fadePick) return;
  const fadeIndex = queue.findIndex(track => track && sameTrack(track, fadePick));
  if (fadeIndex > qIndex && trackSrc(queue[fadeIndex])) beginCrossfade(queue, fadeIndex, fadeDuration);
  else {
    queue = queue.concat(fadePick);
    beginCrossfade(queue, queue.length - 1, fadeDuration);
  }
}

function pausePlayback() {
  cancelCrossfade();
  audio.pause();
}

function seekAudio(time) {
  cancelCrossfade();
  audio.currentTime = time;
}

 $("pl-vol").value = String(audio.volume);
 $("settings-volume").value = String(audio.volume);
 $("settings-volume-value").value = Math.round(audio.volume * 100) + "%";
 $("settings-autoplay").checked = localStorage.getItem("autoplay_next") !== "false";
 $("settings-crossfade").checked = localStorage.getItem("crossfade") !== "false";
 $("settings-reduced-motion").checked = localStorage.getItem("reduced_motion") === "true";
 document.documentElement.classList.toggle("reduced-motion", $("settings-reduced-motion").checked);
 const savedAmbientTransparencyValue = localStorage.getItem("ambient_transparency");
 const savedAmbientTransparency = savedAmbientTransparencyValue === null ? 38 : Number(savedAmbientTransparencyValue);
 const ambientTransparency = Number.isFinite(savedAmbientTransparency)
   ? Math.min(100, Math.max(0, savedAmbientTransparency))
   : 38;
 $("settings-background-transparency").value = String(ambientTransparency);
 $("settings-background-transparency").style.setProperty("--value", Math.round(ambientTransparency) + "%");
 $("settings-background-transparency-value").value = Math.round(ambientTransparency) + "%";
 document.documentElement.style.setProperty("--ambient-artwork-opacity", String(1 - ambientTransparency / 100));
document.querySelector(".main").appendChild($("player"));
 document.querySelector(".main").appendChild($("now-playing-view"));
const sidebar = document.querySelector(".sidebar");
function setupSidebarResize() {
  sidebar.style.width = "68px";
  sidebar.classList.add("collapsed");
}

function loadLibrary() {
  try {
    const stored = localStorage.getItem("library");
    const tracks = stored ? JSON.parse(stored) : [];
    return Array.isArray(tracks) ? tracks : [];
  } catch (error) {
    console.error("Could not read the saved library.", error);
    return [];
  }
}

function loadFavorites() {
  try {
    const stored = localStorage.getItem("favorites");
    const tracks = stored ? JSON.parse(stored) : lib.slice();
    if (!Array.isArray(tracks)) return [];
    if (stored === null && tracks.length)
      localStorage.setItem("favorites", JSON.stringify(tracks));
      vlSyncSchedule();
    return tracks;
  } catch (error) {
    console.error("Could not read the saved favorites.", error);
    return [];
  }
}

function loadPlaylists() {
  try {
    const stored = localStorage.getItem("playlists");
    const playlists = stored ? JSON.parse(stored) : [];
    return Array.isArray(playlists) ? playlists : [];
  } catch (error) {
    console.error("Could not read the saved playlists.", error);
    return [];
  }
}

function loadHistory() {
  try {
    const stored = localStorage.getItem("history");
    const tracks = stored ? JSON.parse(stored) : [];
    return Array.isArray(tracks) ? tracks.slice(0, 100) : [];
  } catch (error) {
    console.error("Could not read playback history.", error);
    return [];
  }
}

function loadWaveFeedback() {
  try {
    const stored = localStorage.getItem("wave_feedback");
    const data = stored ? JSON.parse(stored) : {};
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch (error) {
    console.error("Could not read wave feedback.", error);
    return {};
  }
}

function saveWaveFeedback() {
  try {
    localStorage.setItem("wave_feedback", JSON.stringify(waveFeedback));
  } catch (error) {
    console.error("Could not save wave feedback.", error);
  }
}

function waveFeedbackEntry(track) {
  const key = waveTrackKey(track);
  return waveFeedback[key] || { completed: 0, skipped: 0 };
}

function recordWaveCompletion(track) {
  if (!track) return;
  const key = waveTrackKey(track);
  const entry = waveFeedback[key] || { completed: 0, skipped: 0 };
  entry.completed = (entry.completed || 0) + 1;
  waveFeedback[key] = entry;
  saveWaveFeedback();
}

function recordWaveSkip(track) {
  if (!track) return;
  const key = waveTrackKey(track);
  const entry = waveFeedback[key] || { completed: 0, skipped: 0 };
  entry.skipped = (entry.skipped || 0) + 1;
  waveFeedback[key] = entry;
  saveWaveFeedback();
}

function loadNotInterestedTracks() {
  try {
    const stored = localStorage.getItem("not_interested");
    const tracks = stored ? JSON.parse(stored) : [];
    return Array.isArray(tracks) ? tracks : [];
  } catch (error) {
    console.error("Could not read tracks marked not interested.", error);
    return [];
  }
}

async function getJson(url) {
  const response = await fetch(url);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || response.statusText);
  return data;
}

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function fmt(sec) {
  sec = Math.floor(sec || 0);
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}

function trackCountText(value) {
  const count = Math.max(0, Math.floor(Number(value) || 0));
  if (lang === "en") return count + " " + (count === 1 ? "track" : "tracks");
  const lastTwo = count % 100;
  const last = count % 10;
  const word = lastTwo >= 11 && lastTwo <= 14 ? "треков" :
    last === 1 ? "трек" : last >= 2 && last <= 4 ? "трека" : "треков";
  return count + " " + word;
}

function shortId(id) {
  if (!id) return "";
  const parts = id.split(":");
  const bare = parts[parts.length - 1];
  return (parts.length > 1 ? parts[0] + ":" : "") + bare.slice(0, 6) + "…";
}

const TOAST_ERRORS = ["playback_error", "spotify_full_track_unavailable", "search_error", "artist_error", "import_fail"];
function toast(msg, type = "success", duration = 1800) {
  if (msg === t("playback_error") || msg === t("spotify_full_track_unavailable")) return;
  if (type !== "info" && vlGet("toasts") === "off" && !TOAST_ERRORS.some(key => msg === t(key))) return;
  const el = $("toast");
  el.querySelector(".toast-message").textContent = msg;
  el.classList.toggle("toast-info", type === "info");
  el.classList.remove("toast-leaving");
  el.querySelector(".toast-icon").innerHTML = type === "info"
    ? '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>'
    : '<path d="m5 12 4 4L19 6"/>';
  el.classList.add("show");
  if (!el._toastAnimationHandler) {
    el._toastAnimationHandler = event => {
      if (event.target === el && el.classList.contains("toast-leaving"))
        el.classList.remove("show", "toast-leaving");
    };
    el.addEventListener("animationend", el._toastAnimationHandler);
  }
  clearTimeout(el._timer);
  el._timer = setTimeout(() => {
    if (type === "info") el.classList.add("toast-leaving");
    else el.classList.remove("show");
  }, duration);
}

let confirmResolver = null;
let confirmReturnFocus = null;

function closeAppConfirm(confirmed) {
  const overlay = $("confirm-overlay");
  if (overlay.hidden) return;
  overlay.hidden = true;
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("confirm-dialog-open");
  const resolve = confirmResolver;
  const returnFocus = confirmReturnFocus;
  confirmResolver = null;
  confirmReturnFocus = null;
  if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
  if (resolve) resolve(confirmed);
}

function openAppConfirm(message) {
  const overlay = $("confirm-overlay");
  if (confirmResolver) closeAppConfirm(false);
  confirmReturnFocus = document.activeElement;
  $("confirm-dialog-message").textContent = message;
  overlay.hidden = false;
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("confirm-dialog-open");
  requestAnimationFrame(() => $("confirm-cancel").focus({ preventScroll: true }));
  return new Promise(resolve => { confirmResolver = resolve; });
}

let themeFadeTimer = 0;

const BG_DEFAULTS = { dim: 40, blur: 0, panels: 92 };

function applyBackground() {
  const root = document.documentElement;
  const image = localStorage.getItem("bg_image");
  const read = (key, fallback) => {
    const value = Number(localStorage.getItem("bg_" + key));
    return Number.isFinite(value) && localStorage.getItem("bg_" + key) !== null ? value : fallback;
  };
  const dim = read("dim", BG_DEFAULTS.dim);
  const blur = read("blur", BG_DEFAULTS.blur);
  const panels = read("panels", BG_DEFAULTS.panels);
  const layer = $("user-bg");
  layer.style.backgroundImage = image ? "url(" + image + ")" : "none";
  root.classList.toggle("has-bg", Boolean(image));
  root.style.setProperty("--bg-opacity", String(dim / 100));
  root.style.setProperty("--bg-blur", blur + "px");
  root.style.setProperty("--panel-alpha", String(panels / 100));
  [["bg-dim", dim], ["bg-blur", blur], ["bg-panels", panels]].forEach(pair => {
    const input = $(pair[0]);
    if (!input) return;
    input.value = String(pair[1]);
    const span = Number(input.max) - Number(input.min);
    input.style.setProperty("--value", Math.round((pair[1] - Number(input.min)) / span * 100) + "%");
    $(pair[0] + "-value").textContent = pair[0] === "bg-blur" ? pair[1] + "px" : pair[1] + "%";
  });
  $("bg-preview").style.backgroundImage = image ? "url(" + image + ")" : "none";
  $("bg-preview").classList.toggle("has-image", Boolean(image));
  $("bg-clear").disabled = !image;
}

function loadBackgroundFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, 1920 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    try {
      localStorage.setItem("bg_image", canvas.toDataURL("image/jpeg", 0.82));
    } catch (error) {
      toast(lang === "en" ? "The photo is too large to save" : "Фото слишком большое, выбери поменьше");
      return;
    }
    applyBackground();
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;
}

$("bg-file").addEventListener("change", event => {
  loadBackgroundFile(event.target.files[0]);
  event.target.value = "";
});

$("bg-clear").addEventListener("click", () => {
  localStorage.removeItem("bg_image");
  applyBackground();
});

[["bg-dim", "dim"], ["bg-blur", "blur"], ["bg-panels", "panels"]].forEach(pair => {
  $(pair[0]).addEventListener("input", event => {
    localStorage.setItem("bg_" + pair[1], event.target.value);
    applyBackground();
  });
});

setInterval(() => { if (typeof renderHomeHero === "function") renderHomeHero(); }, 60000);

const PREF_DEFAULTS = { dock: "left", density: "comfort", corners: "normal", text: "m", search: "show" };
let dockMoveTimer = null;

function readPref(name) {
  const value = localStorage.getItem("pref_" + name);
  const allowed = Array.from(document.querySelectorAll('[data-pref="' + name + '"]')).map(button => button.dataset.value);
  return allowed.includes(value) ? value : PREF_DEFAULTS[name];
}

function moveWithDock(change) {
  const targets = [".sidebar", "#player", ".topbar", ".content"]
    .map(selector => document.querySelector(selector))
    .filter(Boolean);
  const before = targets.map(element => element.getBoundingClientRect());
  change();
  const still = document.documentElement.classList.contains("reduced-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  targets.forEach((element, index) => {
    const from = before[index];
    if (!from.width || !from.height) return;
    const to = element.getBoundingClientRect();
    const dx = from.left - to.left;
    const dy = from.top - to.top;
    if (!dx && !dy) return;
    const fade = element.classList.contains("sidebar") || element.classList.contains("content") ? 0.5 : 1;
    element.animate(
      still ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: "translate(" + dx + "px," + dy + "px)", opacity: fade }, { transform: "none", opacity: 1 }],
      { duration: 320, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
    );
  });
}

function applyPref(name, value, animate) {
  const root = document.documentElement;
  const set = () => { root.dataset[name] = value; };
  if (name === "dock" && animate) moveWithDock(set); else set();
  document.querySelectorAll('[data-pref="' + name + '"]').forEach(button => {
    button.classList.toggle("selected", button.dataset.value === value);
  });
}

function initPrefs() {
  applyBackground();
  Object.keys(PREF_DEFAULTS).forEach(name => applyPref(name, readPref(name), false));
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-pref]");
  if (!button) return;
  localStorage.setItem("pref_" + button.dataset.pref, button.dataset.value);
  applyPref(button.dataset.pref, button.dataset.value, true);
});

function applyTheme() {
  const root = document.documentElement;
  if (root.dataset.themeReady) {
    root.classList.add("theme-fade");
    clearTimeout(themeFadeTimer);
    themeFadeTimer = setTimeout(() => root.classList.remove("theme-fade"), 300);
  }
  root.dataset.themeReady = "1";
  const saved = localStorage.getItem("theme");
  const dark = saved === "dark" || (saved !== "light" && saved !== "system") ||
    (saved === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.querySelectorAll("[data-theme-choice]").forEach(button => {
    button.classList.toggle("selected", button.dataset.themeChoice === (saved || "dark"));
  });
  const savedAccent = localStorage.getItem("accent") || "default";
  const accent = savedAccent === "custom" || Object.prototype.hasOwnProperty.call(themeAccentColors, savedAccent) ? savedAccent : "default";
  applyAccentNow();
  document.querySelectorAll("[data-theme-accent-choice]").forEach(button => {
    const selected = button.dataset.themeAccentChoice === accent;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $("search-input").placeholder = t("search_ph");
  $("import-text").placeholder = t("import_ph");
  $("import-title").textContent = t("import_title");
  applyWelcomeI18n();
  document.querySelectorAll("[data-settings-i18n]").forEach(el => { el.textContent = st(el.dataset.settingsI18n); });
  document.querySelectorAll("[data-settings-placeholder]").forEach(el => {
    el.placeholder = st(el.dataset.settingsPlaceholder);
    el.setAttribute("aria-label", st(el.dataset.settingsPlaceholder));
  });
  document.querySelector(".settings-nav").setAttribute("aria-label", st("settings_sections_label"));
  if (window.__settingsReady) buildSettingsExtras();
  document.querySelectorAll("[data-settings-accent-group]").forEach(el => {
    el.setAttribute("aria-label", st(el.dataset.settingsAccentGroup));
  });
  document.querySelectorAll("[data-settings-accent-label]").forEach(el => {
    const label = st(el.dataset.settingsAccentLabel);
    el.setAttribute("aria-label", label);
    el.title = label;
  });
  document.querySelectorAll("[data-home-i18n]").forEach(el => { el.textContent = ht(el.dataset.homeI18n); });
  $("window-fullscreen").querySelector("span").textContent =
    ht(document.body.classList.contains("fullscreen-on") ? "win_fullscreen_exit" : "win_fullscreen");
  $("settings-close").title = st("settings_close");
  $("settings-close").setAttribute("aria-label", st("settings_close"));
  document.querySelector('[data-view="search"]').setAttribute("aria-label", t("nav_search"));
  document.querySelector('[data-view="library"]').setAttribute("aria-label", t("nav_library"));
  document.querySelector('[data-view="favorites"]').setAttribute("aria-label", ht("favorites_title"));
  document.querySelector('[data-view="queue"]').setAttribute("aria-label", ht("queue_title"));
  document.querySelector('[data-view="history"]').setAttribute("aria-label", ht("history_title"));
  document.querySelector('[data-view="settings"]').setAttribute("aria-label", st("settings_title"));
  $("brand-wave").setAttribute("aria-label", ht("for_you"));
  if ($("view-wave")) $("view-wave").setAttribute("aria-label", ht("for_you"));
  $wave("wave-prev").title = ht("wave_prev");
  $wave("wave-prev").setAttribute("aria-label", ht("wave_prev"));
  $wave("wave-next").title = ht("wave_next");
  $wave("wave-next").setAttribute("aria-label", ht("wave_next"));
  $wave("wave-play").setAttribute("aria-label", ht("wave_play"));
  applyPlaybackModeLabels();
  if (view === "wave" && qIndex >= 0 && queue[qIndex]) renderWave(queue[qIndex]);
  document.querySelectorAll("[data-language-choice]").forEach(button => {
    button.classList.toggle("selected", button.dataset.languageChoice === (lang || "ru"));
  });
  const languageRow = document.querySelector(".language-choice-row");
  if (languageRow) languageRow.dataset.lang = lang || "ru";
  $("detail-back").title = t("back");
  $("detail-back").setAttribute("aria-label", t("back"));
  $("artist-back").title = t("back");
  $("artist-back").setAttribute("aria-label", t("back"));
  $("pl-bar").setAttribute("aria-label", t("seek"));
  updateSleepTimerStatus();
  updateSection();
  renderAccount();
  updateSettingsSearch();
  applyTheme();
  initPrefs();
}

function updateSection() {
  if (view === "library") {
    $("section-title").textContent = t("section_library");
    const badge = $("section-count");
    const total = lib.length + savedPlaylists.length;
    badge.style.display = total ? "" : "none";
    badge.textContent = total;
    return;
  }
  if (view === "favorites") {
    $("favorites-title").textContent = ht("favorites_title");
    return;
  }
  if (view === "queue") {
    const badge = $("queue-count");
    const count = Math.max(0, queue.length - (qIndex >= 0 ? qIndex + 1 : 0));
    badge.hidden = !count;
    badge.textContent = String(count);
    return;
  }
  if (view === "history") {
    const badge = $("history-count");
    badge.hidden = !historyTracks.length;
    badge.textContent = String(historyTracks.length);
    return;
  }
  $("playlists-count").textContent = playlists.length;
  $("playlists-count").style.display = playlists.length ? "" : "none";
  $("results-count").textContent = results.length;
  $("results-count").style.display = results.length ? "" : "none";
}

function updateSettingsStats() {
  $("settings-track-count").textContent = String(lib.length);
  $("settings-playlist-count").textContent = String(savedPlaylists.length);
  $("about-track-count").textContent = String(lib.length);
  $("about-playlist-count").textContent = String(savedPlaylists.length);
  let bytes = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key !== null) bytes += (key.length + localStorage.getItem(key).length) * 2;
  }
  $("settings-storage-size").textContent = bytes < 1024
    ? bytes + " B"
    : (bytes / 1024).toFixed(1) + " KB";
}

function updateSleepTimerStatus() {
  const status = $("settings-sleep-status");
  if (sleepTimerFinished) {
    status.textContent = st("settings_sleep_stopped");
    return;
  }
  if (!sleepTimerEndsAt) {
    status.textContent = "";
    return;
  }
  const minutes = Math.max(1, Math.ceil((sleepTimerEndsAt - Date.now()) / 60000));
  status.textContent = st("settings_sleep_status").replace("{minutes}", String(minutes));
}

function setSleepTimer(minutes) {
  clearTimeout(sleepTimerTimeout);
  clearInterval(sleepTimerInterval);
  sleepTimerTimeout = null;
  sleepTimerInterval = null;
  sleepTimerEndsAt = 0;
  sleepTimerFinished = false;
  if (minutes > 0) {
    sleepTimerEndsAt = Date.now() + minutes * 60000;
    sleepTimerTimeout = setTimeout(() => {
      sleepTimerTimeout = null;
      clearInterval(sleepTimerInterval);
      sleepTimerInterval = null;
      sleepTimerEndsAt = 0;
      sleepTimerFinished = true;
      $("settings-sleep-timer").value = "0";
      pausePlayback();
      updateSleepTimerStatus();
    }, minutes * 60000);
    sleepTimerInterval = setInterval(updateSleepTimerStatus, 15000);
  }
  updateSleepTimerStatus();
}

function exportLibrary() {
  try {
    const data = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), tracks: lib, playlists: savedPlaylists }, null, 2);
    if (!window.chrome || !window.chrome.webview) throw new Error("Native file dialog is unavailable.");
    window.chrome.webview.postMessage("villife-export:" + data);
  } catch (error) {
    console.error("Could not export the saved library.", error);
    toast(st("settings_export_error"));
  }
}

function showView(next) {
  if (next === "settings") {
    openSettings();
    return;
  }
  if (next === "wave" && !$("now-playing-view").hidden) setNowPlayingOpen(false);
  closeSettings(false);
  const previousView = view;
  view = next;
  document.querySelector(".main").classList.toggle("wave-open", next === "wave");
  $("playlist-detail").style.display = "none";
  $("artist-detail").style.display = "none";
  artistReturnPlaylist = false;
  document.querySelectorAll(".nav-item[data-view]").forEach(el => {
    el.classList.toggle("active", el.dataset.view === (next === "wave" ? "search" : next));
  });
  document.querySelector(".main").classList.toggle("profile-open", next === "profile");
  $("view-search").style.display = next === "search" ? "" : "none";
  if ($("view-wave")) $("view-wave").hidden = next !== "wave";
  $("view-library").style.display = next === "library" ? "" : "none";
  $("view-favorites").style.display = next === "favorites" ? "" : "none";
  $("view-profile").style.display = next === "profile" ? "" : "none";
  $("view-queue").style.display = next === "queue" ? "" : "none";
  $("view-history").style.display = next === "history" ? "" : "none";
  if (next === "library") {
    renderLibrary();
    refreshSpotifyLibraryTracks();
  }
  if (next === "search") {
    renderForYouHome();
    renderRecentHome();
  }
  if (next === "favorites") renderFavorites();
  if (next === "profile") renderUserProfile();
  if (next === "queue") renderQueue();
  if (next === "history") renderHistory();
  updateSection();
  if (previousView !== next) {
    const entering = $(next === "wave" ? "view-wave" : "view-" + next);
    if (entering) {
      entering.classList.remove("view-enter");
      void entering.offsetWidth;
      entering.classList.add("view-enter");
    }
  }
}

function openWave(seed) {
  const seedTrack = seed && typeof seed === "object" && "title" in seed ? seed : null;
  if (!seedTrack && view === "wave" && qIndex >= 0 && queue[qIndex]) return;
  if (vlGet("taste_source") === "taste") {
    const requestId = ++playbackRequestId;
    getJson("/api/taste/recommendations").then(data => {
      if (requestId !== playbackRequestId) return;
      const list = (Array.isArray(data) ? data : []).filter(item => item && trackSrc(item) && !isNotInterested(item));
      const pick = list.find(item => !seedTrack || !sameTrack(item, seedTrack)) || list[0];
      if (!pick) return;
      const index = queue.findIndex(item => sameTrack(item, pick));
      if (index >= 0) playAt(queue, index);
      else {
        const next = queue.concat(pick);
        playAt(next, next.length - 1);
      }
    }).catch(error => {
      console.error("Wave recommendations failed.", error);
    });
    return;
  }
  waveNextPick = null;
  const lastPlaybackSource = playbackSource;
  const currentTrack = seedTrack || (qIndex >= 0 ? queue[qIndex] : null);
  const preserveCurrentTrack = !seedTrack && !!(currentTrack && !audio.paused && !audio.ended);
  playbackSource = "wave";
  const savedTracks = (favorites.length ? favorites : lib)
    .filter(track => track && (track.source === "spotify" || trackSrc(track)));
  const fallbackTracks = queue.filter(track => track && (track.source === "spotify" || trackSrc(track)));
  const searchTracks = results.filter(track => track && (track.source === "spotify" || trackSrc(track)));
  const availableTracks = savedTracks.length
    ? savedTracks
    : (lastPlaybackSource !== "search" && fallbackTracks.length)
      ? fallbackTracks
      : searchTracks.length
        ? searchTracks
        : fallbackTracks;
  waveTracks = (availableTracks || []).filter(track => !isNotInterested(track));
  if (!waveTracks.length) {
    waveTracks = savedTracks.filter(track => !isNotInterested(track));
  }
  if (!waveTracks.length) {
    waveTracks = fallbackTracks.filter(track => !isNotInterested(track));
  }
  if (!waveTracks.length) {
    waveTracks = searchTracks.filter(track => !isNotInterested(track));
  }
  if ((seedTrack || preserveCurrentTrack) && !waveTracks.some(track => sameTrack(track, currentTrack)))
    waveTracks.unshift(currentTrack);
  if (!waveTracks.length) {
    renderWave(null);
    return;
  }

  for (let index = waveTracks.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [waveTracks[index], waveTracks[swapIndex]] = [waveTracks[swapIndex], waveTracks[index]];
  }
  if (currentTrack) {
    waveTracks.sort((a, b) => waveCompatibility(currentTrack, b) - waveCompatibility(currentTrack, a));
  }
  let index = waveTracks.findIndex(track => currentTrack && sameTrack(track, currentTrack));
  if (index < 0) index = 0;
  else if (index > 0) waveTracks.unshift(waveTracks.splice(index, 1)[0]);
  const keepCurrentTrack = !!(preserveCurrentTrack &&
    waveTracks.length && sameTrack(waveTracks[0], currentTrack));
  queue = waveTracks;
  fetchSeedTracks(currentTrack || waveTracks[0]).then(tracks => {
    tracks.forEach(track => {
      if (!waveTracks.some(item => sameTrack(item, track))) waveTracks.push(track);
    });
  });
  if (keepCurrentTrack) {
    playbackRequestId++;
    cancelCrossfade();
    qIndex = 0;
    renderPlayer();
    refreshViews();
    preloadNextTrack();
  } else playAt(waveTracks, 0, "wave");
  toast(ht("wave_playing"), "info", 2600);
}

function renderWave(track) {
  if (!$wave("wave-stage")) return;
  const hasTrack = !!track;
  $wave("wave-stage").hidden = !hasTrack;
  $wave("wave-empty").hidden = hasTrack;
  if (!hasTrack) {
    const hasEligibleTrack = lib.some(track => track && !isNotInterested(track));
    $wave("wave-empty-title").textContent = ht(hasEligibleTrack ? "wave_empty_title" : "wave_empty_filtered_title");
    $wave("wave-empty-description").textContent = ht(hasEligibleTrack ? "wave_empty_description" : "wave_empty_filtered_description");
    return;
  }

  $wave("wave-heading").textContent = track.artist || ht("for_you");
  $wave("wave-title").textContent = track.title || "";
  $wave("wave-track-artist").textContent = track.artist || "";
  $wave("wave-track-art").innerHTML = artHtml(track);
  const backdrop = $wave("wave-backdrop-image");
  backdrop.hidden = !track.artwork;
  if (track.artwork) backdrop.src = track.artwork;
  const playing = !audio.paused && isPlaying(track);
  $wave("wave-play").classList.toggle("is-playing", playing);
  $wave("wave-play").setAttribute("aria-label", playing ? ht("wave_pause") : ht("wave_play"));
}

function openSettings() {
  const overlay = $("view-settings");
  clearTimeout(settingsCloseTimer);
  settingsCloseTimer = null;
  if (!overlay.hidden) {
    overlay.classList.remove("is-closing");
    overlay.setAttribute("aria-hidden", "false");
    return;
  }
  settingsReturnFocus = document.activeElement;
  renderSettingsProfile();
  overlay.hidden = false;
  overlay.classList.remove("is-closing");
  overlay.setAttribute("aria-hidden", "false");
  document.querySelectorAll(".nav-item[data-view]").forEach(item => {
    item.classList.toggle("active", item.dataset.view === "settings");
  });
  updateSettingsStats();
  $("settings-close").focus();
}

function closeSettings(restoreFocus) {
  const overlay = $("view-settings");
  if (overlay.hidden || overlay.classList.contains("is-closing")) return;
  overlay.classList.add("is-closing");
  overlay.setAttribute("aria-hidden", "true");
  document.querySelectorAll(".nav-item[data-view]").forEach(item => {
    item.classList.toggle("active", item.dataset.view === view);
  });
  settingsCloseTimer = setTimeout(() => {
    overlay.hidden = true;
    overlay.classList.remove("is-closing");
    settingsCloseTimer = null;
    if (restoreFocus && settingsReturnFocus && typeof settingsReturnFocus.focus === "function")
      settingsReturnFocus.focus();
    settingsReturnFocus = null;
  }, 200);
}

function artHtml(track) {
  if (track.source === "spotify" && Array.isArray(track.tracks)) {
    const artwork = track.tracks
      .map(item => item && item.artwork)
      .filter(src => src && src !== track.artwork)
      .filter((src, index, sources) => sources.indexOf(src) === index)
      .slice(0, 4);
    if (artwork.length > 1)
      return '<div class="playlist-art-grid">' + artwork.map(src => '<img src="' + esc(src) + '" alt="" loading="lazy" draggable="false">').join("") + "</div>";
  }
  if (track.artwork) return '<img src="' + esc(track.artwork) + '" alt="" loading="lazy" draggable="false">';
  return '<div class="ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div>';
}

let artworkPointerDown = false;
document.addEventListener("pointerdown", event => {
  artworkPointerDown = event.target instanceof Element && !!event.target.closest(
    ".row-art, .tile-art, .detail-art, .wave-track-art, .player-art, .mini-player-art, .now-playing-art, .for-you-card-art, .discover-recent-art, .favorites-liked-art, .favorites-cover-mosaic, .favorite-artist-art, #search-art"
  );
}, true);
document.addEventListener("pointerup", () => { artworkPointerDown = false; }, true);
document.addEventListener("pointercancel", () => { artworkPointerDown = false; }, true);
document.addEventListener("dragstart", event => {
  if (artworkPointerDown || event.target instanceof HTMLImageElement) event.preventDefault();
}, true);

function favoriteArtworkHtml(tracks) {
  const heart = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-8.5-5.4-8.5-11A4.7 4.7 0 0 1 12 7.2 4.7 4.7 0 0 1 20.5 10c0 5.6-8.5 11-8.5 11Z"/></svg>';
  return '<span class="favorites-cover-fallback">' + heart + "</span>";
}

function artistHtml(entity) {
  if (!entity || !entity.artist) return "";
  const names = Array.isArray(entity.artistNames) && entity.artistNames.length
    ? entity.artistNames.map(name => String(name || "").trim()).filter(Boolean)
    : String(entity.artist).split(",").map(name => name.trim()).filter(Boolean);
  if (!names.length) return "";
  if (names.length === 1 && entity.artistId && entity.source !== "spotify")
    return '<span class="artist-link" role="button" tabindex="0" data-artist="' + esc(entity.artistId) + '">' + esc(names[0]) + "</span>";
  return names.map(name =>
    '<span class="artist-link" role="button" tabindex="0" data-artist-name="' + esc(name) + '">' + esc(name) + "</span>"
  ).join(", ");
}

function artistLinkFrom(target) {
  if (!target || !target.closest) return null;
  return target.closest("[data-artist], [data-artist-name]");
}

function openArtistFromLink(link) {
  if (link.dataset.artist) openArtist("/api/artist?id=" + encodeURIComponent(link.dataset.artist));
  else openArtist("/api/artist?name=" + encodeURIComponent(link.dataset.artistName));
}

function sameTrack(first, second) {
  if (!first || !second) return false;
  if (first.id && second.id) return first.id === second.id;
  return first.source === second.source &&
    String(first.title || "").toLocaleLowerCase() === String(second.title || "").toLocaleLowerCase() &&
    String(first.artist || "").toLocaleLowerCase() === String(second.artist || "").toLocaleLowerCase();
}

function isFavorite(track) {
  return favorites.some(saved => sameTrack(saved, track));
}

function isNotInterested(track) {
  return notInterestedTracks.some(saved => sameTrack(saved, track));
}

const WAVE_GENRES = [
  { key: "ambient", words: ["ambient", "эмбиент", "амбиент", "эймбиент", "lofi", "lo-fi", "lo fi", "chillhop", "downtempo", "drone", "атмосфер"] },
  { key: "electronic", words: ["techno", "house", "trance", "synthwave", "retrowave", "electronic", "электрон", "техно", "хаус", "транс", "edm", "rave", "рейв", "drum and bass", "drum&bass", "драм-н-бейс", "dnb", "днб"] },
  { key: "hiphop", words: ["hip-hop", "hip hop", "хип-хоп", "хип хоп", "rap", "рэп", "phonk", "фонк", "trap", "трэп"] },
  { key: "rock", words: ["rock", "рок", "metal", "метал", "punk", "панк", "grunge", "alternative", "альтернатив"] },
  { key: "pop", words: ["pop", "поп", "k-pop", "kpop", "ки-поп"] },
  { key: "jazz", words: ["jazz", "джаз", "blues", "блюз"] },
  { key: "classical", words: ["classical", "классическ", "orchestr", "оркестр", "symphony", "симфон", "piano", "фортепиан", "soundtrack", "саундтрек"] }
];

function trackGenre(track) {
  const text = " " + String(track.title || "").toLocaleLowerCase() + " " + String(track.artist || "").toLocaleLowerCase() + " ";
  for (const genre of WAVE_GENRES) {
    if (genre.words.some(word => text.includes(" " + word + " "))) return genre.key;
  }
  return "";
}

function waveTrackKey(track) {
  return track.id || String(track.title || "") + "|" + String(track.artist || "");
}

function waveCompatibility(current, candidate) {
  let score = Math.random() * 25;
  const feedback = waveFeedbackEntry(candidate);
  score += Math.min(60, (feedback.completed || 0) * 25);
  score -= Math.min(90, (feedback.skipped || 0) * 45);
  if (isFavorite(candidate)) score += 50;
  const recentArtists = historyTracks.slice(0, 5).map(track =>
    String(track.artist || "").toLocaleLowerCase()).filter(Boolean);
  const candidateArtist = String(candidate.artist || "").toLocaleLowerCase();
  if (candidateArtist && recentArtists.filter(name => name === candidateArtist).length >= 2) score -= 70;
  const hour = new Date().getHours();
  const candidateGenre = trackGenre(candidate);
  if (candidateGenre === "ambient" || candidateGenre === "classical") {
    if (hour >= 23 || hour < 7) score += 30;
    if (hour >= 11 && hour < 17) score -= 15;
  }
  if (candidateGenre === "electronic" || candidateGenre === "hiphop") {
    if (hour >= 20 || hour < 2) score += 20;
    if (hour >= 8 && hour < 12) score -= 10;
  }
  if (!current) return score;
  const currentGenre = trackGenre(current);
  if (currentGenre) {
    if (candidateGenre === currentGenre) score += 100;
    else if (!candidateGenre) score += 15;
  }
  if (current.artist && candidate.artist &&
    current.artist.toLocaleLowerCase() === candidate.artist.toLocaleLowerCase()) score += 45;
  return score;
}

function wavePick(list, current) {
  const candidates = list.filter(track => track &&
    (trackSrc(track) || track.source === "spotify") &&
    !sameTrack(track, current) && !isNotInterested(track));
  if (!candidates.length) return null;
  const recent = new Set(historyTracks.slice(0, 4).map(waveTrackKey));
  const fresh = candidates.filter(track => !recent.has(waveTrackKey(track)));
  const pool = fresh.length ? fresh : candidates;
  const scored = pool.map(track => ({ track: track, score: waveCompatibility(current, track) }));
  scored.sort((a, b) => b.score - a.score);
  if (scored.length > 6 && Math.random() < 0.2) {
    const explore = scored.slice(6, Math.min(18, scored.length));
    return explore[Math.floor(Math.random() * explore.length)].track;
  }
  const top = scored.slice(0, Math.min(6, scored.length));
  return top[Math.floor(Math.random() * top.length)].track;
}

let waveSeedPromise = null;

function fetchSeedTracks(current) {
  if (waveSeedPromise) return waveSeedPromise;
  if (vlGet("taste_source") === "taste") {
    waveSeedPromise = getJson("/api/taste/recommendations")
      .then(data => (Array.isArray(data) ? data : []).filter(track => track && trackSrc(track) && !isNotInterested(track)))
      .catch(error => {
        console.error("Wave recommendations failed.", error);
        return [];
      })
      .finally(() => { waveSeedPromise = null; });
    return waveSeedPromise;
  }
  if (!current) return Promise.resolve([]);
  const query = String(current.artist || current.title || "").trim();
  if (!query) return Promise.resolve([]);
  waveSeedPromise = getJson("/api/search?q=" + encodeURIComponent(query))
    .then(data => {
      const tracks = Array.isArray(data) ? uniqueSearchTracks(data) : [];
      return tracks.filter(track => track && (trackSrc(track) || track.source === "spotify") &&
        !isNotInterested(track));
    })
    .catch(error => {
      console.error("Wave seeding failed.", error);
      return [];
    })
    .finally(() => { waveSeedPromise = null; });
  return waveSeedPromise;
}

function favoriteIconSvg() {
  const path = "M16 27 5.4 16.9C-1 10.7 8.6 1.8 15.1 8.4L16 9.3l.9-.9c6.5-6.6 16.1 2.3 9.7 8.5Z";
  return '<svg class="favorite-heart" viewBox="0 0 32 32" aria-hidden="true">' +
    '<path class="heart-fill" d="' + path + '"/>' +
    '<path class="heart-outline" d="' + path + '"/>' +
  '</svg>';
}

function triggerFavoriteWarp(button) {
  const heart = button.querySelector(".favorite-heart");
  if (!heart || document.documentElement.classList.contains("reduced-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  clearTimeout(heart._warpTimer);
  button.classList.add("is-warping");
  heart.classList.remove("is-animating");
  void heart.getBoundingClientRect();
  heart.classList.add("is-animating");
  heart._warpTimer = setTimeout(() => {
    button.classList.remove("is-warping");
    heart.classList.remove("is-animating");
    delete heart._warpTimer;
  }, 850);
}

function notInterestedIconSvg() {
  return '<svg class="not-interested-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/><path d="m4 4 16 16"/></svg>';
}

function toggleNotInterested(track) {
  if (!track) return;
  const index = notInterestedTracks.findIndex(saved => sameTrack(saved, track));
  if (index >= 0) {
    notInterestedTracks.splice(index, 1);
    toast(ht("track_interested_restored"));
  } else {
    notInterestedTracks.unshift(track);
    toast(ht("track_not_interested_saved"));
  }
  localStorage.setItem("not_interested", JSON.stringify(notInterestedTracks));
  renderForYouHome();
  if (results.length) renderResults();
  if (view === "wave") {
    const currentTrack = qIndex >= 0 ? queue[qIndex] : null;
    if (currentTrack && sameTrack(currentTrack, track) && isNotInterested(track)) {
      const currentIndex = waveTracks.findIndex(item => sameTrack(item, track));
      waveTracks = waveTracks.filter(item => !sameTrack(item, track));
      if (waveTracks.length) {
        queue = waveTracks;
        playAt(waveTracks, Math.max(0, currentIndex) % waveTracks.length, "wave");
      } else {
        pausePlayback();
        renderWave(null);
      }
    } else {
      renderWave(currentTrack);
    }
  }
}

function toggleFavorite(track) {
  if (!track) return;
  const index = favorites.findIndex(saved => sameTrack(saved, track));
  if (index >= 0) {
    favorites.splice(index, 1);
    toast(ht("favorite_removed"), "info", 2600);
  } else {
    favorites.unshift(track);
    toast(ht("favorite_added"), "info", 2600);
  }
  saveFavorites();
  renderForYouHome();
  if (results.length) {
    renderResults();
    const index = results.findIndex(result => sameTrack(result, track));
    const button = index >= 0 && $("results").querySelector('[data-favorite="' + index + '"]');
    if (button) triggerFavoriteWarp(button);
  }
  if (view === "library") renderLibrary();
  if (view === "favorites") renderFavorites();
  if (view === "wave") renderWave(queue[qIndex] || null);
  if (activePlaylist && $("playlist-detail").style.display !== "none")
    renderPlaylistDetail(activePlaylist, activePlaylistTracks);
}

function setSearchArtwork(track) {
  const image = $("search-art");
  const icon = document.querySelector(".search-icon");
  if (!track || !track.artwork) {
    image.hidden = true;
    image.removeAttribute("src");
    icon.hidden = false;
    return;
  }
  image.onerror = () => {
    if (image.getAttribute("src") !== track.artwork) return;
    image.hidden = true;
    icon.hidden = false;
  };
  image.src = track.artwork;
  image.hidden = false;
  icon.hidden = true;
}

function homeHeading() {
  const hour = new Date().getHours();
  const part = hour >= 5 && hour < 12 ? 0 : hour >= 12 && hour < 18 ? 1 : hour >= 18 && hour < 23 ? 2 : 3;
  const ru = ["Доброе утро,", "Добрый день,", "Добрый вечер,", "Доброй ночи,"];
  const en = ["Good morning,", "Good afternoon,", "Good evening,", "Good night,"];
  const account = loadAccount();
  const name = account ? String(account.name || account.username || "").trim() : "";
  const greeting = (lang === "en" ? en : ru)[part];
  if (name) return [greeting + "<br>", name];
  return [greeting + "<br>" + (lang === "en" ? "this is for" : "это для"), lang === "en" ? "you" : "вас"];
}

function homeMosaic(tracks) {
  const arts = tracks.filter(item => item && item.artwork).slice(0, 4);
  if (arts.length < 2) return arts.length ? '<img src="' + esc(arts[0].artwork) + '" alt="" draggable="false">' : '<span class="home-card-empty"></span>';
  return '<span class="home-card-mosaic">' + arts.map(item => '<img src="' + esc(item.artwork) + '" alt="" draggable="false">').join("") + "</span>";
}

function renderHomeHero() {
  const hero = $("home-hero");
  const visible = !lastQuery.trim() && (lib.length || favorites.length || historyTracks.length);
  hero.hidden = !visible;
  if (!visible) return;
  const heading = homeHeading();
  $("home-hero-title").innerHTML = heading[0] + (heading[0].endsWith("<br>") ? "" : " ") + "<span>" + esc(heading[1]) + "</span>";
  $("home-hero-sub").textContent = lang === "en" ? "My taste" : "Мой вкус";
  $("home-hero-play-label").textContent = lang === "en" ? "Play" : "Слушать";
  const cards = [
    { id: "wave", title: ht("for_you"), tracks: (favorites.length ? favorites : lib), line: "" },
    { id: "favorites", title: ht("favorites_title"), tracks: favorites, line: trackCountText(favorites.length) },
    { id: "history", title: ht("history_title"), tracks: historyTracks, line: trackCountText(historyTracks.length) },
    { id: "library", title: t("nav_library"), tracks: lib, line: trackCountText(lib.length) }
  ].filter(card => card.tracks.length);
  $("home-cards").innerHTML = cards.map(card => {
    const names = [];
    card.tracks.forEach(item => { if (item && item.artist && !names.includes(item.artist) && names.length < 4) names.push(item.artist); });
    return '<button type="button" class="home-card" data-home-card="' + card.id + '">' +
      '<span class="home-card-art">' + homeMosaic(card.tracks) + "</span>" +
      "<strong>" + esc(card.title) + "</strong>" +
      "<small>" + esc(card.id === "wave" ? names.join(", ") : card.line) + "</small></button>";
  }).join("");
}

function renderForYouHome() {
  renderHomeHero();
  const section = $("for-you-home");
  const availableTracks = (favorites.length ? favorites : lib)
    .filter(item => item && !isNotInterested(item));
  const track = availableTracks.find(item => item.artwork) || availableTracks[0];
  const visible = !lastQuery.trim() && !!track;
  section.hidden = !visible;
  if (!visible) return;
  $("for-you-card-art").innerHTML = artHtml(track);
  $("for-you-card").setAttribute("aria-label", ht("for_you") + ": " + (track.title || ""));
}

function renderRecentHome() {
  const visible = !lastQuery.trim();
  const recent = historyTracks.slice(0, 20);
  $("discover-recent").hidden = !visible || !recent.length;
  $("discover-recent-list").innerHTML = recent.map((track, index) =>
    '<button type="button" class="discover-recent-track" data-discover-history="' + index + '">' +
      '<span class="discover-recent-art">' + artHtml(track) + '</span>' +
      '<span class="discover-recent-copy"><strong>' + esc(track.title || "") + '</strong><small>' + esc(track.artist || "") + '</small></span>' +
      '<span class="discover-recent-time">' + fmt(track.duration) + '</span>' +
    '</button>'
  ).join("");
}

function isPlaying(track) {
  return qIndex >= 0 && queue[qIndex] && sameTrack(queue[qIndex], track);
}

function renderResults() {
  const box = $("results");
  const empty = $("results-empty");
  const sk = $("results-skeleton");
  const playlistBox = $("playlists");
  const playlistSection = $("playlists-section");
  const tracksSection = $("tracks-section");
  renderForYouHome();
  renderRecentHome();
  setSearchArtwork(results[0] || null);
  sk.style.display = "none";
  playlistSection.style.display = playlists.length ? "" : "none";
  playlistBox.innerHTML = playlists.map((playlist, i) => {
    const kind = playlist.type === "album" ? t("album") : t("playlist");
    const detail = playlist.year || (playlist.trackCount + " " + t("track_count"));
    const saved = isPlaylistSaved(playlist);
    return '<div class="playlist-tile-wrap" style="animation-delay:' + Math.min(i * 0.03, 0.45) + 's">' +
      '<button type="button" class="tile card playlist-tile" data-playlist="' + i + '">' +
        '<div class="tile-art">' + artHtml(playlist) + "</div>" +
        '<div class="tile-title" title="' + esc(playlist.title) + '">' + esc(playlist.title) + "</div>" +
        '<div class="tile-sub">' + artistHtml(playlist) + (detail ? " · " + esc(detail) : "") + "</div>" +
        '<div class="playlist-kind">' + esc(kind) + "</div>" +
      '</button><button type="button" class="playlist-save-button' + (saved ? " is-saved" : "") +
        '" data-save-playlist="' + i + '" aria-label="' + esc(ht(saved ? "playlist_unsave" : "playlist_save")) +
        '" title="' + esc(ht(saved ? "playlist_unsave" : "playlist_save")) + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"/></svg>' +
      "</button></div>";
  }).join("");
  updatePlaylistEdges();
  tracksSection.style.display = results.length ? "" : "none";
  if (results.length) {
    box.style.display = "";
    box.innerHTML = results.map((tr, i) => {
      const playing = isPlaying(tr);
      return '<div class="row search-row' + (playing ? " playing" : "") + '" data-i="' + i + '" style="animation-delay:' + Math.min(i * 0.02, 0.4) + 's">' +
        '<span class="row-number">' + (i + 1) + "</span>" +
        '<div class="row-art">' + artHtml(tr) + "</div>" +
        '<div class="row-info">' +
          '<div class="row-title" title="' + esc(tr.title) + '">' + esc(tr.title) + "</div>" +
          '<div class="row-sub"><span class="t">' + artistHtml(tr) + "</span></div>" +
        "</div>" +
        '<div class="row-actions"><span class="row-dur">' + fmt(tr.duration) + "</span>" +
          '<button class="btn btn-ghost btn-icon btn-sm favorite-button favorite-control' + (isFavorite(tr) ? " is-liked" : "") + '" data-favorite="' + i + '" aria-label="' + esc(ht(isFavorite(tr) ? "search_favorite_remove" : "search_favorite_add")) + '" title="' + esc(ht(isFavorite(tr) ? "search_favorite_remove" : "search_favorite_add")) + '">' + favoriteIconSvg() + "</button>" +
          '<button class="btn btn-ghost btn-icon btn-sm not-interested-control' + (isNotInterested(tr) ? " is-not-interested" : "") + '" data-not-interested="' + i + '" aria-label="' + esc(ht(isNotInterested(tr) ? "track_interested_again" : "track_not_interested")) + '" title="' + esc(ht(isNotInterested(tr) ? "track_interested_again" : "track_not_interested")) + '">' + notInterestedIconSvg() + "</button>" +
          '<button class="btn btn-ghost btn-icon btn-sm queue-add-control" data-queue-add="' + i + '" aria-label="' + esc(ht("queue_add")) + '" title="' + esc(ht("queue_add")) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h10M4 18h7"/><path d="m17 14 4 4-4 4"/></svg></button>' +
          '<button class="btn btn-ghost btn-icon btn-sm" data-play="' + i + '" aria-label="' + esc(ht("play_track") + " " + tr.title) + '" title="' + esc(ht("play_track")) + '"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.2 5.4C8 4.7 9.2 4.6 10.2 5.2l8.4 5.4c1 .7 1 2.1 0 2.8l-8.4 5.4c-1 .6-2.2.5-3-.2 1.4-2.4 1.4-10.8 0-13.2z"/></svg></button>' +
          trackMoreButton() +
        "</div>" +
      "</div>";
    }).join("");
  } else {
    box.style.display = "none";
    box.innerHTML = "";
  }
  const hasForYou = favorites.some(track => track && !isNotInterested(track)) ||
    lib.some(track => track && !isNotInterested(track));
  const hasHomeContent = !lastQuery.trim() && (hasForYou || historyTracks.length > 0);
  empty.style.display = !results.length && !playlists.length && (!hasHomeContent || !!lastQuery.trim()) ? "" : "none";
  $("empty-title").textContent = searchError ? t("search_error") : lastQuery.trim() ? t("empty_results") : ht("search_home_title");
  $("empty-sub").textContent = searchError ? t("search_error_sub") : lastQuery.trim() ? t("empty_results_sub") : ht("search_home_subtitle");
  updateSection();
}

function beginPlaylistRename(index) {
  const playlist = savedPlaylists[index];
  const card = $("library-playlists").querySelector('[data-saved-playlist="' + index + '"]');
  if (!playlist || !card || card.classList.contains("renaming")) return;
  const title = card.querySelector(".saved-playlist-title");
  const input = document.createElement("input");
  input.type = "text";
  input.className = "input saved-playlist-name-input";
  input.value = playlist.title || "";
  input.maxLength = 100;
  input.setAttribute("aria-label", t("rename_playlist"));
  input.addEventListener("click", event => event.stopPropagation());
  input.addEventListener("keydown", event => {
    event.stopPropagation();
    if (event.key === "Enter") {
      event.preventDefault();
      finishPlaylistRename(input, playlist, true);
    } else if (event.key === "Escape") {
      event.preventDefault();
      finishPlaylistRename(input, playlist, false);
    }
  });
  input.addEventListener("blur", () => finishPlaylistRename(input, playlist, true));
  card.classList.add("renaming");
  card.querySelector(".saved-playlist-title-row").appendChild(input);
  input.focus();
  input.select();
}

function finishPlaylistRename(input, playlist, save) {
  if (input.dataset.finished) return;
  input.dataset.finished = "true";
  const title = input.value.trim();
  if (save && title) {
    playlist.title = title;
    savePlaylists();
  }
  renderLibrary();
}

function normalizeTrackTitle(track, artistNames) {
  let title = String(track.title || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").trim();
  const removedVersion = /\b(?:prod(?:uced)?\.?|slowed|sped[\s-]*up|bass[\s-]*boost(?:ed)?|nightcore|reverb|8d)\b/i.test(title);
  title = title
    .replace(/\s*[\[(]\s*(?:available on all platforms|на всех площадках)\s*[\])]\s*$/i, "")
    .replace(/\s*[\[(]\s*(?:produced by|prod(?:uced)?\.?)\s+[^)\]]+[\])]\s*$/i, "")
    .replace(/\s*[-–—|]\s*(?:produced by|prod(?:uced)?\.?)\s+.*$/i, "")
    .replace(/\s*#\w+\s*$/u, "")
    .replace(/\s+/g, " ")
    .replace(/^[\s\-–—|:]+|[\s\-–—|:]+$/g, "")
    .trim();

  const artist = String(track.artist || "").trim();
  const knownArtists = (artistNames || []).concat(artist ? [artist] : [])
    .sort((a, b) => b.length - a.length);
  knownArtists.forEach(name => {
    const escapedArtist = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    title = title
      .replace(new RegExp("^" + escapedArtist + "\\s*[-–—:|,+&]+\\s*", "i"), "")
      .replace(new RegExp("\\s*[-–—:|,+&]+\\s*" + escapedArtist + "$", "i"), "")
      .trim();
  });
  title = title.replace(/\s*(?:w\/|with)\s*$/i, "").trim();

  const key = title.toLocaleLowerCase().replace(/[^\w\u00c0-\u024f\u0400-\u04ff]+/g, " ").trim();
  const artistKey = artist.toLocaleLowerCase().replace(/[^\w\u00c0-\u024f\u0400-\u04ff]+/g, " ").trim();
  return { track: Object.assign({}, track, { title: title || track.title }), key: key, artistKey: artistKey, version: removedVersion };
}

function uniqueSearchTracks(tracks) {
  const unique = [];
  const artistNames = tracks.map(track => String(track.artist || "").trim())
    .filter((artist, index, artists) => artist && artists.indexOf(artist) === index);
  tracks.forEach(track => {
    const normalized = normalizeTrackTitle(track, artistNames);
    const duplicate = unique.some(item => {
      if (!normalized.key || normalized.key !== item.key) return false;
      if (normalized.artistKey && normalized.artistKey === item.artistKey) return true;
      if (normalized.version || item.version) return true;
      const duration = Number(normalized.track.duration) || 0;
      const otherDuration = Number(item.track.duration) || 0;
      return duration > 0 && otherDuration > 0 &&
        Math.abs(duration - otherDuration) <= Math.max(12, Math.min(duration, otherDuration) * 0.16);
    });
    if (!duplicate) unique.push(normalized);
  });
  return unique.map(item => item.track);
}

let libraryTab = "all";

function libraryArtists() {
  const groups = new Map();
  lib.forEach(track => {
    const names = Array.isArray(track.artistNames) && track.artistNames.length ? track.artistNames : String(track.artist || "").split(",");
    names.map(name => String(name || "").trim()).filter(Boolean).forEach(name => {
      const key = name.toLocaleLowerCase();
      const group = groups.get(key) || { name, count: 0, track, artistId: names.length === 1 ? track.artistId : null, source: track.source };
      if (!group.track.artwork && track.artwork) group.track = track;
      group.count++;
      groups.set(key, group);
    });
  });
  return Array.from(groups.values()).sort((a, b) => b.count - a.count);
}

function applyLibraryTab() {
  const all = libraryTab === "all";
  const show = {
    playlists: all || libraryTab === "playlists",
    artists: all || libraryTab === "artists",
    tracks: all || libraryTab === "tracks"
  };
  const hasPlaylists = savedPlaylists.length > 0;
  const hasArtists = lib.length > 0;
  $("library-playlists").style.display = show.playlists && hasPlaylists ? "" : "none";
  $("library-playlists-head").style.display = show.playlists && hasPlaylists ? "" : "none";
  $("library-artists").style.display = show.artists && hasArtists ? "" : "none";
  $("library-artists-head").style.display = show.artists && hasArtists ? "" : "none";
  $("library").style.display = show.tracks && lib.length ? "" : "none";
  $("library-tracks-head").style.display = show.tracks && lib.length ? "" : "none";
  document.querySelectorAll("[data-library-tab]").forEach(button => {
    button.classList.toggle("active", button.dataset.libraryTab === libraryTab);
    button.setAttribute("aria-selected", button.dataset.libraryTab === libraryTab ? "true" : "false");
  });
}

function renderLibraryTabs() {
  const names = lang === "en"
    ? { all: "All", playlists: "Playlists", artists: "Artists", tracks: "Tracks" }
    : { all: "Все", playlists: "Плейлисты", artists: "Исполнители", tracks: "Треки" };
  document.querySelectorAll("[data-library-tab]").forEach(button => {
    button.textContent = names[button.dataset.libraryTab];
  });
  $("library-playlists-head").textContent = names.playlists;
  $("library-artists-head").textContent = names.artists;
  $("library-tracks-head").textContent = names.tracks;
  $("library-artists").innerHTML = libraryArtists().slice(0, 24).map(artist =>
    '<button type="button" class="library-artist" data-library-artist="' + esc(artist.name) + '">' +
      '<span class="library-artist-art">' + artHtml(artist.track) + "</span>" +
      "<strong>" + esc(artist.name) + "</strong>" +
      "<small>" + trackCountText(artist.count) + "</small></button>"
  ).join("");
}

document.addEventListener("click", event => {
  const tab = event.target.closest("[data-library-tab]");
  if (tab) {
    libraryTab = tab.dataset.libraryTab;
    applyLibraryTab();
    return;
  }
  const artist = event.target.closest("[data-library-artist]");
  if (artist) {
    const name = artist.dataset.libraryArtist;
    const match = libraryArtists().find(item => item.name === name);
    openArtistFromLink({ dataset: { artist: match && match.artistId ? match.artistId : "", artistName: name } });
  }
});

function renderLibrary() {
  const box = $("library");
  const empty = $("library-empty");
  const playlistBox = $("library-playlists");
  playlistBox.innerHTML = savedPlaylists.map((playlist, i) => {
    const trackCount = Array.isArray(playlist.tracks) ? playlist.tracks.length : 0;
    return '<div class="tile card saved-playlist" role="button" tabindex="0" data-saved-playlist="' + i + '">' +
      '<div class="tile-art">' + artHtml(playlist) + "</div>" +
      '<div class="saved-playlist-title-row"><div class="tile-title saved-playlist-title" title="' + esc(playlist.title) + '">' + esc(playlist.title) + "</div>" +
        '<button type="button" class="saved-playlist-edit" data-rename-playlist="' + i + '" aria-label="' + esc(t("rename_playlist")) + '" title="' + esc(t("rename_playlist")) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg>' +
        "</button></div>" +
      '<div class="tile-sub">' + trackCountText(trackCount) + "</div>" +
    "</div>";
  }).join("");
  renderLibraryTabs();
  if (!lib.length && !savedPlaylists.length) {
    box.style.display = "none";
    empty.style.display = "";
    $("library-tabs").style.display = "none";
    applyLibraryTab();
    updateSection();
    return;
  }
  empty.style.display = "none";
  $("library-tabs").style.display = "";
  box.style.display = lib.length ? "" : "none";
  box.innerHTML = lib.map((tr, i) => {
    const playing = isPlaying(tr);
    return '<div class="row library-track-row' + (playing ? " playing" : "") + '" data-lib="' + i + '" style="animation-delay:' + Math.min(i * 0.025, 0.4) + 's">' +
      '<div class="row-art">' + artHtml(tr) + "</div>" +
      '<div class="row-info">' +
        '<div class="row-title">' + esc(tr.title) + "</div>" +
        '<div class="row-sub"><span class="t">' + artistHtml(tr) + "</span>" +
          (tr.source === "spotify" ? '<button class="id-chip" data-id="' + esc(tr.id) + '" title="' + t("copied") + '">' + esc(shortId(tr.id)) + "</button>" : "") +
          (trackSrc(tr) ? "" : '<span class="badge badge-outline">' + t("no_preview") + "</span>") +
        "</div>" +
      "</div>" +
      '<div class="row-actions">' +
        '<span class="row-dur">' + fmt(tr.duration) + "</span>" +
        '<button class="btn btn-ghost btn-icon btn-sm favorite-button favorite-control' + (isFavorite(tr) ? " is-liked" : "") + '" data-favorite="' + i + '" aria-label="' + esc(ht(isFavorite(tr) ? "search_favorite_remove" : "search_favorite_add")) + '" title="' + esc(ht(isFavorite(tr) ? "search_favorite_remove" : "search_favorite_add")) + '">' + favoriteIconSvg() + "</button>" +
        trackMoreButton() +
      "</div>" +
      "</div>";
  }).join("");
  applyLibraryTab();
  updateSection();
}

function favoriteArtists() {
  const groups = new Map();
  favorites.forEach(track => {
    const names = Array.isArray(track.artistNames) && track.artistNames.length
      ? track.artistNames
      : String(track.artist || "").split(",");
    names.map(name => String(name || "").trim()).filter(Boolean).forEach(name => {
      const key = name.toLocaleLowerCase();
      const group = groups.get(key) || {
        name, count: 0, track,
        artistId: names.length === 1 ? track.artistId : null,
        source: track.source
      };
      if (!group.track.artwork && track.artwork) group.track = track;
      if (!group.artistId && names.length === 1 && track.artistId) group.artistId = track.artistId;
      group.count++;
      groups.set(key, group);
    });
  });
  return Array.from(groups.values()).sort((a, b) => b.count - a.count).slice(0, 12);
}

function topArtistsOfMonth() {
  const groups = new Map();
  historyTracks.forEach(track => {
    const names = Array.isArray(track.artistNames) && track.artistNames.length
      ? track.artistNames
      : String(track.artist || "").split(",");
    names.map(name => String(name || "").trim()).filter(Boolean).forEach(name => {
      const key = name.toLocaleLowerCase();
      const group = groups.get(key) || {
        name, count: 0, track,
        artistId: names.length === 1 ? track.artistId : null,
        source: track.source
      };
      if (!group.track.artwork && track.artwork) group.track = track;
      if (!group.artistId && names.length === 1 && track.artistId) group.artistId = track.artistId;
      group.count++;
      groups.set(key, group);
    });
  });
  return Array.from(groups.values()).sort((a, b) => b.count - a.count).slice(0, 6);
}

function favoritePlaylistAt(index) {
  return favoritesPlaylistTab === "liked" ? playlists[index] : savedPlaylists[index];
}

function renderFavoritePlaylists() {
  const liked = playlists.map((playlist, index) => ({ playlist, index })).filter(item =>
    Array.isArray(item.playlist.tracks) &&
    item.playlist.tracks.some(track => favorites.some(favorite => sameTrack(favorite, track))));
  const items = favoritesPlaylistTab === "liked"
    ? liked
    : savedPlaylists.map((playlist, index) => ({ playlist, index }));
  $("favorites-playlists-section").hidden = !savedPlaylists.length && !liked.length;
  $("favorites-playlists-empty").hidden = items.length > 0;
  $("favorites-playlists").innerHTML = items.map(item =>
    '<div class="tile card" role="button" tabindex="0" data-favorite-playlist="' + item.index + '">' +
      '<div class="tile-art">' + artHtml(item.playlist) + "</div>" +
      '<div class="tile-title">' + esc(item.playlist.title || t("playlist")) + "</div>" +
      '<div class="tile-sub">' + trackCountText(Array.isArray(item.playlist.tracks) ? item.playlist.tracks.length : 0) + "</div>" +
    "</div>").join("");
}

function loadFavoriteArtistAvatars(artists) {
  artists.forEach((item, index) => {
    if (item.artistId) return;
    getJson("/api/artist?name=" + encodeURIComponent(item.name)).then(data => {
      const avatar = data.artist && data.artist.avatar;
      if (!avatar) return;
      const art = $("favorites-artists").querySelector('[data-artist-index="' + index + '"] .favorite-artist-art');
      if (art) art.innerHTML = '<img src="' + esc(avatar) + '" alt="" loading="lazy" draggable="false">';
    }).catch(() => {});
  });
}

function renderFavorites() {
  const box = $("favorites-list");
  const empty = $("favorites-empty");
  const hasFavorites = favorites.length > 0;
  $("favorites-play-all").hidden = !hasFavorites;
  box.style.display = hasFavorites ? "" : "none";
  box.style.setProperty("--favorite-rows", String(Math.ceil(favorites.length / 2)));
  $("favorites-artists-section").hidden = !hasFavorites;
  if (!hasFavorites) {
    box.innerHTML = "";
    $("favorites-playlists-section").hidden = true;
    empty.style.display = "";
    updateSection();
    return;
  }
  empty.style.display = "none";
  $("favorites-cover-art").innerHTML = favoriteArtworkHtml(favorites);
  $("favorites-featured-count").textContent = trackCountText(favorites.length);
  box.innerHTML = favorites.map((track, index) =>
    '<div class="row library-track-row favorite-track-row' + (isPlaying(track) ? " playing" : "") + '" data-favorite-track="' + index + '" style="animation-delay:' + Math.min(index * 0.025, 0.4) + 's">' +
      '<div class="row-art">' + artHtml(track) + "</div>" +
      '<div class="row-info"><div class="row-title">' + esc(track.title || "") + "</div>" +
        '<div class="row-sub"><span class="t">' + artistHtml(track) + "</span></div></div>" +
      '<div class="row-actions">' +
        '<button class="btn btn-ghost btn-icon btn-sm favorite-button favorite-control is-liked" data-favorite-remove="' + index + '" aria-label="' + esc(ht("search_favorite_remove")) + '" title="' + esc(ht("search_favorite_remove")) + '">' + favoriteIconSvg() + "</button>" +
        '<span class="row-dur">' + fmt(track.duration) + "</span>" + trackMoreButton() + "</div>" +
    "</div>"
  ).join("");
  const artistItems = favoriteArtists();
  $("favorites-artists").innerHTML = artistItems.map((item, index) => {
    const image = item.track.artwork
      ? '<img src="' + esc(item.track.artwork) + '" alt="" loading="lazy" draggable="false">'
      : '<div class="ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div>';
    const link = item.artistId && item.source !== "spotify"
      ? 'data-artist="' + esc(item.artistId) + '"'
      : 'data-artist-name="' + esc(item.name) + '"';
    return '<button type="button" class="favorite-artist" data-artist-index="' + index + '" ' + link + ">" +
      '<span class="favorite-artist-art">' + image + "</span>" +
      '<span class="favorite-artist-rank">' + (index + 1) + "</span>" +
      "<strong>" + esc(item.name) + "</strong>" +
      "<small>" + trackCountText(item.count) + "</small></button>";
  }).join("");
  loadFavoriteArtistAvatars(artistItems);
  renderFavoritePlaylists();
  updateSection();
}

function applyPlaybackModeLabels() {
  const shuffle = $("pl-shuffle");
  const repeat = $("pl-repeat");
  if (!shuffle || !repeat) return;
  shuffle.classList.toggle("is-active", shuffleEnabled);
  shuffle.setAttribute("aria-pressed", String(shuffleEnabled));
  shuffle.setAttribute("aria-label", ht("shuffle_label"));
  shuffle.title = ht("shuffle_label");
  repeat.classList.toggle("is-active", repeatMode !== "off");
  repeat.classList.toggle("repeat-one", repeatMode === "one");
  repeat.setAttribute("aria-pressed", String(repeatMode !== "off"));
  const repeatLabel = ht("repeat_" + repeatMode);
  repeat.setAttribute("aria-label", repeatLabel);
  repeat.title = repeatLabel;
  const npShuffle = $("np-shuffle");
  const npRepeat = $("np-repeat");
  if (npShuffle && npRepeat) {
    npShuffle.className = shuffle.className;
    npShuffle.setAttribute("aria-pressed", shuffle.getAttribute("aria-pressed"));
    npShuffle.title = shuffle.title;
    npRepeat.className = repeat.className;
    npRepeat.setAttribute("aria-pressed", repeat.getAttribute("aria-pressed"));
    npRepeat.title = repeatLabel;
  }
}

function toggleShuffle() {
  shuffleEnabled = !shuffleEnabled;
  localStorage.setItem("shuffle", String(shuffleEnabled));
  applyPlaybackModeLabels();
}

function cycleRepeatMode() {
  repeatMode = repeatMode === "off" ? "all" : repeatMode === "all" ? "one" : "off";
  localStorage.setItem("repeat", repeatMode);
  applyPlaybackModeLabels();
}

function renderQueue(preserveTrackList) {
  const current = $("queue-current");
  const list = $("queue-list");
  const empty = $("queue-empty");
  const activeTrack = qIndex >= 0 ? queue[qIndex] : null;
  const upcoming = queue.slice(qIndex >= 0 ? qIndex + 1 : 0);
  current.hidden = !activeTrack;
  current.innerHTML = activeTrack
    ? '<div class="queue-current-label">' + esc(ht("queue_current")) + '</div><div class="row queue-current-row">' +
      '<div class="row-art">' + artHtml(activeTrack) + '</div><div class="row-info"><div class="row-title">' +
      esc(activeTrack.title || "") + '</div><div class="row-sub">' + artistHtml(activeTrack) + '</div></div>' +
      '<span class="row-dur">' + fmt(activeTrack.duration) + '</span></div>'
    : "";
  if (preserveTrackList) {
    list.querySelectorAll("[data-queue-track]").forEach(row => {
      row.classList.toggle("playing", Number(row.dataset.queueTrack) === qIndex);
    });
  } else {
    list.innerHTML = upcoming.map((track, offset) => {
      const index = (qIndex >= 0 ? qIndex + 1 : 0) + offset;
      return '<div class="row queue-track-row" data-queue-track="' + index + '">' +
        '<div class="row-art">' + artHtml(track) + '</div><div class="row-info"><div class="row-title">' +
        esc(track.title || "") + '</div><div class="row-sub">' + artistHtml(track) + '</div></div>' +
        '<span class="row-dur">' + fmt(track.duration) + '</span>' +
        '<div class="row-actions"><button class="btn btn-ghost btn-icon btn-sm" data-queue-remove="' + index +
        '" aria-label="' + esc(ht("queue_remove")) + '" title="' + esc(ht("queue_remove")) +
        '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg></button>' +
        trackMoreButton() + '</div></div>';
    }).join("");
    list.style.display = upcoming.length ? "" : "none";
  }
  empty.style.display = activeTrack || upcoming.length || list.children.length ? "none" : "";
  updateSection();
}

function renderHistory() {
  const list = $("history-list");
  list.innerHTML = historyTracks.map((track, index) =>
    '<div class="row history-track-row" data-history-track="' + index + '">' +
      '<div class="row-number">' + (index + 1) + '</div><div class="row-art">' + artHtml(track) + '</div>' +
      '<div class="row-info"><div class="row-title">' + esc(track.title || "") + '</div>' +
      '<div class="row-sub">' + artistHtml(track) + '</div></div><span class="row-dur">' + fmt(track.duration) +
      '</span><button class="btn btn-ghost btn-icon btn-sm history-play" data-history-play="' + index +
      '" aria-label="' + esc(ht("play_track")) + '" title="' + esc(ht("play_track")) +
      '"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.2 5.4C8 4.7 9.2 4.6 10.2 5.2l8.4 5.4c1 .7 1 2.1 0 2.8l-8.4 5.4c-1 .6-2.2.5-3-.2 1.4-2.4 1.4-10.8 0-13.2z"/></svg></button>' +
      trackMoreButton() + '</div>'
  ).join("");
  list.style.display = historyTracks.length ? "" : "none";
  $("history-empty").style.display = historyTracks.length ? "none" : "";
  $("history-head").style.display = historyTracks.length ? "" : "none";
  $("history-actions").style.display = historyTracks.length ? "" : "none";
  $("history-count-label").textContent = trackCountText(historyTracks.length);
  $("history-play-label").textContent = lang === "en" ? "Play" : "Слушать";
  $("history-queue-label").textContent = lang === "en" ? "Add to queue" : "В очередь";
  updateSection();
}

$("history-play-all").addEventListener("click", () => {
  if (historyTracks.length) playAt(historyTracks.slice(), 0, "history");
});
$("history-shuffle-all").addEventListener("click", () => {
  if (!historyTracks.length) return;
  const mixed = historyTracks.slice().sort(() => Math.random() - 0.5);
  playAt(mixed, 0, "history");
});
$("history-queue-all").addEventListener("click", () => {
  historyTracks.slice().reverse().forEach(track => addToQueue(track));
});

function addToQueue(track) {
  if (!track) return;
  if (queue.some((queued, index) => index > qIndex && sameTrack(queued, track))) return;
  if (qIndex >= 0) queue.splice(qIndex + 1, 0, track);
  else queue.push(track);
  if (view === "queue") renderQueue();
  updateSection();
  toast(ht("queue_added"));
}

function recordHistory(track) {
  if (!track || vlGet("history") === "off") return;
  if (historyTracks.length && sameTrack(historyTracks[0], track)) return;
  vlStatsRecord(track);
  historyTracks = [track].concat(historyTracks.filter(item => !sameTrack(item, track))).slice(0, 100);
  try {
    localStorage.setItem("history", JSON.stringify(historyTracks));
    vlSyncSchedule();
  } catch (error) {
    console.error("Could not save playback history.", error);
    toast(lang === "en" ? "Could not save playback history" : "Не удалось сохранить историю прослушивания");
  }
  if (view === "history") renderHistory();
  if (view === "search" && !lastQuery.trim()) renderRecentHome();
}

function renderPlaylistDetail(playlist, tracks) {
  $("playlist-detail").querySelector(".detail-heading").classList.toggle("is-favorites", !!playlist.isFavorites);
  $("detail-art").classList.toggle("is-favorites-art", !!playlist.isFavorites);
  $("detail-art").innerHTML = playlist.isFavorites ? favoriteArtworkHtml(tracks) : artHtml(playlist);
  $("detail-kicker").textContent = playlist.isFavorites ? ht("favorites_kicker") : playlist.type === "album" ? t("album") :
    playlist.source === "spotify" ? "Spotify" : t("playlist");
  $("detail-title").textContent = playlist.title || "";
  $("detail-title-input").value = playlist.title || "";
  $("detail-sub").innerHTML = playlist.isFavorites ? favoritesSubtitle(tracks) :
    esc(trackCountText(tracks.length));
  $("detail-play").disabled = !tracks.some(track => trackSrc(track) || track.source === "spotify");
  $("playlist-detail-list").innerHTML = tracks.length ? tracks.map((track, i) =>
    '<div class="row search-row' + (isPlaying(track) ? " playing" : "") + '" data-detail-track="' + i + '">' +
      '<span class="row-number">' + (i + 1) + "</span>" +
      '<div class="row-art">' + artHtml(track) + "</div>" +
      '<div class="row-info"><div class="row-title" title="' + esc(track.title) + '">' + esc(track.title) + "</div>" +
        '<div class="row-sub"><span class="t">' + artistHtml(track) + "</span></div></div>" +
    '<div class="row-actions"><span class="row-dur">' + fmt(track.duration) + "</span>" +
      '<button class="btn btn-ghost btn-icon btn-sm favorite-button favorite-control' + (isFavorite(track) ? " is-liked" : "") + '" data-detail-favorite="' + i + '" aria-label="' + esc(ht(isFavorite(track) ? "search_favorite_remove" : "search_favorite_add")) + '" title="' + esc(ht(isFavorite(track) ? "search_favorite_remove" : "search_favorite_add")) + '">' + favoriteIconSvg() + "</button>" +
      trackMoreButton() + "</div></div>"
  ).join("") : '<div class="detail-empty">' + esc(t("playlist_empty")) + "</div>";
}

function canRenameActivePlaylist() {
  return !!activePlaylist && detailReturnView === "library" &&
    savedPlaylists.indexOf(activePlaylist) >= 0;
}

function beginDetailPlaylistRename() {
  if (!canRenameActivePlaylist()) return;
  const wrap = $("detail-title-wrap");
  const input = $("detail-title-input");
  input.value = activePlaylist.title || "";
  input.tabIndex = 0;
  wrap.setAttribute("aria-label", t("rename_playlist"));
  wrap.classList.add("editing");
  input.style.pointerEvents = "auto";
  input.style.opacity = "1";
  input.focus();
  input.select();
}

function finishDetailPlaylistRename(save) {
  const wrap = $("detail-title-wrap");
  const input = $("detail-title-input");
  if (!wrap.classList.contains("editing")) return;
  if (save && canRenameActivePlaylist()) {
    const title = input.value.trim();
    if (title) {
      activePlaylist.title = title;
      $("detail-title").textContent = title;
      if (activePlaylist.source === "spotify")
        savePlaylists();
    }
  }
  wrap.classList.remove("editing");
  input.tabIndex = -1;
  input.style.pointerEvents = "";
  input.style.opacity = "";
  input.value = activePlaylist ? activePlaylist.title || "" : "";
  if (view === "library") renderLibrary();
}

async function openPlaylist(playlist) {
  const loadId = ++playlistLoadId;
  const playlistDetail = $("playlist-detail");
  playlistDetail.classList.remove("return-without-animation", "is-opening");
  playlistDetail.classList.toggle("is-favorites-playlist", !!playlist.isFavorites);
  detailReturnView = view;
  activePlaylist = playlist;
  activePlaylistTracks = Array.isArray(playlist.tracks) ? playlist.tracks : [];
  $("view-search").style.display = "none";
  $("view-library").style.display = "none";
  $("view-favorites").style.display = "none";
  $("view-profile").style.display = "none";
  $("view-queue").style.display = "none";
  $("view-history").style.display = "none";
  if ($("view-wave")) $("view-wave").hidden = true;
  document.querySelector(".main").classList.remove("wave-open");
  playlistDetail.style.display = "";
  void playlistDetail.offsetWidth;
  playlistDetail.classList.add("is-opening");
  const finishOpening = event => {
    if (event.target !== playlistDetail || event.animationName !== "playlistDetailEnter") return;
    playlistDetail.classList.remove("is-opening");
    playlistDetail.removeEventListener("animationend", finishOpening);
  };
  playlistDetail.addEventListener("animationend", finishOpening);
  $("playlist-detail").querySelector(".detail-heading").classList.toggle("is-favorites", !!playlist.isFavorites);
  $("detail-art").classList.toggle("is-favorites-art", !!playlist.isFavorites);
  $("detail-art").innerHTML = playlist.isFavorites ? favoriteArtworkHtml(activePlaylistTracks) : artHtml(playlist);
  $("detail-kicker").textContent = playlist.isFavorites ? ht("favorites_kicker") : t(playlist.type || "playlist");
  $("detail-title").textContent = playlist.title || "";
  $("detail-sub").innerHTML = playlist.isFavorites ? favoritesSubtitle(activePlaylistTracks) : esc(playlist.artist || "");
  const titleWrap = $("detail-title-wrap");
  const titleInput = $("detail-title-input");
  const canRename = canRenameActivePlaylist();
  titleWrap.classList.remove("editing");
  titleWrap.classList.toggle("renamable", canRename);
  titleWrap.setAttribute("role", canRename ? "button" : "heading");
  titleWrap.tabIndex = canRename ? 0 : -1;
  titleWrap.setAttribute("aria-label", canRename ? t("rename_playlist") : playlist.title || "");
  titleInput.tabIndex = -1;
  $("detail-title-input").style.pointerEvents = "";
  $("detail-title-input").style.opacity = "";
  $("detail-title-input").value = playlist.title || "";
  $("playlist-detail-list").innerHTML = '<div class="detail-empty">' + esc(t("loading_tracks")) + "</div>";
  $("detail-play").disabled = true;

  const hasIncompleteSoundCloudMetadata = playlist.source !== "spotify" &&
    activePlaylistTracks.some(track => track && track.source === "soundcloud" &&
      (!track.title || !track.artist || !track.artwork || !(Number(track.duration) > 0)));
  if (!playlist.isFavorites && (!activePlaylistTracks.length || hasIncompleteSoundCloudMetadata)) {
    try {
      const endpoint = playlist.source === "spotify" ? "/api/spotify/playlist" : "/api/playlist";
      const data = await getJson(endpoint + "?id=" + encodeURIComponent(playlist.id.replace(/^spotify:/, "")));
      if (loadId !== playlistLoadId) return;
      activePlaylistTracks = Array.isArray(data.tracks) ? data.tracks : data;
      if (!Array.isArray(activePlaylistTracks)) activePlaylistTracks = [];
      playlist.tracks = activePlaylistTracks;
    } catch (error) {
      console.error("Could not load playlist tracks.", error);
      $("playlist-detail-list").innerHTML = '<div class="detail-empty">' + esc(t("playlist_error")) + "</div>";
      toast(t("playlist_error"));
      return;
    }
  }
  if (playlist.source === "spotify") {
    activePlaylistTracks.forEach(track => {
      if (track && track.source === "spotify" && track.spotifyMetadataVersion !== 4) {
        track.stream = "";
        track.preview = "";
        track.artwork = "";
      }
    });
  }
  renderPlaylistDetail(playlist, activePlaylistTracks);
  if (playlist.source === "spotify")
    refreshSpotifyPlaylistTracks(playlist, loadId);
  else
    warmTracks(activePlaylistTracks.slice(0, 3));
}

async function refreshSpotifyPlaylistTracks(playlist, loadId) {
  const tracks = activePlaylistTracks;
  let next = 0;
  const worker = async () => {
    while (true) {
      const index = next++;
      if (index >= tracks.length) return;
      const track = tracks[index];
      if (!track || track.source !== "spotify" || (track.spotifyMetadataVersion === 4 && (track.stream || track.preview))) continue;
      try {
        await ensureSpotifyTrackResolved(track);
      } catch (error) {
        console.error("Could not refresh imported Spotify track.", track.id, error);
      }
    }
  };
  await Promise.all(Array(Math.min(4, tracks.length)).fill(0).map(worker));
  if (loadId !== playlistLoadId || activePlaylist !== playlist) return;
  savePlaylists();
  renderPlaylistDetail(playlist, tracks);
  warmTracks(tracks.slice(0, 3));
}

async function refreshSpotifyLibraryTracks() {
  if (spotifyLibraryRefreshing) return;
  const tracks = lib.filter(track => track && track.source === "spotify" && !(track.spotifyMetadataVersion === 4 && (track.stream || track.preview)));
  if (!tracks.length) return;
  spotifyLibraryRefreshing = true;
  tracks.forEach(track => {
    track.stream = "";
    track.preview = "";
    track.artwork = "";
  });
  renderLibrary();

  let next = 0;
  const worker = async () => {
    while (true) {
      const index = next++;
      if (index >= tracks.length) return;
      const track = tracks[index];
      try {
        await ensureSpotifyTrackResolved(track);
      } catch (error) {
        console.error("Could not refresh imported Spotify track.", track.id, error);
      }
    }
  };
  try {
    await Promise.all(Array(Math.min(3, tracks.length)).fill(0).map(worker));
    saveLib();
    renderLibrary();
  } finally {
    spotifyLibraryRefreshing = false;
  }
}

function closePlaylistDetail() {
  playlistLoadId++;
  $("playlist-detail").classList.remove("is-opening");
  $("playlist-detail").style.display = "none";
  $("view-search").style.display = detailReturnView === "search" ? "" : "none";
  $("view-library").style.display = detailReturnView === "library" ? "" : "none";
  $("view-favorites").style.display = detailReturnView === "favorites" ? "" : "none";
  $("view-profile").style.display = detailReturnView === "profile" ? "" : "none";
  $("view-queue").style.display = detailReturnView === "queue" ? "" : "none";
  $("view-history").style.display = detailReturnView === "history" ? "" : "none";
  if ($("view-wave")) $("view-wave").hidden = detailReturnView !== "wave";
  document.querySelector(".main").classList.toggle("wave-open", detailReturnView === "wave");
}

let activeArtistTracks = [];
let artistReturnPlaylist = false;
let artistReturnScrollTop = 0;

function closeArtist() {
  playlistLoadId++;
  $("artist-detail").style.display = "none";
  $("artist-detail").classList.remove("artist-opening");
  if (artistReturnPlaylist) {
    artistReturnPlaylist = false;
    $("playlist-detail").classList.add("return-without-animation");
    $("playlist-detail").style.display = "";
    const scrollTop = artistReturnScrollTop;
    requestAnimationFrame(() => { $("playlist-detail").closest(".content").scrollTop = scrollTop; });
    return;
  }
  $("view-search").style.display = detailReturnView === "search" ? "" : "none";
  $("view-library").style.display = detailReturnView === "library" ? "" : "none";
  $("view-favorites").style.display = detailReturnView === "favorites" ? "" : "none";
  $("view-profile").style.display = detailReturnView === "profile" ? "" : "none";
  $("view-queue").style.display = detailReturnView === "queue" ? "" : "none";
  $("view-history").style.display = detailReturnView === "history" ? "" : "none";
  if ($("view-wave")) $("view-wave").hidden = detailReturnView !== "wave";
  document.querySelector(".main").classList.toggle("wave-open", detailReturnView === "wave");
}

function renderArtistList() {
  $("artist-list").innerHTML = activeArtistTracks.length ? activeArtistTracks.map((track, i) =>
    '<div class="row search-row' + (isPlaying(track) ? " playing" : "") + '" data-artist-track="' + i + '">' +
      '<span class="row-number">' + (i + 1) + "</span>" +
      '<div class="row-art">' + artHtml(track) + "</div>" +
      '<div class="row-info"><div class="row-title" title="' + esc(track.title) + '">' + esc(track.title) + "</div>" +
        '<div class="row-sub"><span class="t">' + artistHtml(track) + "</span></div></div>" +
      '<div class="row-actions"><span class="row-dur">' + fmt(track.duration) + "</span>" +
        trackMoreButton() + "</div>" +
    "</div>"
  ).join("") : '<div class="detail-empty">' + esc(t("playlist_empty")) + "</div>";
}

async function openArtist(url) {
  const loadId = ++playlistLoadId;
  if ($("playlist-detail").style.display !== "none") {
    artistReturnPlaylist = true;
    artistReturnScrollTop = $("playlist-detail").closest(".content").scrollTop;
    $("playlist-detail").classList.remove("return-without-animation");
    $("playlist-detail").style.display = "none";
  } else if ($("artist-detail").style.display === "none") {
    artistReturnPlaylist = false;
    detailReturnView = view;
  }
  $("view-search").style.display = "none";
  $("view-library").style.display = "none";
  $("view-favorites").style.display = "none";
  $("view-profile").style.display = "none";
  $("view-queue").style.display = "none";
  $("view-history").style.display = "none";
  if ($("view-wave")) $("view-wave").hidden = true;
  document.querySelector(".main").classList.remove("wave-open");
  $("artist-detail").closest(".content").scrollTop = 0;
  const artistDetail = $("artist-detail");
  artistDetail.classList.remove("artist-opening");
  void artistDetail.offsetWidth;
  artistDetail.classList.add("artist-opening");
  artistDetail.style.display = "";
  $("artist-art").innerHTML = '<svg class="win11-loader" viewBox="0 0 50 50"><circle class="track" cx="25" cy="25" r="20" fill="none" stroke-width="4"></circle><circle class="path" cx="25" cy="25" r="20" fill="none" stroke-width="4" stroke-linecap="round"></circle></svg>';
  $("artist-kicker").textContent = t("artist_kicker");
  $("artist-title").textContent = "";
  $("artist-sub").textContent = "";
  $("artist-play").disabled = true;
  $("artist-list").innerHTML = "";
  activeArtistTracks = [];
  try {
    const data = await getJson(url);
    if (loadId !== playlistLoadId) return;
    const info = data.artist || {};
    activeArtistTracks = Array.isArray(data.tracks) ? data.tracks : [];
    if (info.avatar)
      $("artist-art").innerHTML = '<img src="' + esc(info.avatar) + '" alt="" draggable="false">';
    $("artist-kicker").textContent = t("artist_kicker");
    $("artist-title").textContent = info.name || "";
    const parts = [];
    if (Number(info.followers) > 0)
      parts.push(Number(info.followers).toLocaleString("ru-RU") + " " + t("followers"));
    parts.push(trackCountText(activeArtistTracks.length));
    $("artist-sub").textContent = parts.join(" · ");
    renderArtistList();
    $("artist-play").disabled = !activeArtistTracks.some(track => trackSrc(track));
    warmTracks(activeArtistTracks.slice(0, 3));
  } catch (error) {
    if (loadId !== playlistLoadId) return;
    console.error("Could not load artist.", error);
    $("artist-list").innerHTML = '<div class="detail-empty">' + esc(t("artist_error")) + "</div>";
    toast(t("artist_error"));
  }
}

function showSkeleton() {
  const sk = $("results-skeleton");
  const empty = $("results-empty");
  renderForYouHome();
  setSearchArtwork(null);
  $("results").style.display = "none";
  $("tracks-section").style.display = "";
  $("playlists-section").style.display = "none";
  empty.style.display = "none";
  sk.style.display = "";
  sk.innerHTML = Array(8).fill(0).map(() =>
    '<div class="row search-row skeleton-row"><span class="row-number"></span><div class="row-art"></div><div class="row-info"><div class="row-title"></div><div class="row-sub"></div></div></div>'
  ).join("");
}

const SEARCH_CACHE_KEY = "search_cache";
const warmedIds = new Set();
const streamProtocols = new Map();
const SEARCH_CACHE_TTL = 300000;
const SEARCH_CACHE_LIMIT = 20;

function searchCacheGet(key) {
  try {
    const store = JSON.parse(localStorage.getItem(SEARCH_CACHE_KEY) || "{}");
    const entry = store[key];
    if (!entry || Date.now() - entry.t > SEARCH_CACHE_TTL) return null;
    return entry.v;
  } catch (error) {
    return null;
  }
}

function searchCacheSet(key, value) {
  try {
    const store = JSON.parse(localStorage.getItem(SEARCH_CACHE_KEY) || "{}");
    const keys = Object.keys(store);
    if (keys.length >= SEARCH_CACHE_LIMIT) delete store[keys[0]];
    store[key] = { t: Date.now(), v: value };
    localStorage.setItem(SEARCH_CACHE_KEY, JSON.stringify(store));
  } catch (error) {}
}

async function clearVillifeCache() {
  localStorage.removeItem(SEARCH_CACHE_KEY);
  localStorage.removeItem(PLAYBACK_METRICS_KEY);
  if (typeof lyricsCache !== "undefined") lyricsCache.clear();
  if (window.caches && caches.keys) {
    const keys = await caches.keys();
    await Promise.all(keys.filter(name => name.indexOf("villife") === 0).map(name => caches.delete(name)));
  }
  if (window.indexedDB && indexedDB.deleteDatabase) {
    await new Promise(resolve => {
      const request = indexedDB.deleteDatabase("villife-audio-cache");
      request.onsuccess = resolve;
      request.onerror = resolve;
      request.onblocked = resolve;
    });
  }
}
async function doSearch(q) {
  lastQuery = q;
  searchError = false;
  results = [];
  playlists = [];
  renderForYouHome();
  setSearchArtwork(null);
  updateSection();
  if (!q.trim()) {
    renderResults();
    return;
  }
  const cachedResult = searchCacheGet(q.trim().toLowerCase());
  if (cachedResult) {
    results = Array.isArray(cachedResult.tracks) ? cachedResult.tracks : [];
    playlists = Array.isArray(cachedResult.playlists) ? cachedResult.playlists : [];
    renderResults();
    warmTracks(results.slice(0, 3));
    return;
  }
  showSkeleton();
  const queries = await Promise.all([
    getJson("/api/search?q=" + encodeURIComponent(q)).then(data => ({ data: data })).catch(error => ({ error: error })),
    getJson("/api/search/playlists?q=" + encodeURIComponent(q)).then(data => ({ data: data })).catch(error => ({ error: error }))
  ]);
  if (lastQuery !== q) return;
  const trackQuery = queries[0];
  const playlistQuery = queries[1];
  if (trackQuery.error) console.error("Track search failed.", trackQuery.error);
  if (playlistQuery.error) console.error("Playlist search failed.", playlistQuery.error);
  searchError = !!trackQuery.error && !!playlistQuery.error;
  results = Array.isArray(trackQuery.data) ? uniqueSearchTracks(trackQuery.data) : [];
  playlists = Array.isArray(playlistQuery.data) ? playlistQuery.data : [];
  if (!searchError) searchCacheSet(q.trim().toLowerCase(), { tracks: results, playlists: playlists });
  renderResults();
  warmTracks(results.slice(0, 3));
}

function trackSrc(tr) {
  if (tr.source === "spotify")
    return tr.spotifyMetadataVersion === 4 ? tr.stream || tr.preview || "" : tr.preview || "";
  if (tr.stream || tr.preview) return tr.stream || tr.preview;
  if (/^sc:\d+$/.test(String(tr.id || ""))) return "/api/stream?id=" + encodeURIComponent(tr.id);
  return "";
}

function warmTracks(tracks) {
  tracks.filter(track => track && /^sc:\d+$/.test(String(track.id || "")) && !warmedIds.has(track.id)).slice(0, 2).forEach(track => {
    warmedIds.add(track.id);
    getJson("/api/stream/resolve?id=" + encodeURIComponent(track.id)).then(info => {
      if (info.ok && info.protocol) streamProtocols.set(track.id, info.protocol);
      return getJson("/api/warm?id=" + encodeURIComponent(track.id)).catch(() => {});
    }).catch(() => {});
  });
}

let playbackStallTimer = null;
let playbackRetrySrc = "";
function handlePlaybackError(error) {
  if (error && error.name === "AbortError") return;
  if (crossfadePending) cancelCrossfade();
  const src = audio.dataset.src || audio.src;
  if (src && src !== playbackRetrySrc && !window.__villifeHls) {
    playbackRetrySrc = src;
    try {
      audio.src = src;
      audio.load();
      audio.play().catch(() => {
        $("pl-play").classList.remove("loading");
        toast(t("playback_error"));
      });
      return;
    } catch (failure) {}
  }
  playbackRetrySrc = "";
  console.error("Playback could not start.", error);
  recordPlaybackFailure();
  $("pl-play").classList.remove("loading");
  toast(t("playback_error"));
}

function loadTrack(tr) {
  const src = trackSrc(tr);
  playbackRetrySrc = "";
  if (audio.dataset.src === src) return;
  if (playbackStallTimer) { clearTimeout(playbackStallTimer); playbackStallTimer = null; }
  audio.dataset.src = src;
  if (window.__villifeHls) {
    window.__villifeHls.destroy();
    window.__villifeHls = null;
  }
  if (window.Hls && window.Hls.isSupported() && (/\/api\/stream\?id=/.test(src) || /\/v1\/stream\//.test(src))) {
    const hls = new window.Hls({
      enableWorker: false,
      lowLatencyMode: false,
      manifestLoadingMaxRetry: 3,
      manifestLoadingRetryDelay: 1200,
      manifestLoadingMaxRetryTimeout: 45000,
      manifestLoadingTimeout: 45000
    });
    hls.loadSource(src);
    hls.attachMedia(audio);
    hls.on(window.Hls.Events.ERROR, (event, data) => {
      if (!data || !data.fatal) return;
      const fallback = src + (src.includes("?") ? "&" : "?") + "protocol=progressive";
      hls.destroy();
      if (window.__villifeHls === hls) window.__villifeHls = null;
      if (audio.dataset.src === fallback) {
        handlePlaybackError(data.error || new Error("hls failed"));
        return;
      }
      audio.dataset.src = fallback;
      audio.src = fallback;
      audio.load();
      audio.play().catch(handlePlaybackError);
    });
    window.__villifeHls = hls;
    return;
  }
  audio.src = src;
}

function playAt(list, index, source, preserveQueueList) {
  const track = list && list[index];
  const alreadyPlaying = !!(track && qIndex >= 0 && queue[qIndex] &&
    sameTrack(queue[qIndex], track) && !audio.ended);
  if (alreadyPlaying) {
    if (audio.paused) audio.play().catch(handlePlaybackError);
    return;
  }
  if (source) playbackSource = source;
  cancelCrossfade();
  const requestId = ++playbackRequestId;
  startTrack(list, index, requestId, preserveQueueList);
}

async function startTrack(list, index, requestId, preserveQueueList) {
  const tr = list[index];
  if (!tr) return;
  if (tr.source === "spotify" && tr.spotifyMetadataVersion !== 4) {
    try {
      await ensureSpotifyTrackResolved(tr);
    } catch (error) {
      console.error("Could not resolve Spotify track before playback.", tr.id, error);
    }
    if (requestId !== playbackRequestId) return;
    if (queue !== list || qIndex !== index) {
      queue = list;
      qIndex = index;
    }
    if (view === "library") saveLib();
    else if (activePlaylist && activePlaylist.tracks === list) savePlaylists();
    if (activePlaylistTracks === list) renderPlaylistDetail(activePlaylist, list);
    else if (view === "library") renderLibrary();
  }
  if (requestId !== playbackRequestId) return;
  if (!trackSrc(tr)) {
    if (tr.source === "spotify") toast(t("spotify_full_track_unavailable"));
    return;
  }
  if ($("settings-crossfade").checked || fxIsActive()) {
    try {
      await ensureAudioGraph();
    } catch (error) {
      console.error("Crossfade audio could not be initialized.", error);
      toast(t("playback_error"));
    }
    if (requestId !== playbackRequestId) return;
  }
  queue = list;
  qIndex = index;
  fillQueue(4, !preserveQueueList);
  recordPlaybackStart();
  loadTrack(tr);
  audio.play().catch(handlePlaybackError);
  renderPlayer();
  refreshViews();
  preloadNextTrack();
}

function fillQueue(count, refreshQueueView) {
  if (view === "wave" && waveTracks.length) return 0;
  if (qIndex < 0 || !queue.length) return 0;
  if (queue === favorites || queue === lib || queue === results || queue === waveTracks ||
      queue === activePlaylistTracks || queue === activeArtistTracks) queue = queue.slice();
  const upcoming = queue.length - qIndex - 1;
  if (upcoming >= count) return 0;
  const seen = new Set();
  const collect = tracks => tracks.filter(track => {
    if (!track || !(trackSrc(track) || track.source === "spotify")) return false;
    if (queue.some(item => sameTrack(item, track)) || isNotInterested(track)) return false;
    const key = waveTrackKey(track);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const playlistTracks = savedPlaylists.reduce((all, playlist) =>
    all.concat(Array.isArray(playlist.tracks) ? playlist.tracks : []), []);
  const others = collect(lib.concat(results, playlistTracks).filter(track => track && !isFavorite(track)));
  const liked = collect(favorites);
  const history = collect(historyTracks);
  const pool = others.length ? others.concat(liked)
    : liked.length ? liked.concat(history)
      : history;
  if (!pool.length) return 0;
  let anchor = queue[qIndex];
  let added = 0;
  const target = count - upcoming;
  while (added < target && pool.length) {
    const pick = wavePick(pool, anchor);
    if (!pick) break;
    queue.push(pick);
    anchor = pick;
    const at = pool.findIndex(track => sameTrack(track, pick));
    if (at >= 0) pool.splice(at, 1);
    added++;
  }
  if (added && view === "queue" && refreshQueueView !== false) renderQueue();
  return added;
}

function step(d, automatic) {
  const inWave = view === "wave" && waveTracks.length > 0;
  if (!inWave && d >= 0) fillQueue(4);
  const activeQueue = inWave ? waveTracks : queue;
  if (!activeQueue.length) return;
  if (inWave && activeQueue !== queue) queue = activeQueue;
  if (d > 0 && !automatic && qIndex >= 0 && activeQueue[qIndex] &&
      Number.isFinite(audio.currentTime) && audio.currentTime < 10) {
    recordWaveSkip(activeQueue[qIndex]);
  }
  if (d < 0) {
    let previousIndex = qIndex - 1;
    if (previousIndex < 0 && repeatMode === "all") previousIndex = activeQueue.length - 1;
    if (previousIndex < 0) return;
    playAt(activeQueue, previousIndex);
    return;
  }
  if (repeatMode === "one" && automatic && qIndex >= 0 && queue[qIndex]) {
    audio.currentTime = 0;
    audio.play().catch(handlePlaybackError);
    return;
  }
  let nextIndex = -1;
  if (inWave) {
    const current = activeQueue[qIndex];
    let picked = null;
    if (waveNextPick && activeQueue.some(track => sameTrack(track, waveNextPick)) &&
      !sameTrack(waveNextPick, current) && trackSrc(waveNextPick)) {
      picked = waveNextPick;
    } else {
      picked = wavePick(activeQueue, current);
    }
    waveNextPick = null;
    if (picked) nextIndex = activeQueue.findIndex(track => sameTrack(track, picked));
    if (nextIndex < 0) {
      const pool = (favorites.length ? favorites : lib).concat(results)
        .filter(track => !activeQueue.some(item => sameTrack(item, track)));
      const fresh = wavePick(pool, current);
      if (fresh) {
        waveTracks.push(fresh);
        queue = waveTracks;
        nextIndex = waveTracks.length - 1;
      }
    }
  } else if (shuffleEnabled && activeQueue.length > 1) {
    const candidates = activeQueue
      .map((track, index) => ({ track: track, index: index }))
      .filter(item => item.index !== qIndex && (trackSrc(item.track) || item.track.source === "spotify"));
    if (candidates.length) nextIndex = candidates[Math.floor(Math.random() * candidates.length)].index;
  } else if (qIndex + 1 < activeQueue.length) {
    for (let index = qIndex + 1; index < activeQueue.length; index++) {
      if (trackSrc(activeQueue[index]) || activeQueue[index].source === "spotify") {
        nextIndex = index;
        break;
      }
    }
  } else if (repeatMode === "all" && activeQueue.length) {
    nextIndex = activeQueue.findIndex(track => trackSrc(track) || track.source === "spotify");
  }
  if (nextIndex < 0 || (nextIndex === qIndex && !automatic)) {
    const playlistTracks = savedPlaylists.reduce((all, playlist) =>
      all.concat(Array.isArray(playlist.tracks) ? playlist.tracks : []), []);
    const pool = favorites.concat(lib, results, historyTracks, playlistTracks)
      .filter(track => track && (trackSrc(track) || track.source === "spotify") &&
        !sameTrack(track, activeQueue[qIndex]) && !isNotInterested(track));
    const fresh = wavePick(pool, activeQueue[qIndex]);
    if (fresh) {
      queue = activeQueue.concat(fresh);
      nextIndex = queue.length - 1;
    }
  }
  if (nextIndex < 0 || (nextIndex === qIndex && !automatic)) {
    const current = activeQueue[qIndex];
    const alternatives = activeQueue.map((track, index) => ({ track: track, index: index }))
      .filter(item => item.index !== qIndex && item.track &&
        (trackSrc(item.track) || item.track.source === "spotify"));
    if (alternatives.length) {
      const scored = alternatives.map(item =>
        ({ item: item, score: waveCompatibility(current, item.track) }));
      scored.sort((a, b) => b.score - a.score);
      nextIndex = scored[Math.floor(Math.random() * Math.min(3, scored.length))].item.index;
    }
  }
  if (nextIndex < 0 || (nextIndex === qIndex && !automatic)) {
    const current = activeQueue[qIndex];
    const anchorQueue = activeQueue;
    const requestId = playbackRequestId;
    fetchSeedTracks(current).then(tracks => {
      if (requestId !== playbackRequestId) return;
      const fresh = tracks.filter(track => !anchorQueue.some(item => sameTrack(item, track)));
      const pick = wavePick(fresh, current);
      if (!pick) return;
      queue = anchorQueue.concat(pick);
      playAt(queue, queue.length - 1);
    });
    return;
  }
  const track = (nextIndex < activeQueue.length ? activeQueue : queue)[nextIndex];
  if ($("settings-crossfade").checked && !audio.paused && !audio.ended && trackSrc(track) && nextIndex !== qIndex) {
    beginCrossfade(nextIndex < activeQueue.length ? activeQueue : queue, nextIndex, 0.35);
    return;
  }
  playAt(nextIndex < activeQueue.length ? activeQueue : queue, nextIndex);
}

function previousTrack() {
  if (qIndex < 0 || !queue[qIndex]) return;
  if (audio.currentTime > 3) {
    seekAudio(0);
    updateProgress();
    updateMediaPosition(true);
    scrollLyricsToTop();
    return;
  }
  scrollLyricsToTop();
  const currentTrack = queue[qIndex];
  const historyIndex = historyTracks.findIndex(track => sameTrack(track, currentTrack));
  const previous = historyTracks.slice(historyIndex >= 0 ? historyIndex + 1 : 0)
    .find(track => track && !sameTrack(track, currentTrack) && (trackSrc(track) || track.source === "spotify"));
  if (!previous) {
    step(-1);
    return;
  }
  const nextQueue = [previous, currentTrack].concat(
    queue.slice(qIndex + 1).filter(track => !sameTrack(track, previous) && !sameTrack(track, currentTrack))
  );
  playAt(nextQueue, 0, "history");
}

function playFromHistory(track) {
  if (!track) return;
  const currentTrack = qIndex >= 0 ? queue[qIndex] : null;
  const upcoming = qIndex >= 0 ? queue.slice(qIndex + 1) : queue.slice();
  const nextQueue = [track];
  if (currentTrack && !sameTrack(currentTrack, track)) nextQueue.push(currentTrack);
  upcoming.forEach(item => {
    if (!nextQueue.some(queued => sameTrack(queued, item))) nextQueue.push(item);
  });
  playAt(nextQueue, 0, "history");
}

function togglePlay() {
  if (qIndex < 0) return;
  if (audio.paused) audio.play().catch(handlePlaybackError);
  else pausePlayback();
}

function sendWindowCommand(command) {
  if (!window.chrome || !window.chrome.webview) return;
  window.chrome.webview.postMessage("villife-window:" + command);
}

function toggleMiniPlayer(forceOpen) {
  const nextState = typeof forceOpen === "boolean" ? forceOpen : !document.body.classList.contains("mini-player");
  const miniPlayer = $("mini-player");
  clearTimeout(miniPlayerTransitionTimer);
  if (nextState) {
    miniPlayer.hidden = false;
    document.body.classList.add("mini-player");
  } else {
    document.body.classList.remove("mini-player");
    miniPlayerTransitionTimer = setTimeout(() => {
      miniPlayer.hidden = true;
      miniPlayerTransitionTimer = null;
    }, 260);
  }
  sendWindowCommand(nextState ? "mini-window" : "normal-window");
  const toggle = $("mini-player-toggle");
  if (toggle) {
    toggle.classList.toggle("is-active", nextState);
    toggle.setAttribute("aria-pressed", String(nextState));
  }
}

window.villifeNative = {
  previous: previousTrack,
  togglePlay: togglePlay,
  next: () => step(1)
};

function syncTrayStatus(track) {
  if (!window.chrome || !window.chrome.webview) return;
  let artwork = track && track.artwork || "";
  if (!artwork && track && Array.isArray(track.tracks)) {
    const firstArtwork = track.tracks.find(item => item && item.artwork);
    if (firstArtwork) artwork = firstArtwork.artwork;
  }
  const payload = {
    title: track && track.title || "Villife",
    artist: track && track.artist || "",
    artwork: artwork || "",
    playing: !!(track && !audio.paused)
  };
  window.chrome.webview.postMessage("villife-tray:" + JSON.stringify(payload));
}

let lastRenderedTrackId = null;

function crossFade(ids) {
  ids.forEach(id => {
    const node = $(id);
    if (!node) return;
    node.classList.remove("track-swap");
    void node.offsetWidth;
    node.classList.add("track-swap");
  });
}

function renderPlayer() {
  const pl = $("player");
  if (qIndex < 0 || !queue[qIndex]) {
    syncTrayStatus(null);
    pl.classList.add("off");
    updateWindowTitle();
    if (!$("mini-player").hidden) toggleMiniPlayer(false);
    updateMediaMetadata(null);
    updateDiscordPresence();
    if (view === "wave") renderWave(null);
    return;
  }
  pl.classList.remove("off");
  const tr = queue[qIndex];
  if (tr.id !== lastRenderedTrackId) {
    if (lastRenderedTrackId !== null) crossFade(["pl-art", "pl-title", "pl-artist", "mini-player-art", "mini-player-title"]);
    lastRenderedTrackId = tr.id;
    fxOnTrackChange(tr);
    saveSession();
    if (vlGet("track_toast") === "on" && !audio.paused) toast((tr.title || "") + (tr.artist ? " — " + tr.artist : ""), "info", 2600);
  }
  updateWindowTitle();
  syncTrayStatus(tr);
  if (view === "wave") renderWave(tr);
  $("mini-player-art").innerHTML = artHtml(tr);
  $("mini-player-title").textContent = tr.title || "—";
  $("mini-player-artist").textContent = tr.artist || "";
  const miniPlayIcon = $("mini-player-play");
  miniPlayIcon.innerHTML = audio.paused
    ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.6 3.05C8.1 3.05 8.5 3.15 8.8 3.25C13 4.6 17 7.3 19.1 9.4C20.4 10.8 20.4 13.2 19.3 14.4C17.1 16.8 13.1 19.4 8.8 20.75C8.5 20.85 8.1 20.95 7.6 20.95C6 20.95 4.7 19.8 4.4 18.2C3.6 14.6 3.6 9.4 4.4 5.8C4.7 4.2 6 3.05 7.6 3.05Z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5.2" y="3.2" width="5.2" height="17.6" rx="2.6"/><rect x="13.6" y="3.2" width="5.2" height="17.6" rx="2.6"/></svg>';
  miniPlayIcon.setAttribute("aria-label", audio.paused ? "Воспроизвести" : "Пауза");
  setAmbientArtwork(tr.artwork);
  renderNowPlayingTrack(tr);
  if (activeLyricsTrackId !== tr.id) loadTrackLyrics(tr);
  $("pl-art").innerHTML = artHtml(tr);
  $("pl-title").textContent = tr.title;
  $("pl-artist").innerHTML = artistHtml(tr);
  updateMediaMetadata(tr);
  const idChip = $("pl-id");
  if (tr.id && tr.source === "spotify") {
    idChip.style.display = "";
    idChip.textContent = shortId(tr.id);
    idChip.dataset.id = tr.id;
  } else {
    idChip.style.display = "none";
  }
  $("pl-icon").innerHTML = audio.paused
    ? '<path d="M7.6 3.05C8.1 3.05 8.5 3.15 8.8 3.25C13 4.6 17 7.3 19.1 9.4C20.4 10.8 20.4 13.2 19.3 14.4C17.1 16.8 13.1 19.4 8.8 20.75C8.5 20.85 8.1 20.95 7.6 20.95C6 20.95 4.7 19.8 4.4 18.2C3.6 14.6 3.6 9.4 4.4 5.8C4.7 4.2 6 3.05 7.6 3.05Z"/>'
    : '<rect x="5.2" y="3.2" width="5.2" height="17.6" rx="2.6"/><rect x="13.6" y="3.2" width="5.2" height="17.6" rx="2.6"/>';
  updateDiscordPresence();
}

function setAmbientArtwork(url) {
  if (!url) {
    ambientArtwork = "";
    $("ambient-background").classList.remove("has-artwork");
    $("ambient-image-a").classList.remove("active");
    $("ambient-image-b").classList.remove("active");
    return;
  }
  if (url === ambientArtwork) return;
  const nextId = ambientImage === "a" ? "b" : "a";
  const image = $("ambient-image-" + nextId);
  const current = $("ambient-image-" + ambientImage);
  ambientArtwork = url;
  image.onload = () => {
    image.classList.add("active");
    current.classList.remove("active");
    ambientImage = nextId;
    $("ambient-background").classList.add("has-artwork");
  };
  image.onerror = () => {
    console.error("Could not load track artwork for the background.", url);
    if (ambientArtwork === url) ambientArtwork = "";
  };
  image.src = url;
  if (image.complete && image.naturalWidth) image.onload();
}

function syncNowPlayingLike() {
  const button = $("np-like");
  if (!button) return;
  const track = qIndex >= 0 ? queue[qIndex] : null;
  if (!button.firstChild) button.innerHTML = favoriteIconSvg();
  button.classList.toggle("is-liked", !!track && isFavorite(track));
}

let nowPlayingArtKey = "";
let nowPlayingArtToken = 0;

function renderNowPlayingTrack(track) {
  const artEl = $("now-playing-art");
  const bannerKey = window.vlTrackBanner ? window.vlTrackBanner(track).length : 0;
  const artKey = (track.artwork || "") + "|" + (Array.isArray(track.tracks) ? track.tracks.length : 0) + "|" + bannerKey;
  if (artKey !== nowPlayingArtKey || !artEl.firstChild) {
    nowPlayingArtKey = artKey;
    const token = ++nowPlayingArtToken;
    const html = artHtml(track);
    if (track.artwork && artEl.firstChild) {
      const probe = new Image();
      const apply = () => { if (token === nowPlayingArtToken) artEl.innerHTML = html; };
      probe.onload = apply;
      probe.onerror = apply;
      probe.src = bannerKey ? window.vlTrackBanner(track) : track.artwork;
      if (probe.complete) apply();
    } else artEl.innerHTML = html;
  }
  const titleEl = $("now-playing-title");
  const nextTitle = track.title || "";
  if (titleEl.textContent !== nextTitle) titleEl.textContent = nextTitle;
  const artistEl = $("now-playing-artist");
  const nextArtist = artistHtml(track);
  if (artistEl.innerHTML !== nextArtist) artistEl.innerHTML = nextArtist;
  syncNowPlayingLike();
  $("np-panel-lyrics-heading").textContent = lang === "en" ? "Lyrics" : "Текст песни";
  $("pl-open-now-playing").title = lang === "en" ? "Lyrics" : "Текст песни";
  updateLyricsToggleLabel();
  const leaving = document.body.classList.contains("fullscreen-on");
  $("now-playing-close").title = lang === "en" ? (leaving ? "Exit" : "Close") : (leaving ? "Выйти" : "Закрыть");
  $("now-playing-close").setAttribute("aria-label", lang === "en"
    ? (leaving ? "Exit fullscreen" : "Close lyrics")
    : (leaving ? "Выйти из полного экрана" : "Закрыть текст песни"));
}

function syncPanelLyrics(message) {
  const source = $("lyrics-content");
  const target = $("np-panel-lyrics-content");
  target.classList.toggle("waiting-for-lyrics", source.classList.contains("waiting-for-lyrics"));
  target.innerHTML = source.innerHTML;
  if (message && !target.firstChild) {
    const item = document.createElement("div");
    item.className = "lyrics-message";
    item.textContent = message;
    target.appendChild(item);
  }
  const activeLine = target.querySelectorAll(".lyrics-line")[activeLyricIndex];
  if (activeLine) target.scrollTop = lyricScrollTarget(target, activeLine);
}

function lyricsMessage(message, loading) {
  parsedLyrics = [];
  activeLyricIndex = -1;
  clearTimeout(lyricsLoadingTimer);
  lyricsLoadingTimer = null;
  clearTimeout(lyricsSearchTimer);
  lyricsSearchTimer = null;
  if (lyricsScrollFrame) cancelAnimationFrame(lyricsScrollFrame);
  lyricsScrollFrame = 0;
  const content = $("lyrics-content");
  content.classList.remove("waiting-for-lyrics");
  content.innerHTML = "";
  if (loading) {
    syncPanelLyrics(message);
    return;
  }
  const item = document.createElement("div");
  item.className = "lyrics-message";
  item.textContent = message;
  content.appendChild(item);
  syncPanelLyrics();
}

function setNoLyricsState(isMissing) {
  const view = $("now-playing-view");
  const panel = document.querySelector(".now-playing-lyrics-panel");
  const track = document.querySelector(".now-playing-track");
  const wasMissing = view.classList.contains("no-lyrics");
  if (isMissing) {
    clearTimeout(lyricsSearchTimer);
    lyricsSearchTimer = null;
  }
  if (noLyricsTrackAnimation) {
    noLyricsTrackAnimation.cancel();
    noLyricsTrackAnimation = null;
  }
  if (wasMissing === isMissing) {
    panel.hidden = isMissing;
    return;
  }

  const before = track.getBoundingClientRect();
  view.classList.toggle("no-lyrics", isMissing);
  panel.hidden = isMissing;
  requestAnimationFrame(() => {
    if (view.classList.contains("no-lyrics") !== isMissing) return;
    const after = track.getBoundingClientRect();
    const offsetX = before.left - after.left;
    const offsetY = before.top - after.top;
    if ((!offsetX && !offsetY) || document.documentElement.classList.contains("reduced-motion")) return;
    noLyricsTrackAnimation = track.animate([
      { transform: "translate(" + offsetX + "px, " + offsetY + "px)" },
      { transform: "translate(0, 0)" }
    ], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    noLyricsTrackAnimation.onfinish = () => {
      noLyricsTrackAnimation = null;
    };
  });
}

function createLyricsLoading(message) {
  const item = document.createElement("div");
  item.className = "lyrics-loading";
  item.setAttribute("role", "status");
  item.setAttribute("aria-label", message);
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement("span");
    dot.setAttribute("aria-hidden", "true");
    item.appendChild(dot);
  }
  return item;
}

function loadTrackLyrics(track) {
  const requestId = ++lyricsRequestId;
  activeLyricsTrackId = track.id;
  activeLyricIndex = -1;
  setNoLyricsState(false);
  $("lyrics-heading").textContent = lang === "en" ? "Lyrics" : "Текст песни";
  $("np-panel-lyrics-heading").textContent = lang === "en" ? "Lyrics" : "Текст песни";
  if (lyricsCache[track.id]) {
    renderLyrics(lyricsCache[track.id], true);
    return;
  }
  lyricsMessage(lang === "en" ? "Searching lyrics…" : "Ищем текст песни…", true);
  const query = "?track_name=" + encodeURIComponent(track.title || "") +
    "&artist_name=" + encodeURIComponent(track.artist || "") +
    "&duration=" + encodeURIComponent(String(Number(track.duration) || 0));
  getJson("/api/lyrics" + query).then(data => {
    if (requestId !== lyricsRequestId || activeLyricsTrackId !== track.id) return;
    lyricsCache[track.id] = data;
    renderLyrics(data, true);
  }).catch(error => {
    if (requestId !== lyricsRequestId || activeLyricsTrackId !== track.id) return;
    console.error("Could not load lyrics from LRCLIB.", track.id, error);
    lyricsMessage(lang === "en" ? "Could not load lyrics. Check your internet connection." : "Не удалось загрузить текст. Проверь подключение к интернету.");
  });
}

function renderLyrics(data, showLoadingDots) {
  const content = $("lyrics-content");
  clearTimeout(lyricsLoadingTimer);
  lyricsLoadingTimer = null;
  clearTimeout(lyricsSearchTimer);
  lyricsSearchTimer = null;
  if (lyricsScrollFrame) cancelAnimationFrame(lyricsScrollFrame);
  lyricsScrollFrame = 0;
  content.classList.remove("waiting-for-lyrics");
  content.innerHTML = "";
  parsedLyrics = [];
  activeLyricIndex = -1;
  finalLyricEndTime = Infinity;
  const synced = String(data.syncedLyrics || "");
  const timestampPattern = /\[(\d+):(\d{2})(?:\.(\d{1,3}))?\]([^\r\n]*)/g;
  let match;
  while ((match = timestampPattern.exec(synced)) !== null) {
    const fraction = match[3] || "";
    const milliseconds = fraction ? Number(("0." + fraction)) : 0;
    const time = Number(match[1]) * 60 + Number(match[2]) + milliseconds;
    const text = match[4].trim();
    if (text) parsedLyrics.push({ time: time, text: text });
  }
  const plain = String(data.plainLyrics || "").split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (!parsedLyrics.length) parsedLyrics = plain.map(text => ({ time: null, text: text }));
  if (!parsedLyrics.length) {
    setNoLyricsState(true);
    syncPanelLyrics(lang === "en" ? "No lyrics found." : "Текст песни не найден.");
    return;
  }
  if (showLoadingDots) {
    const trackId = activeLyricsTrackId;
    content.appendChild(createLyricsLoading(lang === "en" ? "Lyrics found. Loading…" : "Текст найден. Загружаем…"));
    syncPanelLyrics();
    lyricsSearchTimer = setTimeout(() => {
      lyricsSearchTimer = null;
      if (trackId === activeLyricsTrackId) renderLyrics(data, false);
    }, 360);
    return;
  }
  if (parsedLyrics[0].time !== null) {
    const intervals = [];
    for (let i = 1; i < parsedLyrics.length; i++) {
      const interval = parsedLyrics[i].time - parsedLyrics[i - 1].time;
      if (interval > 0) intervals.push(interval);
    }
    intervals.sort((a, b) => a - b);
    const typicalInterval = intervals.length
      ? intervals[Math.floor((intervals.length - 1) / 2)]
      : 3;
    const pauseThreshold = Math.max(4.5, typicalInterval * 2.25);
    const linesWithPauses = [];
    parsedLyrics.forEach((line, index) => {
      linesWithPauses.push(line);
      const next = parsedLyrics[index + 1];
      const gap = next ? next.time - line.time : 0;
      if (next && gap > pauseThreshold) {
        const words = line.text.trim().split(/\s+/).length;
        const spokenDuration = Math.min(gap - 0.4, Math.max(1.2, words * 0.48));
        if (gap - spokenDuration >= 1.5)
          linesWithPauses.push({ time: line.time + spokenDuration, text: "", pause: true });
      }
    });
    parsedLyrics = linesWithPauses;
    const lastLine = parsedLyrics.filter(line => !line.pause).slice(-1)[0];
    if (lastLine) {
      const currentTrack = qIndex >= 0 ? queue[qIndex] : null;
      const duration = Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : currentTrack ? Number(currentTrack.duration) || 0 : 0;
      const wordCount = lastLine.text.trim().split(/\s+/).length;
      const spokenDuration = Math.max(3.5, wordCount * 0.7);
      finalLyricEndTime = duration > lastLine.time
        ? Math.min(lastLine.time + spokenDuration, duration)
        : lastLine.time + spokenDuration;
    }
  }
  if (parsedLyrics[0].time !== null && audio.currentTime < parsedLyrics[0].time) {
    content.classList.add("waiting-for-lyrics");
    content.appendChild(createLyricsLoading(lang === "en" ? "Waiting for vocals…" : "Ждём начала вокала…"));
  }
  parsedLyrics.forEach((line, index) => {
    const item = document.createElement("p");
    item.className = line.pause ? "lyrics-line lyrics-pause" : "lyrics-line";
    if (line.pause || line.time === null) item.textContent = line.text;
    else line.text.split(/\s+/).forEach((word, wi) => {
      if (wi) item.appendChild(document.createTextNode(" "));
      const span = document.createElement("span");
      span.className = "lw";
      span.textContent = word;
      item.appendChild(span);
    });
    if (line.time !== null) item.dataset.time = String(line.time);
    if (line.pause) {
      item.setAttribute("role", "status");
      item.setAttribute("aria-label", lang === "en" ? "Instrumental pause" : "Пауза без вокала");
      for (let i = 0; i < 3; i++) {
        const dot = document.createElement("span");
        dot.setAttribute("aria-hidden", "true");
        item.appendChild(dot);
      }
    }
    if (!line.pause) item.addEventListener("click", () => {
      if (line.time !== null && Number.isFinite(audio.duration)) seekAudio(line.time);
      else if (line.time !== null) seekAudio(line.time);
      if (line.time !== null) updateActiveLyric(true);
    });
    content.appendChild(item);
  });
  const credits = document.createElement("div");
  credits.className = "lyrics-credits";
  const source = document.createElement("div");
  source.textContent = lang === "en" ? "Lyrics source:" : "Источник текста:";
  credits.appendChild(source);
  const composer = document.createElement("div");
  const currentTrack = qIndex >= 0 ? queue[qIndex] : null;
  const artistName = data.artistName || (currentTrack && currentTrack.artist) || "";
  composer.textContent = (lang === "en" ? "Composer:" : "Композитор:") +
    (artistName ? " " + artistName : "");
  credits.appendChild(composer);
  content.appendChild(credits);
  updateActiveLyric(true);
  snapActiveLyric();
  syncPanelLyrics();
  content.classList.remove("lyrics-enter");
  void content.offsetWidth;
  content.classList.add("lyrics-enter");
}

function snapActiveLyric() {
  if (lyricsScrollFrame) cancelAnimationFrame(lyricsScrollFrame);
  lyricsScrollFrame = 0;
  const content = $("lyrics-content");
  const line = activeLyricIndex >= 0 ? content.querySelectorAll(".lyrics-line")[activeLyricIndex] : null;
  if (!line) { content.scrollTop = 0; return; }
  content.scrollTop = lyricScrollTarget(content, line);
}

function updateActiveLyric(forceScroll) {
  if (!parsedLyrics.length || parsedLyrics[0].time === null) return;
  const content = $("lyrics-content");
  const panelContent = $("np-panel-lyrics-content");
  const waitingForLyrics = audio.currentTime < parsedLyrics[0].time;
  content.classList.toggle("waiting-for-lyrics", waitingForLyrics);
  panelContent.classList.toggle("waiting-for-lyrics", waitingForLyrics);
  const loadings = [
    content.querySelector(".lyrics-loading"),
    panelContent.querySelector(".lyrics-loading")
  ].filter(Boolean);
  if (loadings.length) {
    clearTimeout(lyricsLoadingTimer);
    lyricsLoadingTimer = null;
    if (waitingForLyrics) {
      loadings.forEach(loading => {
        loading.hidden = false;
        loading.classList.remove("fading");
      });
    } else if (loadings.some(loading => !loading.hidden && !loading.classList.contains("fading"))) {
      loadings.forEach(loading => {
        if (!loading.hidden) loading.classList.add("fading");
      });
      lyricsLoadingTimer = setTimeout(() => {
        loadings.forEach(loading => {
          const parent = loading.parentNode;
          if (parent && !parent.classList.contains("waiting-for-lyrics")) loading.hidden = true;
          loading.classList.remove("fading");
        });
        lyricsLoadingTimer = null;
      }, 550);
    }
  }
  let index = -1;
  for (let i = 0; i < parsedLyrics.length; i++) {
    if (parsedLyrics[i].time > audio.currentTime) break;
    index = i;
  }
  if (audio.ended || audio.currentTime >= finalLyricEndTime) index = -1;
  if (index === activeLyricIndex && !forceScroll) return;
  activeLyricIndex = index;
  lyricWordState = "";
  [content, panelContent].forEach(container => {
    const lines = container.querySelectorAll(".lyrics-line");
    lines.forEach((line, i) => {
      line.classList.toggle("active", i === index);
      line.classList.toggle("is-past", index >= 0 && i < index);
      if (index >= 0) line.dataset.d = String(Math.max(-9, Math.min(9, i - index)));
      else delete line.dataset.d;
      const ahead = i - index - 1;
      const fade = index < 0 || ahead < 0 ? "" : String(Math.max(0, 0.72 - ahead * 0.14).toFixed(2));
      line.style.opacity = fade;
      line.style.pointerEvents = fade !== "" && parseFloat(fade) < 0.15 ? "none" : "";
    });
  });
  if (index >= 0) followActiveLyric();
}

let lyricWordState = "";

function lyricWordProgress(index) {
  const line = parsedLyrics[index];
  if (!line || line.pause || line.time === null) return -1;
  const next = parsedLyrics[index + 1];
  const limit = next ? next.time : finalLyricEndTime;
  const gap = Number.isFinite(limit) ? limit - line.time : 4;
  const words = line.text.split(/\s+/);
  const duration = Math.max(0.6, Math.min(gap - 0.2, Math.max(1.2, words.length * 0.48)));
  const elapsed = (audio.currentTime - line.time) / duration;
  const total = words.reduce((sum, word) => sum + word.length + 1, 0);
  let acc = 0;
  let shown = 0;
  for (let i = 0; i < words.length; i++) {
    if (elapsed * total >= acc) shown = i + 1;
    acc += words[i].length + 1;
  }
  return shown;
}

function updateLyricWords() {
  const index = activeLyricIndex;
  if (index < 0) { lyricWordState = ""; return; }
  const shown = lyricWordProgress(index);
  const key = index + ":" + shown;
  if (key === lyricWordState) return;
  lyricWordState = key;
  [$("lyrics-content"), $("np-panel-lyrics-content")].forEach(container => {
    const line = container.querySelectorAll(".lyrics-line")[index];
    if (!line) return;
    line.querySelectorAll(".lw").forEach((word, i) => word.classList.toggle("on", shown < 0 || i < shown));
  });
}

function lyricWordLoop() {
  updateLyricWords();
  requestAnimationFrame(lyricWordLoop);
}

function scrollLyricsToTop() {
  [$("lyrics-content"), $("np-panel-lyrics-content")].forEach(container => {
    if (container) container.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function lyricScrollTarget(content, line) {
  return line.offsetTop - content.clientHeight / 2 + line.offsetHeight / 2;
}

function followActiveLyric() {
  const content = $("lyrics-content");
  const line = content.querySelectorAll(".lyrics-line")[activeLyricIndex];
  const panelContent = $("np-panel-lyrics-content");
  const panelLine = panelContent.querySelectorAll(".lyrics-line")[activeLyricIndex];
  if (panelLine) panelContent.scrollTop = lyricScrollTarget(panelContent, panelLine);
  if (!line) return;
  if (lyricsScrollFrame) cancelAnimationFrame(lyricsScrollFrame);
  lyricsScrollFrame = 0;
  const from = content.scrollTop;
  const distance = lyricScrollTarget(content, line) - from;
  if (Math.abs(distance) < 0.5) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reduced ? 1 : 850;
  const started = performance.now();
  const step = now => {
    if (!content.isConnected) { lyricsScrollFrame = 0; return; }
    const k = Math.min(1, (now - started) / duration);
    content.scrollTop = from + distance * (1 - Math.pow(1 - k, 3));
    lyricsScrollFrame = k < 1 ? requestAnimationFrame(step) : 0;
  };
  lyricsScrollFrame = requestAnimationFrame(step);
}

function updateMediaMetadata(track) {
  if (!mediaSession || typeof MediaMetadata === "undefined") return;
  mediaSession.metadata = track ? new MediaMetadata({
    title: track.title || "",
    artist: track.artist || "",
    artwork: track.artwork ? [{ src: track.artwork }] : []
  }) : null;
}

function updateDiscordPresence() {
  if (!window.chrome || !window.chrome.webview) return;
  const track = qIndex >= 0 && vlGet("discord") !== "off" ? queue[qIndex] : null;
  const message = track ? {
    active: true,
    trackId: String(track.id || ""),
    title: track.title || "",
    artist: track.artist || "",
    artwork: track.artwork || "",
    positionMs: Math.round(Math.max(0, audio.currentTime || 0) * 1000),
    durationMs: Number.isFinite(audio.duration) && audio.duration > 0
      ? Math.round(audio.duration * 1000)
      : 0,
    observedAt: Date.now(),
    isPlaying: !audio.paused && !audio.ended
  } : { active: false };
  try {
    window.chrome.webview.postMessage("villife-discord:" + JSON.stringify(message));
  } catch (error) {
    console.error("Could not update Discord Rich Presence.", error);
  }
}

function updateMediaPosition(force) {
  if (!mediaSession || typeof mediaSession.setPositionState !== "function") return;
  const now = Date.now();
  if (!force && now - lastPositionUpdate < 1000) return;
  const track = qIndex >= 0 ? queue[qIndex] : null;
  const duration = Number.isFinite(audio.duration) && audio.duration > 0
    ? audio.duration
    : track && Number.isFinite(Number(track.duration)) ? Number(track.duration) : 0;
  if (!Number.isFinite(duration) || duration <= 0) {
    mediaSession.setPositionState();
    return;
  }
  const currentTime = Number.isFinite(audio.currentTime) ? Math.max(audio.currentTime, 0) : 0;
  const playbackRate = Number.isFinite(audio.playbackRate) && audio.playbackRate > 0 ? audio.playbackRate : 1;
  try {
    mediaSession.setPositionState({
      duration: duration,
      playbackRate: playbackRate,
      position: Math.min(currentTime, duration)
    });
  } catch (error) {
    console.error("Could not update the system playback position.", error);
    return;
  }
  lastPositionUpdate = now;
}

function setupMediaSession() {
  if (!mediaSession) return;
  mediaSession.setActionHandler("play", () => {
    if (qIndex >= 0 && audio.paused) audio.play().catch(() => {});
  });
  mediaSession.setActionHandler("pause", pausePlayback);
  mediaSession.setActionHandler("previoustrack", previousTrack);
  mediaSession.setActionHandler("nexttrack", () => step(1));
  mediaSession.setActionHandler("seekto", event => {
    if (Number.isFinite(event.seekTime) && Number.isFinite(audio.duration))
      seekAudio(Math.min(Math.max(event.seekTime, 0), audio.duration));
  });
  mediaSession.setActionHandler("seekbackward", event => {
    const offset = Number.isFinite(event.seekOffset) ? event.seekOffset : 10;
    if (Number.isFinite(audio.duration))
      seekAudio(Math.max(audio.currentTime - offset, 0));
  });
  mediaSession.setActionHandler("seekforward", event => {
    const offset = Number.isFinite(event.seekOffset) ? event.seekOffset : 10;
    if (Number.isFinite(audio.duration))
      seekAudio(Math.min(audio.currentTime + offset, audio.duration));
  });
  mediaSession.setActionHandler("stop", () => {
    pausePlayback();
    seekAudio(0);
    updateMediaPosition(true);
  });
}

function refreshViews() {
  document.querySelectorAll(".row[data-detail-track]").forEach(row => {
    row.classList.toggle("playing", isPlaying(activePlaylistTracks[parseInt(row.dataset.detailTrack, 10)]));
  });
  document.querySelectorAll(".row[data-artist-track]").forEach(row => {
    row.classList.toggle("playing", isPlaying(activeArtistTracks[parseInt(row.dataset.artistTrack, 10)]));
  });
  if (view === "library") {
    renderLibrary();
    return;
  }
  if (view === "queue") {
    renderQueue(true);
    return;
  }
  if (view === "history") {
    renderHistory();
    return;
  }
  document.querySelectorAll(".search-row[data-i]").forEach(row => {
    row.classList.toggle("playing", isPlaying(results[parseInt(row.dataset.i, 10)]));
  });
}

function saveLib() {
  localStorage.setItem("library", JSON.stringify(lib));
  const badge = $("lib-count");
  const total = lib.length + savedPlaylists.length;
  badge.style.display = total ? "" : "none";
  badge.textContent = total;
  updateSettingsStats();
  renderForYouHome();
}

function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
  vlSyncSchedule();
  renderForYouHome();
  if (view === "profile") renderUserProfile();
  if (view === "favorites") {
    renderFavorites();
    if (activePlaylist && activePlaylist.isFavorites && $("playlist-detail").style.display !== "none") {
      activePlaylist.tracks = favorites;
      activePlaylistTracks = favorites;
      renderPlaylistDetail(activePlaylist, activePlaylistTracks);
    }
  }
}

function savePlaylists() {
  localStorage.setItem("playlists", JSON.stringify(savedPlaylists));
  vlSyncSchedule();
  updateSettingsStats();
  if (view === "profile") renderUserProfile();
}

function samePlaylistIdentity(left, right) {
  return !!(left && right && left.id && right.id &&
    String(left.id) === String(right.id) && String(left.source || "") === String(right.source || ""));
}

function isPlaylistSaved(playlist) {
  return savedPlaylists.some(saved => samePlaylistIdentity(saved, playlist));
}

function togglePlaylistSaved(playlist) {
  if (!playlist || !playlist.id) {
    toast(ht("playlist_save_error"));
    return;
  }
  const index = savedPlaylists.findIndex(saved => samePlaylistIdentity(saved, playlist));
  if (index >= 0) {
    savedPlaylists.splice(index, 1);
    savePlaylists();
    toast(ht("playlist_removed"));
  } else {
    const saved = Object.assign({}, playlist);
    saved.tracks = Array.isArray(playlist.tracks) ? playlist.tracks.slice() : [];
    savedPlaylists.push(saved);
    savePlaylists();
    toast(ht("playlist_saved"));
  }
  renderResults();
}

function parseSpotifyRefs(text) {
  const refs = [];
  const seen = {};
  const re = /(?:https?:\/\/open\.spotify\.com\/(?:intl-[a-z]{2}(?:-[a-z]{2})?\/)?(track|playlist)\/|spotify:(track|playlist):)([A-Za-z0-9]{22})/gi;
  text.split(/\r?\n/).forEach(line => {
    let m;
    while ((m = re.exec(line)) !== null) {
      const type = (m[1] || m[2]).toLowerCase();
      const id = m[3];
      const key = type + ":" + id;
      if (!seen[key]) {
        refs.push({ type: type, id: id });
        seen[key] = true;
      }
    }
    re.lastIndex = 0;
  });
  return refs;
}

function matchSpotifyTrack(metadata, candidates) {
  const expectedArtists = String(metadata.artist || "").split(/\s*,\s*/)
    .map(artist => artist.trim()).filter(Boolean);
  const expected = normalizeTrackTitle(metadata, expectedArtists);
  const expectedArtistKeys = expectedArtists.map(artist =>
    normalizeTrackTitle({ title: "", artist: artist }, []).artistKey).filter(Boolean);
  const expectedDuration = Number(metadata.duration) || 0;
  let best = null;
  let bestScore = 0;
  candidates.forEach(candidate => {
    const normalized = normalizeTrackTitle(candidate, expectedArtists);
    if (!expected.key || !normalized.key || !expectedDuration) return;
    const candidateArtistKey = normalizeTrackTitle({ title: "", artist: candidate.artist || "" }, []).artistKey;
    const artistMatch = expectedArtistKeys.indexOf(candidateArtistKey) >= 0;
    const titleCreditsArtist = expectedArtistKeys.some(artist =>
      (" " + normalized.key + " ").indexOf(" " + artist + " ") >= 0);
    const candidateDuration = Number(candidate.duration) || 0;
    if (!candidateDuration || candidateDuration < expectedDuration * 0.5) return;
    const durationTolerance = Math.max(30, expectedDuration * 0.25);
    if (Math.abs(candidateDuration - expectedDuration) > durationTolerance) return;
    const durationDifference = Math.abs(candidateDuration - expectedDuration);
    const titleExact = normalized.key === expected.key;
    const titleExtension = normalized.key.indexOf(expected.key + " ") === 0 &&
      normalized.key.slice(expected.key.length).trim().split(/\s+/).length <= 4;
    const titleSuffix = expected.key.indexOf(normalized.key + " ") === 0 &&
      expected.key.slice(normalized.key.length).trim().split(/\s+/).length <= 2;
    const paddedTitle = " " + normalized.key + " ";
    const titleIndex = paddedTitle.indexOf(" " + expected.key + " ");
    const titlePrefix = titleIndex >= 0 ? paddedTitle.slice(0, titleIndex).trim() : "";
    const titleTail = titleIndex >= 0
      ? paddedTitle.slice(titleIndex + expected.key.length + 2).trim()
      : "";
    const titleSurrounded = titleIndex >= 0 &&
      titlePrefix.split(/\s+/).filter(Boolean).length <= 2 &&
      titleTail.split(/\s+/).filter(Boolean).length <= 3;
    const titleClose = titleExact || (artistMatch && (titleExtension || titleSuffix || titleSurrounded));
    if (!titleClose || (!(artistMatch || titleCreditsArtist) && !(titleExact && durationDifference <= 5))) return;
    const score = (titleExact ? 120 : 80) + (artistMatch ? 100 : titleCreditsArtist ? 50 : 0) -
      durationDifference;
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  });
  if (!best && candidates.length) {
    best = candidates.find(candidate => {
      const normalized = normalizeTrackTitle(candidate, expectedArtists);
      const candidateArtistKey = normalizeTrackTitle({ title: "", artist: candidate.artist || "" }, []).artistKey;
      return expectedArtistKeys.indexOf(candidateArtistKey) >= 0 ||
        (expected.key && normalized.key &&
          (normalized.key.indexOf(expected.key) === 0 || expected.key.indexOf(normalized.key) === 0));
    }) || candidates.find(candidate => candidate && candidate.stream) || null;
  }
  return best;
}

function hasAlternateTrackVersion(title, expectedTitle) {
  const patterns = [
    ["super-slowed", /\bsuper[\s-]*slowed\b/i],
    ["ultra-slowed", /\bultra[\s-]*slowed\b/i],
    ["slowed", /\bslowed(?:[\s-]*down)?\b/i],
    ["sped-up", /\b(?:sped|speed)[\s-]*up\b/i],
    ["remix", /\b(?:remix(?:ed)?|re[\s-]?mix)\b/i],
    ["nightcore", /\bnightcore\b/i],
    ["bass-boost", /\bbass[\s-]*boost(?:ed)?\b/i],
    ["reverb", /\breverb\b/i],
    ["8d", /\b8d\b/i],
    ["cover", /\bcover\b/i],
    ["karaoke", /\bkaraoke\b/i],
    ["instrumental", /\binstrumental\b/i],
    ["acoustic", /\bacoustic\b/i],
    ["live", /(?:[\[(]\s*live\s*[\])]|[-–—]\s*live(?:\s|$)|\blive version\b)/i],
    ["bootleg", /\bbootleg\b/i],
    ["mashup", /\bmashup\b/i],
    ["flip", /\bflip\b/i],
    ["rework", /\brework\b/i],
    ["remaster", /\bremaster(?:ed)?\b/i],
    ["radio-edit", /\bradio[\s-]*edit\b/i],
    ["short-version", /\bshort[\s-]*version\b/i],
    ["teaser", /\bteaser\b/i],
    ["snippet", /\bsnippet\b/i],
    ["preview", /\bpreview\b/i],
    ["edit", /\bedit\b/i],
    ["enhanced", /\benhanced\b/i],
    ["improved-audio", /\bimproved[\s-]*audio\b/i]
  ];
  const markers = text => patterns.filter(item => item[1].test(String(text || ""))).map(item => item[0]);
  const candidateMarkers = markers(title);
  const expectedMarkers = markers(expectedTitle);
  return candidateMarkers.some(marker => expectedMarkers.indexOf(marker) < 0) ||
    expectedMarkers.some(marker => candidateMarkers.indexOf(marker) < 0);
}

async function resolveSpotifyTrack(metadata, fetchCanonicalMetadata) {
  let spotifyTrack = metadata;
  let canonicalMetadataLoaded = !fetchCanonicalMetadata;
  if (fetchCanonicalMetadata) {
    try {
      spotifyTrack = await getJson("/api/spotify/track?id=" +
        encodeURIComponent(String(metadata.id || "").replace(/^spotify:/, "")));
      canonicalMetadataLoaded = true;
    } catch (error) {
      console.error("Could not load canonical Spotify track metadata.", metadata.id, error);
    }
  }
  let match = null;
  try {
    const query = [spotifyTrack.title, spotifyTrack.artist].filter(Boolean).join(" ");
    const candidates = await getJson("/api/search?q=" + encodeURIComponent(query));
    if (Array.isArray(candidates)) match = matchSpotifyTrack(spotifyTrack, candidates);
    if (!match) {
      const firstArtist = String(spotifyTrack.artist || "").split(/\s*,\s*/)[0].trim();
      const artistFirstQuery = [firstArtist, spotifyTrack.title].filter(Boolean).join(" ");
      if (artistFirstQuery && artistFirstQuery !== query) {
        const artistFirstCandidates = await getJson("/api/search?q=" + encodeURIComponent(artistFirstQuery));
        if (Array.isArray(artistFirstCandidates)) match = matchSpotifyTrack(spotifyTrack, artistFirstCandidates);
      }
    }
    if (!match && spotifyTrack.title) {
      const titleCandidates = await getJson("/api/search?q=" + encodeURIComponent(spotifyTrack.title));
      if (Array.isArray(titleCandidates)) match = matchSpotifyTrack(spotifyTrack, titleCandidates);
    }
  } catch (error) {
    console.error("Could not match Spotify track on SoundCloud.", metadata.id, error);
  }
  return {
    id: spotifyTrack.id,
    title: spotifyTrack.title,
    artist: spotifyTrack.artist,
    artwork: spotifyTrack.artwork || metadata.artwork || "",
    duration: Number(spotifyTrack.duration) || 0,
    preview: spotifyTrack.preview || metadata.preview || "",
    stream: match && match.stream || "",
    source: "spotify",
    spotifyMetadataVersion: canonicalMetadataLoaded ? 4 : 1
  };
}

function ensureSpotifyTrackResolved(track) {
  if (track.spotifyMetadataVersion === 4 && (track.stream || track.preview)) return Promise.resolve(track);
  if (!track.spotifyResolvePromise) {
    track.spotifyResolvePromise = resolveSpotifyTrack(track, true)
      .then(resolved => Object.assign(track, resolved))
      .finally(() => { delete track.spotifyResolvePromise; });
  }
  return track.spotifyResolvePromise;
}

async function importSpotifyTrack(id) {
  const spotifyId = "spotify:" + id;
  const existing = lib.find(track => track.id === spotifyId);
  const metadata = await getJson("/api/spotify/track?id=" + encodeURIComponent(id));
  const resolved = await resolveSpotifyTrack(metadata);
  if (existing) Object.assign(existing, resolved);
  else lib.unshift(resolved);
  return "added";
}

function resolvePlaylistInBackground(tracks, onProgress) {
  let next = 0;
  let completed = 0;
  let sinceSave = 0;
  const worker = async () => {
    while (true) {
      const index = next++;
      if (index >= tracks.length) return;
      const track = tracks[index];
      try {
        if (!(track.spotifyMetadataVersion === 4 && (track.stream || track.preview))) {
          Object.assign(track, await resolveSpotifyTrack(track, true));
        }
      } catch (error) {
        console.error("Could not resolve Spotify playlist track.", track.id, error);
      }
      completed++;
      if (onProgress) onProgress(completed, tracks.length);
      if (++sinceSave >= 8) { sinceSave = 0; savePlaylists(); }
    }
  };
  Promise.all(Array(Math.min(8, tracks.length)).fill(0).map(worker)).then(() => savePlaylists());
}

async function importSpotifyPlaylist(id, onProgress) {
  const spotifyId = "spotify:" + id;
  if (savedPlaylists.some(playlist => playlist.id === spotifyId)) return "duplicate";
  const metadata = await getJson("/api/spotify/playlist?id=" + encodeURIComponent(id));
  const sourceTracks = Array.isArray(metadata.tracks) ? metadata.tracks : [];
  if (!sourceTracks.length) throw new Error("Spotify playlist has no publicly available tracks.");

  const tracks = sourceTracks.map(track => Object.assign({}, track, { source: "spotify" }));
  savedPlaylists.unshift({
    id: spotifyId,
    title: metadata.title,
    artist: metadata.artist,
    artwork: metadata.artwork,
    source: "spotify",
    tracks: tracks
  });
  savePlaylists();
  resolvePlaylistInBackground(tracks, onProgress);
  return "added";
}

async function importTracks() {
  const refs = parseSpotifyRefs($("import-text").value);
  const status = $("import-status");
  if (!refs.length) {
    status.textContent = t("import_none");
    return;
  }
  const go = $("import-go");
  go.disabled = true;
  let added = 0;
  let failed = 0;
  let done = 0;
  status.innerHTML = '<span class="spinner"></span>' + t("processing") + " 0/" + refs.length;
  let cursor = 0;
  const refWorker = async () => {
    while (true) {
      const ref = refs[cursor++];
      if (!ref) return;
      try {
        const result = ref.type === "track"
          ? await importSpotifyTrack(ref.id)
          : await importSpotifyPlaylist(ref.id);
        if (result === "added") added++;
      } catch (error) {
        console.error("Spotify import failed for " + ref.type + " " + ref.id + ".", error);
        failed++;
      }
      done++;
      status.innerHTML = '<span class="spinner"></span>' + t("processing") + " " + done + "/" + refs.length;
    }
  };
  await Promise.all(Array(Math.min(4, refs.length)).fill(0).map(refWorker));
  saveLib();
  savePlaylists();
  renderLibrary();
  go.disabled = false;
  status.textContent = t("import_done") + ": " + added +
    (failed ? " · " + t("import_fail") + ": " + failed : "");
  setTimeout(() => {
    closeImport();
    showView("library");
    status.textContent = "";
  }, 700);
}

function openImport() {
  $("import-overlay").classList.remove("off");
  $("import-text").value = "";
  $("import-status").textContent = "";
  setTimeout(() => $("import-text").focus(), 50);
}

function closeImport() {
  $("import-overlay").classList.add("off");
}

const welcomeText = {
  ru: {
    title: "Добро пожаловать в Villife!", lang_sub: "Выбери язык интерфейса",
    theme_title: "Выбери тему", theme_sub: "Это можно поменять в настройках",
    theme_system: "Как в системе", theme_light: "Светлая", theme_dark: "Тёмная",
    accent_title: "Акцентный цвет", accent_default: "По умолчанию", accent_blue: "Синий", accent_violet: "Фиолетовый",
    accent_pink: "Розовый", accent_green: "Зелёный", accent_orange: "Оранжевый",
    look_title: "Настрой под себя", look_sub: "Всё это есть в настройках, так что можно не торопиться",
    pref_dock: "Положение панели", pref_left: "Слева", pref_right: "Справа", pref_top: "Сверху", pref_bottom: "Снизу",
    pref_density: "Плотность списков", pref_comfort: "Обычная", pref_compact: "Компактная",
    pref_corners: "Скругление", pref_sharp: "Малое", pref_normal: "Среднее", pref_round: "Большое",
    pref_text: "Размер текста", pref_s: "Мелкий", pref_m: "Обычный", pref_l: "Крупный", pref_motion: "Меньше анимаций",
    auth_title: "Как будем входить?", auth_sub: "Аккаунт нужен, чтобы профиль и плейлисты были на всех устройствах",
    ms: "Войти через Microsoft", gmail: "Войти через Gmail", email: "Почта или юзернейм", other_method: "Другой способ входа",
    identity_ph: "Почта или юзернейм", password_ph: "Пароль", code_ph: "Код из письма", continue: "Продолжить",
    skip: "Продолжить без входа", back: "Назад", next: "Далее",
    ms_hint: "Завершите вход в браузере, затем вернитесь сюда", gmail_hint: "Введи Gmail-адрес — пришлём код",
    sending: "Отправляем код...", enter_identity: "Введи почту или юзернейм", enter_password: "Введи пароль",
    enter_code: "Введи шестизначный код", code_sent: "Код отправлен на "
  },
  en: {
    title: "Welcome to Villife!", lang_sub: "Choose your interface language",
    theme_title: "Pick a theme", theme_sub: "You can change this later in Settings",
    theme_system: "System", theme_light: "Light", theme_dark: "Dark",
    accent_title: "Accent color", accent_default: "Default", accent_blue: "Blue", accent_violet: "Violet",
    accent_pink: "Pink", accent_green: "Green", accent_orange: "Orange",
    look_title: "Make it yours", look_sub: "All of this lives in Settings too, so no rush",
    pref_dock: "Panel position", pref_left: "Left", pref_right: "Right", pref_top: "Top", pref_bottom: "Bottom",
    pref_density: "List density", pref_comfort: "Comfortable", pref_compact: "Compact",
    pref_corners: "Corners", pref_sharp: "Small", pref_normal: "Medium", pref_round: "Large",
    pref_text: "Text size", pref_s: "Small", pref_m: "Normal", pref_l: "Large", pref_motion: "Reduce motion",
    auth_title: "How do you want to sign in?", auth_sub: "An account keeps your profile and playlists on every device",
    ms: "Sign in with Microsoft", gmail: "Sign in with Gmail", email: "Email or username", other_method: "Other sign-in method",
    identity_ph: "Email or username", password_ph: "Password", code_ph: "Email code", continue: "Continue",
    skip: "Continue without signing in", back: "Back", next: "Next",
    ms_hint: "Finish signing in in your browser, then come back here", gmail_hint: "Enter your Gmail address — we will send a code",
    sending: "Sending code...", enter_identity: "Enter email or username", enter_password: "Enter your password",
    enter_code: "Enter the 6-digit code", code_sent: "Code sent to "
  }
};
const wt = key => (welcomeText[lang] && welcomeText[lang][key]) || welcomeText.ru[key] || key;

function applyWelcomeI18n() {
  document.querySelectorAll("#welcome [data-w]").forEach(el => { el.textContent = wt(el.dataset.w); });
  document.querySelectorAll("#welcome [data-w-title]").forEach(el => {
    const label = wt(el.dataset.wTitle);
    el.title = label;
    el.setAttribute("aria-label", label);
  });
  $("welcome-identity").placeholder = wt("identity_ph");
  $("welcome-password").placeholder = wt("password_ph");
  $("welcome-code").placeholder = wt("code_ph");
  $("welcome-continue").textContent = wt("continue");
  $("welcome-skip").textContent = wt("skip");
  document.querySelectorAll("#welcome .lang-card").forEach(card => {
    card.classList.toggle("selected", card.dataset.lang === lang);
  });
}

const WELCOME_STEPS = 4;
let welcomeStep = 1;

function detectLang() {
  return /^ru/i.test(navigator.language || "") ? "ru" : "en";
}

let welcomeBusy = false;

function welcomeStillMotion() {
  return document.documentElement.classList.contains("reduced-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    typeof Element.prototype.animate !== "function";
}

function updateWelcomeChrome() {
  document.querySelectorAll("#welcome-dots i").forEach((dot, index) => {
    dot.classList.toggle("active", index + 1 === welcomeStep);
    dot.classList.toggle("done", index + 1 < welcomeStep);
  });
  $("welcome-back").hidden = welcomeStep === 1;
  $("welcome-next").hidden = welcomeStep === WELCOME_STEPS;
  if (welcomeStep === WELCOME_STEPS) welcomeShowMethods();
}

function showWelcomeStep(step, backwards) {
  const target = Math.max(1, Math.min(WELCOME_STEPS, step));
  const steps = Array.from(document.querySelectorAll("#welcome .w-step"));
  const current = steps.find(el => !el.hidden);
  const next = steps.find(el => Number(el.dataset.step) === target);
  const wrap = $("welcome-steps");

  if (!current || current === next || welcomeBusy || welcomeStillMotion()) {
    welcomeStep = target;
    steps.forEach(el => { el.hidden = el !== next; });
    updateWelcomeChrome();
    return;
  }

  welcomeBusy = true;
  welcomeStep = target;
  updateWelcomeChrome();

  const dir = backwards ? -1 : 1;
  const startHeight = current.offsetHeight;
  wrap.style.height = startHeight + "px";
  wrap.classList.add("animating");

  const leave = current.animate(
    [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(" + (-10 * dir) + "px)" }],
    { duration: 180, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" }
  );

  leave.finished.then(() => {
    current.hidden = true;
    leave.cancel();
    next.hidden = false;
    const endHeight = next.offsetHeight;
    const parts = Array.from(next.children);
    parts.forEach(el => { el.style.opacity = "0"; });

    const grow = wrap.animate(
      [{ height: startHeight + "px" }, { height: endHeight + "px" }],
      { duration: 300, easing: "cubic-bezier(0.2, 0, 0, 1)" }
    );
    wrap.style.height = endHeight + "px";

    parts.forEach((el, index) => {
      const enter = el.animate(
        [{ opacity: 0, transform: "translateY(" + (12 * dir) + "px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 320, delay: 60 + index * 45, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "backwards" }
      );
      enter.finished.then(() => { el.style.opacity = ""; }, () => { el.style.opacity = ""; });
    });

    return grow.finished;
  }).catch(() => {}).then(() => {
    wrap.style.height = "";
    wrap.classList.remove("animating");
    Array.from(next.children).forEach(el => { el.style.opacity = ""; });
    welcomeBusy = false;
  });
}

function setLanguage(next) {
  lang = next;
  localStorage.setItem("lang", lang);
  applyI18n();
  renderResults();
}

function boot() {
  applyTheme();
  saveLib();
  const signedIn = localStorage.getItem("session") === "active";
  const skipped = localStorage.getItem("welcome") === "1";
  if (!lang || (!signedIn && !skipped)) {
    $("welcome").style.display = "";
    if (!lang) {
      lang = detectLang();
      applyI18n();
      showWelcomeStep(1);
    } else {
      applyWelcomeI18n();
      showWelcomeStep(WELCOME_STEPS);
    }
    $("welcome-reduced-motion").checked = localStorage.getItem("reduced_motion") === "true";
    return;
  }
  applyI18n();
  renderResults();
  enterApp();
}

function enterApp() {
  const app = $("app");
  app.classList.remove("hidden");
  requestAnimationFrame(() => app.classList.add("visible"));
  const welcome = $("welcome");
  welcome.classList.add("leaving");
  setTimeout(() => { welcome.style.display = "none"; }, 750);
  setTimeout(() => $("search-input").focus(), 350);
  restoreSession();
}

document.querySelectorAll("#welcome .lang-card").forEach(card => {
  card.addEventListener("click", () => setLanguage(card.dataset.lang));
});

$("welcome-next").addEventListener("click", () => {
  if (welcomeStep === 1 && !localStorage.getItem("lang")) setLanguage(lang || detectLang());
  showWelcomeStep(welcomeStep + 1);
});
$("welcome-back").addEventListener("click", () => showWelcomeStep(welcomeStep - 1, true));

$("welcome-reduced-motion").addEventListener("change", e => {
  localStorage.setItem("reduced_motion", String(e.target.checked));
  document.documentElement.classList.toggle("reduced-motion", e.target.checked);
  const settingsSwitch = $("settings-reduced-motion");
  if (settingsSwitch) settingsSwitch.checked = e.target.checked;
});

let welcomeStage = "identity";
let welcomeEmail = "";
let welcomeCsrf = null;
let welcomeGmail = false;

function welcomeApiBase() { return window.VL_API || "https://api.villife.org"; }

async function welcomeCsrfToken() {
  if (welcomeCsrf) return welcomeCsrf;
  const response = await fetch(welcomeApiBase() + "/auth/csrf", { credentials: "include" });
  const data = await response.json();
  welcomeCsrf = data.token;
  return welcomeCsrf;
}

function welcomeStatus(message) {
  const line = $("welcome-auth-status");
  if (line) line.textContent = message;
}

async function welcomeRequest(path, options) {
  const method = options && options.method ? options.method.toUpperCase() : "GET";
  const headers = Object.assign({}, options && options.headers);
  if (method !== "GET") headers["X-CSRF-Token"] = await welcomeCsrfToken();
  const response = await fetch(welcomeApiBase() + path, Object.assign({ credentials: "include" }, options, { headers }));
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || ("HTTP " + response.status));
  return data;
}

function welcomeFinish(social) {
  localStorage.setItem("session", "inactive");
  if (social) localStorage.setItem("social", "1");
  welcomeStatus("");
  vlSyncUser = null;
  vlSyncUnavailable = false;
  enterApp();
  vlSyncSession(true).then(user => {
    if (user) {
      localStorage.setItem("session", "active");
      vlSyncPull().then(changed => { if (changed) location.reload(); }).catch(() => {});
    }
  }).catch(() => {});
}

function welcomeShowMethods() {
  welcomeStage = "identity";
  welcomeEmail = "";
  welcomeGmail = false;
  $("welcome-methods").hidden = false;
  $("welcome-form").hidden = true;
  $("welcome-identity").value = "";
  $("welcome-password").value = "";
  $("welcome-code").value = "";
  $("welcome-password").hidden = true;
  $("welcome-code").hidden = true;
  $("welcome-identity").placeholder = wt("identity_ph");
  welcomeStatus("");
}

function welcomeShowForm(gmail) {
  welcomeShowMethods();
  welcomeGmail = gmail;
  $("welcome-methods").hidden = true;
  $("welcome-form").hidden = false;
  $("welcome-identity").placeholder = gmail ? "name@gmail.com" : wt("identity_ph");
  if (gmail) welcomeStatus(wt("gmail_hint"));
  setTimeout(() => $("welcome-identity").focus(), 50);
}

async function welcomeContinue() {
  const button = $("welcome-continue");
  button.disabled = true;
  welcomeStatus(wt("sending"));
  try {
    if (welcomeStage === "code") {
      const code = $("welcome-code").value.trim();
      if (!/^\d{6}$/.test(code)) throw new Error(wt("enter_code"));
      await welcomeRequest("/auth/email/verify", {
        method: "POST",
        body: JSON.stringify({ email: welcomeEmail, code })
      });
      welcomeFinish(false);
      return;
    }
    if (welcomeStage === "password") {
      const password = $("welcome-password").value;
      if (!password) throw new Error(wt("enter_password"));
      await welcomeRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: $("welcome-identity").value.trim(), password })
      });
      welcomeFinish(false);
      return;
    }
    let identity = $("welcome-identity").value.trim();
    if (!identity) throw new Error(wt("enter_identity"));
    if (welcomeGmail && !identity.includes("@")) identity += "@gmail.com";
    if (identity.includes("@")) {
      welcomeEmail = identity;
      await welcomeRequest("/auth/email/request", {
        method: "POST",
        body: JSON.stringify({ email: identity })
      });
      $("welcome-code").hidden = false;
      $("welcome-code").focus();
      welcomeStage = "code";
      welcomeStatus(wt("code_sent") + identity);
    } else {
      $("welcome-password").hidden = false;
      $("welcome-password").focus();
      welcomeStage = "password";
      welcomeStatus(wt("enter_password"));
    }
  } catch (error) {
    welcomeStatus(error.message);
  } finally {
    button.disabled = false;
  }
}

$("welcome-continue").addEventListener("click", welcomeContinue);
["welcome-identity", "welcome-password", "welcome-code"].forEach(id => {
  $(id).addEventListener("keydown", event => { if (event.key === "Enter") welcomeContinue(); });
});
$("welcome-skip").addEventListener("click", () => { localStorage.setItem("welcome", "1"); enterApp(); });
$("welcome-microsoft").addEventListener("click", () => {
  sendWindowCommand("open-signin");
  welcomeStatus(wt("ms_hint"));
});
$("welcome-gmail").addEventListener("click", () => welcomeShowForm(true));
$("welcome-email").addEventListener("click", () => welcomeShowForm(false));
$("welcome-methods-back").addEventListener("click", welcomeShowMethods);


let dragState = null;
const edgeZone = 6;
const edgeAt = event => {
  const l = event.clientX <= edgeZone;
  const r = event.clientX >= window.innerWidth - edgeZone;
  const t = event.clientY <= edgeZone;
  const b = event.clientY >= window.innerHeight - edgeZone;
  if (t && l) return { code: 13, cursor: "nwse-resize" };
  if (t && r) return { code: 14, cursor: "nesw-resize" };
  if (b && l) return { code: 16, cursor: "nesw-resize" };
  if (b && r) return { code: 17, cursor: "nwse-resize" };
  if (t) return { code: 12, cursor: "ns-resize" };
  if (b) return { code: 15, cursor: "ns-resize" };
  if (l) return { code: 10, cursor: "ew-resize" };
  if (r) return { code: 11, cursor: "ew-resize" };
  return null;
};
const edgeBlocked = event => event.target.closest("button, a, input, textarea, select, .window-actions");
document.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  const edge = edgeAt(event);
  if (edge && !edgeBlocked(event)) {
    sendWindowCommand("resize-" + edge.code);
    event.preventDefault();
  }
}, true);
document.addEventListener("pointermove", event => {
  if (dragState) return;
  const edge = edgeAt(event);
  document.body.style.cursor = edge && !edgeBlocked(event) ? edge.cursor : "";
}, true);
const suppressClick = event => {
  event.stopPropagation();
  event.preventDefault();
};
const dragStartBlocked = event => {
  if (event.button !== 0) return true;
  if (edgeAt(event)) return true;
  if (event.clientY > 46) return true;
  if (event.target.closest(".window-actions")) return true;
  if (event.target.closest("input, textarea, select")) return true;
  return false;
};
document.addEventListener("pointerdown", event => {
  if (dragStartBlocked(event)) return;
  dragState = { x: event.clientX, y: event.clientY, moved: false };
  sendWindowCommand("drag-start");
}, true);
document.addEventListener("pointermove", event => {
  if (!dragState) return;
  if (Math.abs(event.clientX - dragState.x) > 3 || Math.abs(event.clientY - dragState.y) > 3) dragState.moved = true;
  if (!dragState.moved) return;
  sendWindowCommand("drag-move");
}, true);
document.addEventListener("pointerup", () => {
  if (!dragState) return;
  const moved = dragState.moved;
  dragState = null;
  sendWindowCommand("drag-end");
  if (moved) document.addEventListener("click", suppressClick, { capture: true, once: true });
}, true);

const maximizeSvg = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M0 0v10h10V0H0zm9 9H1V1h8v8z" fill="currentColor"/></svg>';
const restoreSvg = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M2.1 0v2H0v8.1h8.2v-2h2V0H2.1zm5.1 9.2H1.1V3h6.1v6.2zm2-2.1h-1V2H3.1V1h6.1v6.1z" fill="currentColor"/></svg>';
function villifeSetMaximized(value) {
  const button = $("btn-max");
  if (!button) return;
  button.innerHTML = value ? restoreSvg : maximizeSvg;
  button.title = value ? "Свернуть в окно" : "Развернуть";
  document.body.classList.toggle("window-maximized", !!value);
}
window.villifeSetMaximized = villifeSetMaximized;

$("window-minimize").addEventListener("click", () => sendWindowCommand("minimize"));
$("window-maximize").addEventListener("click", () => {
  document.body.classList.toggle("window-maximized");
  sendWindowCommand("maximize");
});
$("window-close").addEventListener("click", () => sendWindowCommand("close"));
if ($("btn-min")) $("btn-min").addEventListener("click", () => sendWindowCommand("minimize"));
if ($("btn-max")) $("btn-max").addEventListener("click", () => {
  document.body.classList.toggle("window-maximized");
  sendWindowCommand("maximize");
});
if ($("btn-close")) $("btn-close").addEventListener("click", () => sendWindowCommand("close"));
if ($("btn-min") && !(window.chrome && window.chrome.webview)) $("btn-min").closest(".win11-controls").hidden = true;
$("window-fullscreen").addEventListener("click", toggleFullscreenMode);
if ($("pl-fullscreen")) $("pl-fullscreen").addEventListener("click", toggleFullscreenMode);
if ($("topbar-browse")) $("topbar-browse").addEventListener("click", () => showView("library"));

let fullscreenPanelWasOpen = false;

function toggleFullscreenMode() {
  const on = !document.body.classList.contains("fullscreen-on");
  if (on && document.body.classList.contains("mini-player")) toggleMiniPlayer(false);
  document.body.classList.toggle("fullscreen-on", on);
  sendWindowCommand("fullscreen");
  $("window-fullscreen").querySelector("span").textContent = ht(on ? "win_fullscreen_exit" : "win_fullscreen");
  if (on) enterFullscreenPlayer();
  else {
    document.body.classList.remove("window-maximized");
    leaveFullscreenPlayer();
  }
}

function enterFullscreenPlayer() {
  if (!$("view-settings").hidden) closeSettings(true);
  if (qIndex < 0 || !queue[qIndex]) return;
  fullscreenPanelWasOpen = $("pl-open-now-playing").getAttribute("aria-expanded") === "true";
  renderNowPlayingTrack(queue[qIndex]);
  setNowPlayingOpen(true);
  if (activeLyricsTrackId !== queue[qIndex].id) loadTrackLyrics(queue[qIndex]);
  updateActiveLyric(true);
  updateProgress();
}

function leaveFullscreenPlayer() {
  const keepOpen = fullscreenPanelWasOpen;
  fullscreenPanelWasOpen = false;
  if (!keepOpen) setNowPlayingOpen(false);
}
$("mini-player-toggle").addEventListener("click", () => toggleMiniPlayer());
$("mini-player-back").addEventListener("click", () => toggleMiniPlayer(false));
$("mini-player-play").addEventListener("click", togglePlay);
$("mini-player-prev").addEventListener("click", previousTrack);
$("mini-player-next").addEventListener("click", () => step(1));

document.querySelectorAll(".nav-item[data-view]").forEach(item => {
  item.addEventListener("click", () => showView(item.dataset.view));
});
$("brand-wave").addEventListener("click", () => openWave());
$("for-you-card").addEventListener("click", () => openWave());
$("home-hero-play").addEventListener("click", () => openWave());
$("home-cards").addEventListener("click", event => {
  const card = event.target.closest("[data-home-card]");
  if (!card) return;
  if (card.dataset.homeCard === "wave") openWave();
  else showView(card.dataset.homeCard);
});
$wave("wave-back").addEventListener("click", () => showView("search"));
$wave("wave-find-music").addEventListener("click", () => {
  showView("search");
  $("search-input").focus();
});
$wave("wave-play").addEventListener("click", togglePlay);
$wave("wave-prev").addEventListener("click", previousTrack);
$wave("wave-next").addEventListener("click", () => step(1));
$("pl-shuffle").addEventListener("click", toggleShuffle);
$("pl-repeat").addEventListener("click", cycleRepeatMode);

$("settings-close").addEventListener("click", () => closeSettings(true));
$("view-settings").addEventListener("click", event => {
  if (event.target === $("view-settings")) closeSettings(true);
});
document.addEventListener("keydown", event => {
  if (event.key === "F11") {
    event.preventDefault();
    toggleFullscreenMode();
    return;
  }
  if (event.key === "Escape" && !$("view-settings").hidden) closeSettings(true);
  if (!$("view-settings").hidden || !$("import-overlay").classList.contains("off")) return;
  const target = event.target;
  if (target && (target.isContentEditable || target.closest &&
      target.closest("input, textarea, select, button, a, [role='button']"))) return;
  vlHandleHotkey(event);
});

function normalizeSettingsSearch(value) {
  return value.toLocaleLowerCase().replace(/ё/g, "е").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function activateSettingsTab(tabId) {
  document.querySelectorAll(".settings-nav-item").forEach(item => {
    item.classList.toggle("active", item.dataset.settingsTab === tabId);
  });
  document.querySelectorAll(".settings-section").forEach(section => {
    section.classList.toggle("active", section.dataset.settingsPanel === tabId);
  });
  if (typeof vlOnTab === "function" && window.__settingsReady) vlOnTab(tabId);
}

function loadAccount() {
  try {
    const raw = localStorage.getItem("account");
    const value = raw ? JSON.parse(raw) : null;
    return value && typeof value === "object" ? value : null;
  } catch (error) {
    return null;
  }
}

function accountInitials(account) {
  const parts = String(account.name || account.username || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0].slice(0, 2)).toLocaleUpperCase();
}

function favoritesSubtitle(tracks) {
  const account = loadAccount();
  const name = account && (account.name || account.username) ? (account.name || account.username) : "";
  const avatar = account
    ? '<span class="favorites-owner-avatar">' + (account.photo
      ? '<img src="' + esc(account.photo) + '" alt="">'
      : esc(accountInitials(account))) + "</span>"
    : "";
  const total = tracks.reduce((sum, track) => sum + Number(track && track.duration || 0), 0);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const duration = hours
    ? hours + (lang === "en" ? " h " : " ч. ") + minutes + (lang === "en" ? " min" : " мин.")
    : minutes + (lang === "en" ? " min" : " мин.");
  return avatar + "<span>" + esc(name ? name + " · " : "") + esc(trackCountText(tracks.length)) + " · " + esc(duration) + "</span>";
}

function renderSettingsProfile() {
  const account = loadAccount();
  const name = account && (account.name || account.username) ? (account.name || account.username) : st("account_no_profile");
  const avatar = document.getElementById("settings-profile-avatar");
  if (!avatar) return;
  avatar.innerHTML = account && account.photo ? '<img src="' + esc(account.photo) + '" alt="">' : esc(account ? accountInitials(account) : "?");
  document.getElementById("settings-profile-name").textContent = name;
  document.getElementById("settings-profile-sub").textContent = account && account.email ? account.email : st("account_open");
  const total = lib.length;
  document.getElementById("settings-stats-count").textContent = trackCountText(total);
  document.getElementById("settings-stats-fill").style.width = Math.min(100, Math.round(favorites.length / Math.max(1, total) * 100)) + "%";
}

document.addEventListener("click", event => {
  if (event.target.closest("#settings-profile")) {
    closeSettings();
    showView("profile");
  }
});

function renderAccount() {
  const account = loadAccount();
  const name = account && (account.name || account.username) ? (account.name || account.username) : st("account_no_profile");
  const sub = account ? [account.username, account.email].filter(Boolean).join(" · ") : "";
  const initials = account ? accountInitials(account) : "?";
  $("account-avatar").textContent = initials;
  $("account-display-name").textContent = name;
  $("account-display-sub").textContent = sub;
  $("about-account-avatar").textContent = initials;
  $("about-account-name").textContent = name;
  $("about-account-email").textContent = account && account.email ? account.email : "";
  const sidebarAvatar = $("sidebar-profile-avatar");
  if (sidebarAvatar) {
    sidebarAvatar.innerHTML = account && account.photo
      ? '<img src="' + esc(account.photo) + '" alt="">'
      : esc(initials);
  }
  const sidebarName = $("sidebar-profile-name");
  if (sidebarName) sidebarName.textContent = name || (lang === "en" ? "Profile" : "Аккаунт");
  if (view === "profile") renderUserProfile();
  if (!account) return;
  $("account-name").value = account.name || "";
  $("account-username").value = account.username || "";
  $("account-birth").value = account.birthDate || "";
  $("account-email").value = account.email || "";
  if (account.provider) $("account-provider").value = account.provider;
}

function renderUserProfile() {
  const account = loadAccount();
  const words = lang === "en" ? {
    title: "Profile", edit: "Edit profile", settings: "Settings", more: "More actions", playlists: "Public playlists",
    top: "Your top artists this month", topSub: "Only you can see this", following: "Following",
    emptyPlaylists: "No public playlists yet",
    emptyTop: "Play a few tracks and your top artists will show up here",
    emptyFollowing: "Artists you like will appear here as you save their music",
    artist: "Artist", changePhoto: "Change photo", noProfile: "Your profile is ready when you are", signOut: "Sign out"
  } : {
    title: "Профиль", edit: "Редактировать профиль", settings: "Настройки", more: "Ещё действия", playlists: "Открытые плейлисты",
    top: "Топ исполнителей этого месяца", topSub: "Видны только тебе", following: "Уже подписаны",
    emptyPlaylists: "Открытых плейлистов пока нет",
    emptyTop: "Послушай треки — и здесь появятся твои исполнители",
    emptyFollowing: "Исполнители появятся здесь, когда ты добавишь их музыку в избранное",
    artist: "Исполнитель", changePhoto: "Сменить фото", noProfile: "Расскажи немного о себе", signOut: "Выйти из аккаунта"
  };
  const shownName = [account && account.name, account && account.username]
    .map(value => String(value || "").trim())
    .find(value => value && !value.includes("@"));
  const fallbackName = String(account && (account.email || account.username) || "").trim();
  const name = shownName || fallbackName.split("@")[0] || words.noProfile;
  const artists = favoriteArtists();
  const topArtists = topArtistsOfMonth();
  const initials = account ? accountInitials(account) : "?";
  const profileCount = (count, forms) => {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    const form = lastTwoDigits >= 11 && lastTwoDigits <= 14 ? forms[2] : lastDigit === 1 ? forms[0] : lastDigit >= 2 && lastDigit <= 4 ? forms[1] : forms[2];
    return count + " " + form;
  };
  const avatar = $("profile-view-avatar");
  const avatarHint = $("profile-avatar-hint");
  const image = account && account.photo ? '<img src="' + esc(account.photo) + '" alt="">' : "";
  avatar.innerHTML = image || '<span class="profile-avatar-initials">' + esc(initials) + "</span>";
  avatarHint.textContent = words.changePhoto;
  $("profile-view-kicker").textContent = words.title;
  $("profile-view-name").textContent = name;
  $("profile-view-meta").textContent = lang === "en"
    ? profileCount(savedPlaylists.length, ["public playlist", "public playlists", "public playlists"]) + " · " + profileCount(artists.length, ["follow", "follows", "follows"])
    : profileCount(savedPlaylists.length, ["открытый плейлист", "открытых плейлиста", "открытых плейлистов"]) + " · " + profileCount(artists.length, ["подписка", "подписки", "подписок"]);
  $("profile-edit").textContent = words.edit;
  $("profile-signout").textContent = words.signOut;
  $("profile-more").setAttribute("aria-label", words.more);
  $("profile-settings").setAttribute("aria-label", words.settings);
  $("profile-top-title").textContent = words.top;
  $("profile-top-sub").textContent = words.topSub;
  $("profile-playlists-title").textContent = words.playlists;
  $("profile-artists-title").textContent = words.following;
  $("profile-top-empty").textContent = words.emptyTop;
  $("profile-playlists-empty").textContent = words.emptyPlaylists;
  $("profile-artists-empty").textContent = words.emptyFollowing;

  const artistCard = (artist, index) => {
    const art = artist.track && artist.track.artwork
      ? '<img src="' + esc(artist.track.artwork) + '" alt="" loading="lazy" draggable="false">'
      : '<span class="profile-artist-initial">' + esc(artist.name.slice(0, 1).toLocaleUpperCase()) + "</span>";
    const endpoint = artist.artistId && artist.source !== "spotify"
      ? "/api/artist?id=" + encodeURIComponent(artist.artistId)
      : "/api/artist?name=" + encodeURIComponent(artist.name);
    const plays = artist.count > 1 && lang !== "en"
      ? profileCount(artist.count, ["прослушивание", "прослушивания", "прослушиваний"])
      : artist.count > 1 ? profileCount(artist.count, ["play", "plays", "plays"]) : words.artist;
    return '<button class="profile-artist" type="button" data-profile-artist="' + index + '" data-profile-artist-url="' + esc(endpoint) + '">' +
      '<span class="profile-artist-art">' + art + '</span><strong>' + esc(artist.name) + '</strong>' +
      '<small>' + esc(plays) + "</small></button>";
  };

  $("profile-top-artists").innerHTML = topArtists.map(artistCard).join("");
  $("profile-artists").innerHTML = artists.map(artistCard).join("");
  $("profile-playlists").innerHTML = savedPlaylists.map((playlist, index) => {
    const count = Array.isArray(playlist.tracks) ? playlist.tracks.length : 0;
    const owner = String(account && (account.name || account.username) || "").trim() || trackCountText(count);
    return '<button class="profile-playlist" type="button" data-profile-playlist="' + index + '">' +
      '<span class="profile-playlist-art">' + artHtml(playlist) + '</span>' +
      '<strong>' + esc(playlist.title || "") + '</strong>' +
      '<small>' + esc(owner) + "</small></button>";
  }).join("");
  $("profile-top-empty").hidden = topArtists.length > 0;
  $("profile-playlists-empty").hidden = savedPlaylists.length > 0;
  $("profile-artists-empty").hidden = artists.length > 0;
}

function openAccountSettings() {
  $("settings-search-input").value = "";
  showView("settings");
  activateSettingsTab("account");
  updateSettingsSearch();
  $("account-name").focus();
}

$("about-account-edit").addEventListener("click", openAccountSettings);

$("profile-edit").addEventListener("click", openAccountSettings);
$("profile-signout").addEventListener("click", () => villifeSignOut());
$("profile-settings").addEventListener("click", () => showView("settings"));
$("profile-avatar-trigger").addEventListener("click", () => $("profile-avatar-file").click());
$("profile-avatar-file").addEventListener("change", async event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 512 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const account = loadAccount() || {};
    account.photo = canvas.toDataURL("image/jpeg", 0.86);
    localStorage.setItem("account", JSON.stringify(account));
    renderAccount();
  } catch (error) {
    toast(lang === "en" ? "Could not open this image" : "Не удалось открыть это изображение");
  }
  event.target.value = "";
});

$("profile-playlists").addEventListener("click", event => {
  const card = event.target.closest("[data-profile-playlist]");
  if (card) openPlaylist(savedPlaylists[parseInt(card.dataset.profilePlaylist, 10)]);
});

$("profile-artists").addEventListener("click", event => {
  const card = event.target.closest("[data-profile-artist]");
  if (card) openArtist(card.dataset.profileArtistUrl);
});

$("profile-top-artists").addEventListener("click", event => {
  const card = event.target.closest("[data-profile-artist]");
  if (card) openArtist(card.dataset.profileArtistUrl);
});

const profileMenu = $("profile-menu");
const profileMenuToggle = $("profile-more");
profileMenuToggle.addEventListener("click", event => {
  event.stopPropagation();
  profileMenu.hidden = !profileMenu.hidden;
  profileMenuToggle.setAttribute("aria-expanded", String(!profileMenu.hidden));
});
document.addEventListener("click", event => {
  if (profileMenu.hidden || profileMenu.contains(event.target) || profileMenuToggle.contains(event.target)) return;
  profileMenu.hidden = true;
  profileMenuToggle.setAttribute("aria-expanded", "false");
});

$("account-save").addEventListener("click", () => {
  const previousAccount = loadAccount();
  const account = {
    name: $("account-name").value.trim(),
    username: $("account-username").value.trim(),
    birthDate: $("account-birth").value,
    provider: $("account-provider").value,
    email: $("account-email").value.trim(),
    photo: previousAccount && previousAccount.photo ? previousAccount.photo : ""
  };
  if (!account.name && !account.username && !account.email) {
    toast(st("account_empty"));
    return;
  }
  localStorage.setItem("account", JSON.stringify(account));
  renderAccount();
  toast(st("account_saved"));
});

$("account-clear").addEventListener("click", () => {
  localStorage.removeItem("account");
  $("account-name").value = "";
  $("account-username").value = "";
  $("account-birth").value = "";
  $("account-email").value = "";
  $("account-provider").value = "other";
  renderAccount();
  toast(st("account_cleared"));
});

function updateSettingsSearch() {
  const input = $("settings-search-input");
  if (!input) return;
  const query = normalizeSettingsSearch(input.value);
  const items = [...document.querySelectorAll(".settings-nav-item")];
  const sections = [...document.querySelectorAll(".settings-section")];
  const candidatesBySection = new Map();
  const matches = new Map();

  sections.forEach(section => {
    const navItem = items.find(item => item.dataset.settingsTab === section.dataset.settingsPanel);
    const navTitle = navItem?.innerText || "";
    const heading = section.querySelector("h2")?.innerText || "";
    const description = section.querySelector(":scope > .settings-description")?.innerText || "";
    const candidates = [...section.querySelectorAll(":scope > .settings-choice-row, :scope > .settings-block, :scope > .workshop, :scope > .theme-accent-section, :scope > .settings-actions, :scope > .settings-stats, :scope > .settings-row, :scope > .account-card, :scope > .account-field, :scope > .about-hero, :scope > .about-title, :scope > .about-intro, :scope > .about-details, :scope > .about-account")];
    const titleMatches = !query || normalizeSettingsSearch(`${navTitle} ${heading} ${description}`).includes(query);
    const matchingCandidates = candidates.filter(candidate => normalizeSettingsSearch(candidate.innerText).includes(query));
    candidatesBySection.set(section, candidates);
    matches.set(section.dataset.settingsPanel, { isMatch: !query || titleMatches || matchingCandidates.length > 0, titleMatches, matchingCandidates });
  });

  items.forEach(item => {
    item.hidden = Boolean(query) && !matches.get(item.dataset.settingsTab)?.isMatch;
  });

  const visibleTabs = items.filter(item => !item.hidden);
  const activeTab = items.find(item => item.classList.contains("active"))?.dataset.settingsTab;
  const selectedTab = visibleTabs.some(item => item.dataset.settingsTab === activeTab)
    ? activeTab
    : visibleTabs[0]?.dataset.settingsTab;

  if (selectedTab) activateSettingsTab(selectedTab);

  sections.forEach(section => {
    const result = matches.get(section.dataset.settingsPanel);
    const isSelected = section.dataset.settingsPanel === selectedTab;
    section.hidden = Boolean(query) && (!result?.isMatch || !isSelected);
    const candidates = candidatesBySection.get(section) || [];
    candidates.forEach(candidate => {
      candidate.hidden = Boolean(query) && isSelected && !result.titleMatches && !result.matchingCandidates.includes(candidate);
      if (!query) candidate.hidden = false;
    });
    if (!query) section.hidden = false;
  });

  $("settings-search-empty").hidden = !query || visibleTabs.length > 0;
}


$("settings-search-input").addEventListener("input", updateSettingsSearch);
$("settings-search-input").addEventListener("keydown", event => {
  if (event.key === "Escape" && event.currentTarget.value) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.value = "";
    updateSettingsSearch();
  }
});

document.querySelectorAll("[data-language-choice]").forEach(button => {
  button.addEventListener("click", () => {
    lang = button.dataset.languageChoice;
    localStorage.setItem("lang", lang);
    applyI18n();
    if ($("playlist-detail").style.display !== "none" && activePlaylist)
      renderPlaylistDetail(activePlaylist, activePlaylistTracks);
    else if (view === "library") renderLibrary();
    else if (view === "search") renderResults();
  });
});

document.querySelectorAll("[data-theme-choice]").forEach(button => {
  button.addEventListener("click", () => {
    localStorage.setItem("theme", button.dataset.themeChoice);
    applyTheme();
  });
});

document.querySelectorAll("[data-theme-accent-choice]").forEach(button => {
  button.addEventListener("click", () => {
    localStorage.setItem("accent", button.dataset.themeAccentChoice);
    applyTheme();
  });
});

(function initAccentPlus() {
  const btn = document.querySelector(".theme-accent-plus");
  if (!btn) return;
  const input = document.createElement("input");
  input.type = "color";
  input.value = vlGet("accent_custom");
  btn.appendChild(input);
  const paint = () => btn.style.setProperty("--custom-accent", input.value);
  paint();
  btn.addEventListener("click", event => { if (event.target !== input) input.click(); });
  input.addEventListener("click", event => event.stopPropagation());
  input.addEventListener("input", () => {
    paint();
    localStorage.setItem("accent", "custom");
    vlPut("accent_custom", input.value);
    applyTheme();
  });
})();

function hexToHsl(hex) {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex || "")) return null;
  const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, sat = 0;
  if (d) {
    sat = d / (1 - Math.abs(2 * l - 1));
    h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = Math.round(h * 60 + 360) % 360;
  }
  return h + " " + Math.round(sat * 100) + "% " + Math.round(l * 100) + "%";
}
function applyFavAccent() {
  const root = document.documentElement;
  const accent = localStorage.getItem("accent") || "default";
  let hsl = null;
  if (vlGet("fav_follow") !== "off") {
    if (accent === "custom") {
      const c = hexToHsl(vlGet("accent_custom"));
      if (c) { const p = c.split(" "); hsl = p[0] + " " + Math.max(60, parseInt(p[1])) + "% 50%"; }
    } else hsl = themeAccentColors[accent] || null;
  }
  root.style.setProperty("--fav-accent", hsl || "345 90% 45%");
}
function applyAccentNow() {
  const root = document.documentElement;
  const accent = localStorage.getItem("accent") || "default";
  const hsl = accent === "custom" ? hexToHsl(vlGet("accent_custom")) : (themeAccentColors[accent] || null);
  if (hsl) root.style.setProperty("--ring", hsl);
  else root.style.removeProperty("--ring");
  applyFavAccent();
  applyHeaderTint();
}
function applyHeaderTint() {
  const root = document.documentElement;
  const mode = vlGet("hdr_mode");
  if (mode === "custom") root.style.setProperty("--header-tint", vlGet("hdr_color"));
  else if (mode === "accent") {
    const accent = localStorage.getItem("accent") || "default";
    const hsl = accent === "custom" ? hexToHsl(vlGet("accent_custom")) : (themeAccentColors[accent] || "0 0% 60%");
    root.style.setProperty("--header-tint", "hsl(" + hsl + ")");
  } else root.style.removeProperty("--header-tint");
  root.style.setProperty("--hdr-amt", vlGet("hdr_amount") + "%");
}

if ($("sidebar-login")) {
  $("sidebar-login").addEventListener("click", () => {
    $("login-error").textContent = "";
    $("login-dialog").hidden = false;
    $("login-code").focus();
  });
}
$("login-cancel").addEventListener("click", () => {
  $("login-dialog").hidden = true;
  $("login-code").value = "";
});
$("login-open-site").addEventListener("click", () => sendWindowCommand("open-activate"));
$("login-submit").addEventListener("click", () => {
  const value = $("login-code").value.trim();
  if (!value.startsWith("VLF1-")) {
    $("login-error").textContent = "Неверный код. Скопируйте код с сайта.";
    return;
  }
  try {
    const base64 = value.slice(5).replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
    const json = decodeURIComponent(escape(atob(padded)));
    const profile = JSON.parse(json);
    if (!profile.name) throw new Error("empty");
    localStorage.setItem("account", JSON.stringify(profile));
    $("login-dialog").hidden = true;
    $("login-code").value = "";
    $("login-error").textContent = "";
    renderAccount();
    toast(lang === "en" ? "Signed in" : "Вы вошли в аккаунт");
  } catch (error) {
    $("login-error").textContent = "Не удалось прочитать код. Попробуйте ещё раз.";
  }
});

renderAccount();

$("settings-open-storage").addEventListener("click", () => sendWindowCommand("open-storage"));
$("settings-website").addEventListener("click", () => sendWindowCommand("website"));
$("settings-clear-cache").addEventListener("click", async () => {
  await clearVillifeCache();
  toast("Кэш очищен");
});
$("settings-clear-library").addEventListener("click", async () => {
  if (!(await openAppConfirm(st("settings_clear_confirm")))) return;
  lib = [];
  savedPlaylists = [];
  saveLib();
  savePlaylists();
  if (view === "library") showView("library");
  else if (view === "favorites") showView("favorites");
  else $("playlist-detail").style.display = "none";
  updateSettingsStats();
});

$("confirm-cancel").addEventListener("click", () => closeAppConfirm(false));
$("confirm-accept").addEventListener("click", () => closeAppConfirm(true));
$("confirm-overlay").addEventListener("pointerdown", event => {
  if (event.target === event.currentTarget) closeAppConfirm(false);
});

$("settings-volume").addEventListener("input", e => {
  setPlaybackMuted(false);
  setPlaybackVolume(parseFloat(e.target.value));
  $("settings-volume-value").value = Math.round(audio.volume * 100) + "%";
  $("pl-vol").value = String(audio.volume);
  $("settings-volume").style.setProperty("--value", Math.round(audio.volume * 100) + "%");
  $("pl-vol").style.setProperty("--value", Math.round(audio.volume * 100) + "%");
  localStorage.setItem("volume", String(audio.volume));
  updateMuteIcon();
});

$("settings-crossfade").addEventListener("change", e => {
  localStorage.setItem("crossfade", String(e.target.checked));
  if (!e.target.checked) cancelCrossfade();
  else if (qIndex >= 0 && !audio.paused) {
    ensureAudioGraph().catch(error => {
      console.error("Crossfade audio could not be initialized.", error);
      toast(t("playback_error"));
    });
  }
});

$("settings-autoplay").addEventListener("change", e => {
  localStorage.setItem("autoplay_next", String(e.target.checked));
});

$("settings-sleep-timer").addEventListener("change", e => {
  setSleepTimer(parseInt(e.target.value, 10) || 0);
});

$("settings-background-transparency").addEventListener("input", e => {
  const transparency = Math.min(100, Math.max(0, parseInt(e.target.value, 10) || 0));
  $("settings-background-transparency-value").value = transparency + "%";
  $("settings-background-transparency").style.setProperty("--value", transparency + "%");
  document.documentElement.style.setProperty("--ambient-artwork-opacity", String(1 - transparency / 100));
  localStorage.setItem("ambient_transparency", String(transparency));
});

$("settings-reduced-motion").addEventListener("change", e => {
  localStorage.setItem("reduced_motion", String(e.target.checked));
  document.documentElement.classList.toggle("reduced-motion", e.target.checked);
});

$("queue-list").addEventListener("click", event => {
  const removeButton = event.target.closest("[data-queue-remove]");
  if (removeButton) {
    event.stopPropagation();
    const index = parseInt(removeButton.dataset.queueRemove, 10);
    if (Number.isInteger(index) && index >= 0 && index < queue.length) {
      queue.splice(index, 1);
      if (index < qIndex) qIndex--;
      renderQueue();
      toast(ht("queue_removed"));
    }
    return;
  }
  const row = event.target.closest("[data-queue-track]");
  if (row) playAt(queue, parseInt(row.dataset.queueTrack, 10), undefined, true);
});

$("history-list").addEventListener("click", event => {
  const button = event.target.closest("[data-history-play]");
  const row = event.target.closest("[data-history-track]");
  const target = button || row;
  if (!target) return;
  const index = parseInt(target.dataset.historyPlay || target.dataset.historyTrack, 10);
  if (Number.isInteger(index)) playFromHistory(historyTracks[index]);
});

$("search-input").addEventListener("input", e => {
  const q = e.target.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    if ($("playlist-detail").style.display !== "none") closePlaylistDetail();
    if ($("artist-detail").style.display !== "none") closeArtist();
    if (view !== "search") showView("search");
    doSearch(q);
  }, 140);
});

$("discover-recent-list").addEventListener("click", event => {
  const button = event.target.closest("[data-discover-history]");
  if (!button) return;
  const index = parseInt(button.dataset.discoverHistory, 10);
  if (Number.isInteger(index) && historyTracks[index]) playFromHistory(historyTracks[index]);
});

$("results").addEventListener("click", e => {
  const artistLink = artistLinkFrom(e.target);
  if (artistLink) {
    e.stopPropagation();
    openArtistFromLink(artistLink);
    return;
  }
  const playBtn = e.target.closest("[data-play]");
  const favoriteBtn = e.target.closest("[data-favorite]");
  const notInterestedBtn = e.target.closest("[data-not-interested]");
  const queueBtn = e.target.closest("[data-queue-add]");
  const row = e.target.closest("[data-i]");
  if (favoriteBtn) {
    e.stopPropagation();
    toggleFavorite(results[parseInt(favoriteBtn.dataset.favorite, 10)]);
    return;
  }
  if (notInterestedBtn) {
    e.stopPropagation();
    toggleNotInterested(results[parseInt(notInterestedBtn.dataset.notInterested, 10)]);
    return;
  }
  if (queueBtn) {
    e.stopPropagation();
    addToQueue(results[parseInt(queueBtn.dataset.queueAdd, 10)]);
    return;
  }
  if (playBtn) {
    e.stopPropagation();
    playAt(results, parseInt(playBtn.dataset.play, 10), "search");
    return;
  }
  if (row) playAt(results, parseInt(row.dataset.i, 10), "search");
});

$("playlists").addEventListener("click", e => {
  if (suppressPlaylistClick) {
    e.preventDefault();
    e.stopPropagation();
    suppressPlaylistClick = false;
    return;
  }
  const saveButton = e.target.closest("[data-save-playlist]");
  if (saveButton) {
    e.preventDefault();
    e.stopPropagation();
    togglePlaylistSaved(playlists[parseInt(saveButton.dataset.savePlaylist, 10)]);
    return;
  }
  const artistLink = artistLinkFrom(e.target);
  if (artistLink) {
    e.stopPropagation();
    openArtistFromLink(artistLink);
    return;
  }
  const card = e.target.closest("[data-playlist]");
  if (card) openPlaylist(playlists[parseInt(card.dataset.playlist, 10)]);
});

let playlistDrag = null;
let suppressPlaylistClick = false;
const playlistScroller = $("playlists");
const playlistRail = $("playlist-rail");
let previousPlaylistScrollLeft = playlistScroller.scrollLeft;
let playlistFadeDirection = 0;

playlistScroller.addEventListener("dragstart", e => e.preventDefault());

function updatePlaylistEdges() {
  const maxScroll = playlistScroller.scrollWidth - playlistScroller.clientWidth;
  const scrollLeft = playlistScroller.scrollLeft;
  const delta = scrollLeft - previousPlaylistScrollLeft;
  if (Math.abs(delta) > 0.5) playlistFadeDirection = delta > 0 ? 1 : -1;
  previousPlaylistScrollLeft = scrollLeft;

  const noOverflow = maxScroll <= 1;
  const atStart = scrollLeft <= 1;
  const atEnd = scrollLeft >= maxScroll - 1;
  if (noOverflow || atStart || atEnd) playlistFadeDirection = 0;

  playlistRail.classList.toggle("no-overflow", noOverflow);
  playlistRail.classList.toggle("at-start", atStart);
  playlistRail.classList.toggle("at-end", atEnd);
  playlistRail.classList.toggle("show-left-fade", playlistFadeDirection === -1);
  playlistRail.classList.toggle("show-right-fade", playlistFadeDirection === 1);
}

playlistScroller.addEventListener("scroll", updatePlaylistEdges, { passive: true });
window.addEventListener("resize", updatePlaylistEdges);
if ("ResizeObserver" in window) {
  const playlistResizeObserver = new ResizeObserver(updatePlaylistEdges);
  playlistResizeObserver.observe(playlistScroller);
}

playlistScroller.addEventListener("wheel", e => {
  if (playlistScroller.scrollWidth <= playlistScroller.clientWidth ||
      Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  e.preventDefault();
  const delta = e.deltaY * (e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 :
    e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? playlistScroller.clientWidth : 1);
  playlistScroller.scrollBy({ left: delta, behavior: "smooth" });
}, { passive: false });

playlistScroller.addEventListener("pointerdown", e => {
  if (e.button !== 0 || playlistScroller.scrollWidth <= playlistScroller.clientWidth) return;
  const captureTarget = e.target.closest("[data-playlist]") || playlistScroller;
  playlistDrag = { x: e.clientX, scrollLeft: playlistScroller.scrollLeft, moved: false, captureTarget: captureTarget };
  captureTarget.setPointerCapture(e.pointerId);
});

playlistScroller.addEventListener("pointermove", e => {
  if (!playlistDrag) return;
  const distance = e.clientX - playlistDrag.x;
  if (Math.abs(distance) > 5) {
    playlistDrag.moved = true;
    playlistScroller.classList.add("dragging");
  }
  if (playlistDrag.moved) {
    playlistScroller.scrollLeft = playlistDrag.scrollLeft - distance;
    e.preventDefault();
  }
});

function finishPlaylistDrag(e) {
  if (!playlistDrag) return;
  if (playlistDrag.moved) suppressPlaylistClick = true;
  const captureTarget = playlistDrag.captureTarget;
  playlistDrag = null;
  playlistScroller.classList.remove("dragging");
  if (captureTarget.hasPointerCapture(e.pointerId))
    captureTarget.releasePointerCapture(e.pointerId);
  if (suppressPlaylistClick)
    setTimeout(() => { suppressPlaylistClick = false; }, 0);
}

playlistScroller.addEventListener("pointerup", finishPlaylistDrag);
playlistScroller.addEventListener("pointercancel", finishPlaylistDrag);

["results", "library", "favorites-list"].forEach(id => {
  const container = $(id);
  const animateFavorite = event => {
    const button = event.target.closest(".favorite-control");
    if (!button || (event.relatedTarget && button.contains(event.relatedTarget))) return;
    triggerFavoriteWarp(button);
  };
  container.addEventListener("pointerover", animateFavorite);
  container.addEventListener("focusin", animateFavorite);
});

$("library").addEventListener("click", e => {
  const artistLink = artistLinkFrom(e.target);
  if (artistLink) {
    e.stopPropagation();
    openArtistFromLink(artistLink);
    return;
  }
  const idChip = e.target.closest("[data-id]");
  if (idChip) {
    e.stopPropagation();
    navigator.clipboard.writeText(idChip.dataset.id).then(() => toast(t("copied")));
    return;
  }
  const favoriteBtn = e.target.closest("[data-favorite]");
  if (favoriteBtn) {
    e.stopPropagation();
    toggleFavorite(lib[parseInt(favoriteBtn.dataset.favorite, 10)]);
    renderLibrary();
    return;
  }
  const row = e.target.closest("[data-lib]");
  if (row) {
    playAt(lib, parseInt(row.dataset.lib, 10), "library");
  }
});

$("favorites-list").addEventListener("click", event => {
  const artistLink = artistLinkFrom(event.target);
  if (artistLink) {
    event.stopPropagation();
    openArtistFromLink(artistLink);
    return;
  }
  const removeButton = event.target.closest("[data-favorite-remove]");
  if (removeButton) {
    event.stopPropagation();
    toggleFavorite(favorites[parseInt(removeButton.dataset.favoriteRemove, 10)]);
    return;
  }
  const row = event.target.closest("[data-favorite-track]");
  if (row) {
    playAt(favorites, parseInt(row.dataset.favoriteTrack, 10), "favorites");
  }
});

$("favorites-play-all").addEventListener("click", () => {
  if (!favorites.length) return;
  openPlaylist({
    id: "villife-favorites",
    source: "local",
    type: "playlist",
    title: ht("favorites_liked"),
    tracks: favorites,
    isFavorites: true
  });
});

$("favorites-artists").addEventListener("click", event => {
  const link = artistLinkFrom(event.target);
  if (link) openArtistFromLink(link);
});

$("favorites-playlists").addEventListener("click", event => {
  const card = event.target.closest("[data-favorite-playlist]");
  if (card) openPlaylist(favoritePlaylistAt(parseInt(card.dataset.favoritePlaylist, 10)));
});

$("favorites-playlists").addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-favorite-playlist]");
  if (!card) return;
  event.preventDefault();
  openPlaylist(favoritePlaylistAt(parseInt(card.dataset.favoritePlaylist, 10)));
});

document.querySelectorAll("[data-favorites-tab]").forEach(button => {
  button.addEventListener("click", () => {
    favoritesPlaylistTab = button.dataset.favoritesTab;
    document.querySelectorAll("[data-favorites-tab]").forEach(tab => {
      const active = tab === button;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderFavoritePlaylists();
  });
});

document.querySelectorAll("[data-favorites-toggle]").forEach(button => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    const content = $(button.getAttribute("aria-controls"));
    if (content) content.hidden = expanded;
  });
});

$("favorites-find").addEventListener("click", () => showView("search"));

$("library-playlists").addEventListener("click", e => {
  const artistLink = artistLinkFrom(e.target);
  if (artistLink) {
    e.preventDefault();
    e.stopPropagation();
    openArtistFromLink(artistLink);
    return;
  }
  const renameButton = e.target.closest("[data-rename-playlist]");
  if (renameButton) {
    e.preventDefault();
    e.stopPropagation();
    beginPlaylistRename(parseInt(renameButton.dataset.renamePlaylist, 10));
    return;
  }
  if (e.target.closest(".saved-playlist-name-input")) return;
  const card = e.target.closest("[data-saved-playlist]");
  if (card) openPlaylist(savedPlaylists[parseInt(card.dataset.savedPlaylist, 10)]);
});

$("library-playlists").addEventListener("keydown", e => {
  if (e.target.closest("button, input")) return;
  if (artistLinkFrom(e.target)) return;
  const card = e.target.closest("[data-saved-playlist]");
  if (!card || (e.key !== "Enter" && e.key !== " ")) return;
  e.preventDefault();
  openPlaylist(savedPlaylists[parseInt(card.dataset.savedPlaylist, 10)]);
});

$("playlist-detail-list").addEventListener("click", e => {
  const favoriteButton = e.target.closest("[data-detail-favorite]");
  if (favoriteButton) {
    e.stopPropagation();
    toggleFavorite(activePlaylistTracks[parseInt(favoriteButton.dataset.detailFavorite, 10)]);
    return;
  }
  const artistLink = artistLinkFrom(e.target);
  if (artistLink) {
    e.stopPropagation();
    openArtistFromLink(artistLink);
    return;
  }
  const row = e.target.closest("[data-detail-track]");
  if (row) {
    playAt(activePlaylistTracks, parseInt(row.dataset.detailTrack, 10), "playlist");
  }
});

$("artist-list").addEventListener("click", e => {
  const artistLink = artistLinkFrom(e.target);
  if (artistLink) {
    e.stopPropagation();
    openArtistFromLink(artistLink);
    return;
  }
  const row = e.target.closest("[data-artist-track]");
  if (row) {
    playAt(activeArtistTracks, parseInt(row.dataset.artistTrack, 10), "artist");
  }
});

$("artist-back").addEventListener("click", closeArtist);
$("artist-play").addEventListener("click", () => {
  const index = activeArtistTracks.findIndex(track => trackSrc(track));
  if (index >= 0) playAt(activeArtistTracks, index, "artist");
});

$("detail-back").addEventListener("click", closePlaylistDetail);
$("detail-title-wrap").addEventListener("click", e => {
  if (e.target === $("detail-title-input") || !canRenameActivePlaylist()) return;
  beginDetailPlaylistRename();
});
$("detail-title-wrap").addEventListener("keydown", e => {
  if (!canRenameActivePlaylist() || e.target !== $("detail-title-wrap") ||
      (e.key !== "Enter" && e.key !== " ")) return;
  e.preventDefault();
  beginDetailPlaylistRename();
});
$("detail-title-input").addEventListener("click", e => e.stopPropagation());
$("detail-title-input").addEventListener("keydown", e => {
  e.stopPropagation();
  if (e.key === "Enter") {
    e.preventDefault();
    finishDetailPlaylistRename(true);
  } else if (e.key === "Escape") {
    e.preventDefault();
    finishDetailPlaylistRename(false);
  }
});
$("detail-title-input").addEventListener("blur", () => finishDetailPlaylistRename(true));
$("detail-play").addEventListener("click", () => {
  const index = activePlaylistTracks.findIndex(track => trackSrc(track) || track.source === "spotify");
  if (index >= 0) playAt(activePlaylistTracks, index, "playlist");
});

$("pl-id").addEventListener("click", () => {
  const id = $("pl-id").dataset.id;
  if (id) navigator.clipboard.writeText(id).then(() => toast(t("copied")));
});

$("pl-artist").addEventListener("click", e => {
  const artistLink = artistLinkFrom(e.target);
  if (!artistLink) return;
  e.stopPropagation();
  openArtistFromLink(artistLink);
});

if ($("import-close")) $("import-close").addEventListener("click", closeImport);
$("import-cancel").addEventListener("click", closeImport);
$("import-go").addEventListener("click", importTracks);
$("import-overlay").addEventListener("click", e => {
  if (e.target === $("import-overlay")) closeImport();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeImport();
  if ((e.key === "Enter" || e.key === " ") && e.target && e.target.closest) {
    const artistLink = artistLinkFrom(e.target);
    if (artistLink) {
      e.preventDefault();
      openArtistFromLink(artistLink);
    }
  }
});

$("pl-play").addEventListener("click", togglePlay);
$("np-play").addEventListener("click", togglePlay);
$("np-prev").addEventListener("click", previousTrack);
$("np-next").addEventListener("click", () => step(1));
$("np-shuffle").addEventListener("click", toggleShuffle);
$("np-repeat").addEventListener("click", cycleRepeatMode);
$("np-like").addEventListener("click", () => {
  if (qIndex < 0) return;
  toggleFavorite(queue[qIndex]);
  syncNowPlayingLike();
});
new MutationObserver(() => { $("np-icon").innerHTML = $("pl-icon").innerHTML; })
  .observe($("pl-icon"), { childList: true, subtree: true });
$("np-icon").innerHTML = $("pl-icon").innerHTML;
applyPlaybackModeLabels();
$("pl-prev").addEventListener("click", previousTrack);
$("pl-next").addEventListener("click", () => step(1));
$("pl-open-now-playing").addEventListener("click", openNowPlaying);
$("np-panel-lyrics-content").addEventListener("click", event => {
  const line = event.target instanceof Element ? event.target.closest(".lyrics-line[data-time]") : null;
  if (!line) return;
  const time = Number(line.dataset.time);
  if (!Number.isFinite(time)) return;
  seekAudio(time);
  updateActiveLyric(true);
});

let nowPlayingCloseTimer = null;
let nowPlayingOpenFrame = 0;

function updateLyricsToggleLabel() {
  const isOpen = $("pl-open-now-playing").getAttribute("aria-expanded") === "true";
  $("pl-open-now-playing").setAttribute("aria-label", lang === "en"
    ? (isOpen ? "Close lyrics" : "Open lyrics")
    : (isOpen ? "Закрыть текст песни" : "Открыть текст песни"));
}

function setNowPlayingOpen(isOpen) {
  const panel = $("now-playing-view");
  const toggle = $("pl-open-now-playing");
  clearTimeout(nowPlayingCloseTimer);
  if (nowPlayingOpenFrame) cancelAnimationFrame(nowPlayingOpenFrame);
  nowPlayingOpenFrame = 0;

  toggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("np-open", isOpen);
  updateLyricsToggleLabel();

  if (isOpen) {
    const wasClosing = panel.classList.contains("is-closing");
    panel.hidden = false;
    panel.setAttribute("aria-hidden", "false");
    if (wasClosing) {
      panel.classList.remove("is-closing");
      panel.classList.add("is-open");
      return;
    }

    panel.classList.add("is-opening");
    void panel.offsetWidth;
    panel.classList.remove("is-opening");
    nowPlayingOpenFrame = requestAnimationFrame(() => {
      nowPlayingOpenFrame = 0;
      panel.classList.add("is-open");
    });
    return;
  }

  panel.classList.remove("is-open");
  panel.classList.remove("is-opening");
  panel.classList.add("is-closing");
  panel.setAttribute("aria-hidden", "true");
  nowPlayingCloseTimer = setTimeout(() => {
    if (!panel.classList.contains("is-open")) {
      panel.hidden = true;
      panel.classList.remove("is-closing");
    }
    nowPlayingCloseTimer = null;
  }, document.documentElement.classList.contains("reduced-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 460);
}

function openNowPlaying() {
  if (qIndex < 0 || !queue[qIndex]) return;
  if ($("pl-open-now-playing").getAttribute("aria-expanded") === "true") {
    setNowPlayingOpen(false);
    return;
  }
  renderNowPlayingTrack(queue[qIndex]);
  setNowPlayingOpen(true);
  if (activeLyricsTrackId !== queue[qIndex].id) loadTrackLyrics(queue[qIndex]);
  updateActiveLyric(true);
}
$("now-playing-close").addEventListener("click", () => {
  if (document.body.classList.contains("fullscreen-on")) toggleFullscreenMode();
  else setNowPlayingOpen(false);
});

function previewSeekToPointer(e) {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
  const r = $("pl-bar").getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  seekPreviewTime = progress * audio.duration;
  updateProgress();
  $("pl-cur").textContent = fmt(seekPreviewTime);
}

function vlBarTip(e) {
  const tip = $("pl-tip");
  if (!tip || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
  const r = $("pl-bar").getBoundingClientRect();
  const k = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  tip.textContent = fmt(k * audio.duration);
  tip.style.left = (k * 100) + "%";
}
$("pl-bar").addEventListener("pointermove", vlBarTip);
$("pl-bar").addEventListener("pointerenter", vlBarTip);

let seeking = false;
let seekPreviewTime = null;
$("pl-bar").addEventListener("pointerdown", e => {
  if (e.button !== 0 || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
  e.preventDefault();
  seeking = true;
  $("pl-bar").classList.add("seeking");
  $("pl-bar").setPointerCapture(e.pointerId);
  previewSeekToPointer(e);
});
$("pl-bar").addEventListener("pointermove", e => {
  if (seeking) previewSeekToPointer(e);
});
$("pl-bar").addEventListener("pointerup", e => {
  if (!seeking) return;
  previewSeekToPointer(e);
  const seekTime = seekPreviewTime;
  seeking = false;
  $("pl-bar").classList.remove("seeking");
  seekPreviewTime = null;
  if (seekTime !== null) seekAudio(seekTime);
  updateProgress();
  $("pl-cur").textContent = fmt(audio.currentTime);
  if ($("pl-bar").hasPointerCapture(e.pointerId)) $("pl-bar").releasePointerCapture(e.pointerId);
});
$("pl-bar").addEventListener("pointercancel", e => {
  if (!seeking) return;
  seeking = false;
  $("pl-bar").classList.remove("seeking");
  seekPreviewTime = null;
  updateProgress();
  $("pl-cur").textContent = fmt(audio.currentTime);
  if ($("pl-bar").hasPointerCapture(e.pointerId)) $("pl-bar").releasePointerCapture(e.pointerId);
});
$("pl-bar").addEventListener("keydown", e => {
  if (!audio.duration) return;
  let time = audio.currentTime;
  if (e.key === "ArrowLeft") time -= 5;
  else if (e.key === "ArrowRight") time += 5;
  else if (e.key === "Home") time = 0;
  else if (e.key === "End") time = audio.duration;
  else return;
  e.preventDefault();
  seekAudio(Math.max(0, Math.min(audio.duration, time)));
  updateProgress();
});

$("np-bar").addEventListener("pointerdown", e => {
  if (e.button !== 0 || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
  e.preventDefault();
  const r = $("np-bar").getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  seekAudio(progress * audio.duration);
  updateProgress();
  $("pl-cur").textContent = fmt(audio.currentTime);
});

$("pl-vol").addEventListener("input", e => {
  setPlaybackMuted(false);
  setPlaybackVolume(parseFloat(e.target.value));
  $("settings-volume").value = String(audio.volume);
  $("settings-volume-value").value = Math.round(audio.volume * 100) + "%";
  $("pl-volume-value").textContent = Math.round(audio.volume * 100) + "%";
  localStorage.setItem("volume", String(audio.volume));
  updateMuteIcon();
});

$("pl-volume-toggle").addEventListener("click", () => {
  togglePlaybackMute();
});

$("pl-vol-group").addEventListener("wheel", e => {
  e.preventDefault();
  setPlaybackMuted(false);
  setPlaybackVolume(audio.volume + (e.deltaY < 0 ? 0.05 : -0.05));
  updateMuteIcon();
}, { passive: false });

document.addEventListener("keydown", e => {
  if (!$("confirm-overlay").hidden) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeAppConfirm(false);
      return;
    }
    if (e.key === "Tab") {
      const first = $("confirm-cancel");
      const last = $("confirm-accept");
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    return;
  }
  if (e.key === "Escape" && document.body.classList.contains("fullscreen-on") && $("view-settings").hidden) {
    toggleFullscreenMode();
    return;
  }
  if (e.key === "Escape" && !$("now-playing-view").hidden) {
    setNowPlayingOpen(false);
    return;
  }
  if (e.key === "Escape" && typeof fxPopoverOpen === "function" && fxPopoverOpen()) {
    setFxPopover(false, true);
  }
});

function updateMuteIcon() {
  const muted = audio.muted || audio.volume === 0;
  document.querySelector(".i-vol-trigger").style.display = muted ? "none" : "";
  document.querySelector(".i-mute-trigger").style.display = muted ? "" : "none";
  $("pl-volume-value").textContent = Math.round((audio.muted ? 0 : audio.volume) * 100) + "%";
}

function updateProgress() {
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  const displayedTime = seeking && seekPreviewTime !== null ? seekPreviewTime : audio.currentTime || 0;
  const current = Math.min(duration, Math.max(0, displayedTime));
  const percent = duration ? current / duration * 100 : 0;
  $wave("wave-progress-fill").style.width = percent + "%";
  $("pl-fill").style.width = percent + "%";
  if (document.body.classList.contains("fullscreen-on")) {
    $("np-fill").style.width = percent + "%";
    $("np-cur").textContent = fmt(current);
    $("np-dur").textContent = fmt(duration);
  }
  $("pl-bar").setAttribute("aria-valuemax", String(duration));
  $("pl-bar").setAttribute("aria-valuenow", String(current));
  $("pl-bar").setAttribute("aria-valuetext", fmt(current) + " / " + fmt(duration));
}

function bindAudioEvents(element) {
  const onActive = handler => event => {
    if (element === audio) handler(event);
  };
  element.addEventListener("play", onActive(renderPlayer));
  element.addEventListener("pause", onActive(renderPlayer));
  element.addEventListener("play", onActive(() => {
    if (mediaSession) mediaSession.playbackState = "playing";
    updateMediaPosition(true);
  }));
  element.addEventListener("pause", onActive(() => {
    if (mediaSession) mediaSession.playbackState = "paused";
    updateMediaPosition(true);
  }));
  element.addEventListener("loadedmetadata", onActive(() => {
    $("pl-bar").setAttribute("aria-valuemax", String(audio.duration || 0));
    $("pl-dur").textContent = fmt(audio.duration);
    updateProgress();
    updateMediaPosition(true);
    updateDiscordPresence();
  }));
  element.addEventListener("error", () => {
    if (element === audio) {
      if (recoverCrossfade(audio.error)) return;
      if (audio.error && audio.error.code === 1) return;
      console.error("Audio stream failed to load.", audio.error);
      toast(t("playback_error"));
      return;
    }
    if (element === standbyAudio && crossfadePending) {
      abortPendingCrossfade(element.error);
    }
  });
  element.addEventListener("timeupdate", onActive(() => {
    $("pl-cur").textContent = fmt(seeking && seekPreviewTime !== null ? seekPreviewTime : audio.currentTime);
    updateProgress();
    updateActiveLyric(false);
    updateMediaPosition(false);
    maybeCrossfadeAtTrackEnd();
  }));
  element.addEventListener("seeked", onActive(() => {
    updateActiveLyric(true);
    updateDiscordPresence();
  }));
  element.addEventListener("waiting", onActive(updateDiscordPresence));
  element.addEventListener("stalled", onActive(() => {
    if (element !== audio || window.__villifeHls || playbackStallTimer) return;
    playbackStallTimer = setTimeout(() => {
      playbackStallTimer = null;
      if (audio.paused || audio.readyState >= 3) return;
      const src = audio.dataset.src || audio.src;
      if (!src) return;
      const at = audio.currentTime;
      audio.src = src;
      audio.load();
      if (at > 0) audio.addEventListener("loadedmetadata", () => { try { audio.currentTime = at; } catch (error) {} }, { once: true });
      audio.play().catch(() => {});
    }, 8000);
  }));
  element.addEventListener("canplay", onActive(() => {
    if (playbackStallTimer) {
      clearTimeout(playbackStallTimer);
      playbackStallTimer = null;
    }
  }));
  element.addEventListener("playing", onActive(() => {
    if (element === audio) recordPlaybackReady();
    updateDiscordPresence();
    recordHistory(qIndex >= 0 ? queue[qIndex] : null);
  }));
  element.addEventListener("ended", onActive(() => {
    if (mediaSession) mediaSession.playbackState = "paused";
    updateActiveLyric(true);
    updateDiscordPresence();
    if (qIndex >= 0 && queue[qIndex]) recordWaveCompletion(queue[qIndex]);
    if (repeatMode !== "off" || $("settings-autoplay").checked) step(1, true);
  }));
}

requestAnimationFrame(lyricWordLoop);

const trackMenuEl = $("track-menu");
let menuTrack = null;

const menuIcons = {
  like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg>',
  dislike: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21l7.78-7.55 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/><path d="m4.5 4.5 15 15"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4"/><path d="M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12"/><path d="m7.5 11.5 4.5 4.5 4.5-4.5"/><path d="M5 20h14"/></svg>',
  queue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h11M4 11h11M4 16h6"/><path d="M18.5 13.5v6M15.5 16.5h6"/></svg>',
  playlist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 16.5V6l9-1.8v5.3"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M17.5 14.5v5M15 17h5"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4"/><path d="m8 8 4-4 4 4"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/></svg>',
  artist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="2.6"/><path d="M6.9 18.3a6 6 0 0 1 10.2 0"/></svg>',
  about: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16.5v-5M12 8h.01"/></svg>',
  caret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>'
};

const moreIconSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19" cy="12" r="1.75"/></svg>';

function trackMoreButton() {
  return '<button type="button" class="btn btn-ghost btn-icon btn-sm row-more" data-track-more aria-label="' +
    esc(ht("menu_more")) + '" title="' + esc(ht("menu_more")) + '">' + moreIconSvg + "</button>";
}

function trackFromMenuTarget(target) {
  if (!target || !target.closest) return null;
  const sources = [
    ["[data-i]", results],
    ["[data-lib]", lib],
    ["[data-favorite-track]", favorites],
    ["[data-queue-track]", queue],
    ["[data-history-track]", historyTracks],
    ["[data-detail-track]", activePlaylistTracks],
    ["[data-artist-track]", activeArtistTracks]
  ];
  for (const [selector, list] of sources) {
    const row = target.closest(selector);
    if (!row) continue;
    const index = parseInt(row.getAttribute(selector.slice(1, -1)), 10);
    if (Number.isInteger(index) && list[index]) return list[index];
  }
  return null;
}

function menuButton(action, label, icon, active, caret) {
  return '<button type="button" class="track-menu-item' + (active ? " is-active" : "") +
    '" data-menu="' + action + '" role="menuitem">' + icon + "<span>" + esc(label) + "</span>" +
    (caret ? '<span class="track-menu-caret">' + menuIcons.caret + "</span>" : "") + "</button>";
}

function menuSeparator() {
  return '<div class="track-menu-sep" role="separator"></div>';
}

function closeTrackMenu() {
  trackMenuEl.hidden = true;
  trackMenuEl.innerHTML = "";
  menuTrack = null;
}

function positionTrackMenu(x, y) {
  trackMenuEl.hidden = false;
  trackMenuEl.style.left = "0px";
  trackMenuEl.style.top = "0px";
  const rect = trackMenuEl.getBoundingClientRect();
  let left = x;
  let top = y;
  if (left + rect.width > window.innerWidth - 8) left = Math.max(8, x - rect.width);
  if (top + rect.height > window.innerHeight - 8) top = Math.max(8, y - rect.height);
  trackMenuEl.style.left = Math.max(8, left) + "px";
  trackMenuEl.style.top = Math.max(8, top) + "px";
  const group = trackMenuEl.querySelector(".track-menu-group");
  if (group && left + rect.width + 230 > window.innerWidth) group.classList.add("sub-left");
}

function openTrackMenu(x, y, track) {
  menuTrack = track;
  const liked = isFavorite(track);
  const disliked = isNotInterested(track);
  const playlistItems = savedPlaylists.length
    ? savedPlaylists.map((playlist, index) =>
        '<button type="button" class="track-menu-item" data-menu-playlist="' + index + '" role="menuitem"><span>' +
        esc(playlist.title || t("playlist")) + "</span></button>").join("")
    : '<button type="button" class="track-menu-item" disabled role="menuitem"><span>' +
      esc(ht("menu_no_playlists")) + "</span></button>";
  trackMenuEl.innerHTML =
    menuButton("like", liked ? ht("search_favorite_remove") : ht("menu_like"), menuIcons.like, liked) +
    menuButton("dislike", disliked ? ht("track_interested_again") : ht("menu_dislike"), menuIcons.dislike, disliked) +
    menuSeparator() +
    menuButton("wave", ht("menu_wave"), menuIcons.wave) +
    menuButton("next", ht("menu_play_next"), menuIcons.next) +
    menuButton("end", ht("menu_queue_end"), menuIcons.queue) +
    menuSeparator() +
    '<div class="track-menu-group">' +
      menuButton("playlist", ht("menu_add_playlist"), menuIcons.playlist, false, true) +
      '<div class="track-menu-sub" role="menu">' + playlistItems + "</div>" +
    "</div>" +
    menuButton("share", ht("menu_share"), menuIcons.share) +
    menuButton("artist", ht("menu_artist"), menuIcons.artist) +
    menuButton("about", ht("menu_about"), menuIcons.about);
  positionTrackMenu(x, y);
}

function playNextInQueue(track) {
  if (!track) return;
  const existing = queue.findIndex((queued, index) => index > qIndex && sameTrack(queued, track));
  if (existing >= 0) queue.splice(existing, 1);
  if (qIndex >= 0) queue.splice(qIndex + 1, 0, track);
  else queue.push(track);
  if (view === "queue") renderQueue();
  updateSection();
  toast(ht("queue_added"));
}

function addToQueueEnd(track) {
  if (!track) return;
  if (queue.some((queued, index) => index > qIndex && sameTrack(queued, track))) return;
  queue.push(track);
  if (view === "queue") renderQueue();
  updateSection();
  toast(ht("queue_added"));
}

function addTrackToPlaylist(playlist, track) {
  if (!playlist || !track) return;
  if (!Array.isArray(playlist.tracks)) playlist.tracks = [];
  if (playlist.tracks.some(item => sameTrack(item, track))) {
    toast(ht("menu_playlist_exists"));
    return;
  }
  if (vlGet("add_to_playlist") === "start") playlist.tracks.unshift(track);
  else playlist.tracks.push(track);
  savePlaylists();
  toast(ht("menu_playlist_added"));
  if (activePlaylist && samePlaylistIdentity(activePlaylist, playlist)) {
    activePlaylistTracks = playlist.tracks;
    renderPlaylistDetail(activePlaylist, activePlaylistTracks);
  }
}

const SHARE_ORIGIN = "https://web.villife.org";
const SHARE_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function shareHash(text, length) {
  let out = "";
  let round = 1;
  while (out.length < length) {
    let a = 0xdeadbeef ^ Math.imul(round, 2654435761);
    let b = 0x41c6ce57 ^ Math.imul(round, 1597334677);
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      a = Math.imul(a ^ code, 2654435761);
      b = Math.imul(b ^ code, 1597334677);
    }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    let value = (a ^ b) >>> 0;
    for (let i = 0; i < 5 && out.length < length; i++) {
      out += SHARE_ALPHABET[value % SHARE_ALPHABET.length];
      value = Math.floor(value / SHARE_ALPHABET.length);
    }
    round++;
  }
  return out;
}

function trackShareId(track) {
  const key = track.id ? String(track.id) : (track.title || "") + "|" + (track.artist || "");
  return shareHash("t|" + (track.source || "") + "|" + key, 23);
}

function trackShareData(track) {
  const data = { t: track.title || "", a: track.artist || "" };
  if (track.artwork && /^https?:\/\//.test(track.artwork)) data.c = track.artwork;
  if (track.duration) data.d = Math.round(Number(track.duration)) || 0;
  if (track.source) data.s = track.source;
  if (track.id) data.i = String(track.id);
  if (track.album) data.al = String(track.album);
  const bytes = unescape(encodeURIComponent(JSON.stringify(data)));
  return btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function trackShareLink(track) {
  if (!track) return "";
  return SHARE_ORIGIN + "/track/" + trackShareId(track) + "#d=" + trackShareData(track);
}

function likedShareId() {
  let id = "";
  try { id = localStorage.getItem("vl_liked_share_id") || ""; } catch (error) {}
  if (!/^lk\.[0-9a-f-]{36}$/.test(id)) {
    const uuid = window.crypto && crypto.randomUUID
      ? crypto.randomUUID()
      : "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
    id = "lk." + uuid;
    try { localStorage.setItem("vl_liked_share_id", id); } catch (error) {}
  }
  return id;
}

function playlistShareLink(playlist) {
  if (!playlist) return "";
  if (playlist.isFavorites) return SHARE_ORIGIN + "/playlists/" + likedShareId();
  return SHARE_ORIGIN + "/playlists/h" + shareHash("p|" + (playlist.source || "") + "|" + (playlist.id || playlist.title || ""), 24);
}

function copyShareLink(link) {
  if (!link) return;
  navigator.clipboard.writeText(link)
    .then(() => toast(ht("menu_share_copied")))
    .catch(() => {});
}

function shareTrack(track) {
  copyShareLink(trackShareLink(track));
}

function openTrackArtist(track) {
  if (!track) return;
  const names = Array.isArray(track.artistNames) && track.artistNames.length
    ? track.artistNames
    : String(track.artist || "").split(",").map(name => name.trim()).filter(Boolean);
  if (track.artistId && track.source !== "spotify") {
    openArtist("/api/artist?id=" + encodeURIComponent(track.artistId));
    return;
  }
  if (names[0]) {
    openArtist("/api/artist?name=" + encodeURIComponent(names[0]));
    return;
  }
  toast(t("artist_error"));
}

function openTrackInfo(track) {
  if (!track) return;
  $("track-info-heading").textContent = ht("menu_about");
  $("track-info-sub").textContent = (track.title || "") + (track.artist ? " — " + track.artist : "");
  $("track-info-duration-label").textContent = ht("menu_duration");
  $("track-info-duration").textContent = fmt(track.duration);
  $("track-info-source-label").textContent = ht("menu_source");
  $("track-info-source").textContent = track.source === "spotify" ? "Spotify" : "SoundCloud";
  $("track-info-id").textContent = track.id || "";
  $("track-info-copy").textContent = ht("menu_copy_id");
  $("track-info-overlay").classList.remove("off");
  $("track-info-close").focus();
}

function closeTrackInfo() {
  $("track-info-overlay").classList.add("off");
}

document.addEventListener("contextmenu", event => {
  if (event.target.closest && event.target.closest("#track-menu")) {
    event.preventDefault();
    return;
  }
  const track = trackFromMenuTarget(event.target);
  if (!track) {
    closeTrackMenu();
    return;
  }
  event.preventDefault();
  openTrackMenu(event.clientX, event.clientY, track);
});

document.addEventListener("click", event => {
  const more = event.target.closest && event.target.closest("[data-track-more]");
  if (!more) return;
  event.preventDefault();
  event.stopPropagation();
  const track = trackFromMenuTarget(more);
  if (!track) return;
  const rect = more.getBoundingClientRect();
  openTrackMenu(rect.right, rect.bottom, track);
}, true);

trackMenuEl.addEventListener("click", event => {
  const playlistButton = event.target.closest("[data-menu-playlist]");
  if (playlistButton) {
    const playlist = savedPlaylists[parseInt(playlistButton.dataset.menuPlaylist, 10)];
    const track = menuTrack;
    closeTrackMenu();
    addTrackToPlaylist(playlist, track);
    return;
  }
  const button = event.target.closest("[data-menu]");
  if (!button || !button.dataset.menu || !menuTrack) return;
  const action = button.dataset.menu;
  if (action === "playlist") {
    button.parentElement.classList.toggle("is-open");
    return;
  }
  const track = menuTrack;
  closeTrackMenu();
  if (action === "like") toggleFavorite(track);
  else if (action === "dislike") toggleNotInterested(track);
  else if (action === "wave") {
  if (vlGet("taste_source") === "taste") {
    const requestId = ++playbackRequestId;
    getJson("/api/taste/recommendations").then(data => {
      if (requestId !== playbackRequestId) return;
      const list = (Array.isArray(data) ? data : []).filter(item => item && trackSrc(item) && !isNotInterested(item));
      const pick = list.find(item => !sameTrack(item, track)) || list[0];
      if (!pick) return;
      const index = queue.findIndex(item => sameTrack(item, pick));
      if (index >= 0) playAt(queue, index);
      else {
        const next = queue.concat(pick);
        playAt(next, next.length - 1);
      }
    }).catch(error => {
      console.error("Wave recommendations failed.", error);
    });
    return;
  }
  openWave(track);
}
  else if (action === "next") playNextInQueue(track);
  else if (action === "end") addToQueueEnd(track);
  else if (action === "share") shareTrack(track);
  else if (action === "artist") openTrackArtist(track);
  else if (action === "about") openTrackInfo(track);
});

document.addEventListener("pointerdown", event => {
  if (!trackMenuEl.hidden && !event.target.closest("#track-menu")) closeTrackMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !trackMenuEl.hidden) closeTrackMenu();
});
window.addEventListener("blur", closeTrackMenu);
document.addEventListener("scroll", () => {
  if (!trackMenuEl.hidden) closeTrackMenu();
}, true);

$("track-info-close").addEventListener("click", closeTrackInfo);
$("track-info-overlay").addEventListener("click", event => {
  if (event.target === $("track-info-overlay")) closeTrackInfo();
});
$("track-info-copy").addEventListener("click", () => {
  const id = $("track-info-id").textContent;
  if (id) navigator.clipboard.writeText(id).then(() => toast(t("copied"))).catch(() => {});
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !$("track-info-overlay").classList.contains("off")) closeTrackInfo();
});

const VL_DEFAULTS = {
  normalize: "off", mono: "off", muffle: "off", output: "", add_to_playlist: "end", power_save: "off", font: "brand",
  history: "on", sync: "on", profile_top: "on", profile_playlists: "on", toasts: "on", track_toast: "off",
  discord: "on", title_track: "off", pl_bar: "normal", pl_time: "on", pl_cover: "m", restore: "none",
  mini_opacity: "100", mini_size: "normal", mini_nav: "on", custom_css: "", global_keys: "on", auto_update: "on", taste_source: "taste",
  ui_scale: "100", ui_weight: "400", ui_radius: "10", popup_blur: "24", scrollbars: "off", fs_bg: "on", fs_bg_blur: "54", fs_bg_bright: "72", fs_bg_speed: "54", hdr_mode: "off", hdr_color: "#c88050", hdr_amount: "55", accent_custom: "#8b5cf6", grad_amount: "100", fav_follow: "on", glass: "off", compact: "off", track_art: "on", track_art_shape: "round", track_art_size: "44", track_title_size: "14", track_dur: "on", track_hover: "soft", track_playing_accent: "off", track_dividers: "off", track_gap: "0", home_hero: "on", det_op: "55", det_blur: "64", det_h: "440", det_cover: "150", det_radius: "12", app_bg: "black", vignette: "off", motion: "normal", toast_pos: "top", tile_w: "208", pl_art_radius: "10"
};
try {
  if (localStorage.getItem("vl_taste_migrated") !== "1") {
    localStorage.setItem("vl_taste_migrated", "1");
    const storedTaste = localStorage.getItem("vl_s_taste_source");
    if (storedTaste === null || storedTaste === "soundcloud") localStorage.setItem("vl_s_taste_source", "taste");
  }
} catch (error) {}
const L = value => (value && typeof value === "object") ? (value[lang === "en" ? "en" : "ru"] || value.ru) : value;

function vlGet(key) {
  try {
    const value = localStorage.getItem("vl_s_" + key);
    return value === null ? VL_DEFAULTS[key] : value;
  } catch (error) {
    return undefined;
  }
}
function vlPut(key, value) {
  try { localStorage.setItem("vl_s_" + key, String(value)); } catch (error) {}
  vlApply(key);
}

const VL_ICONS = {
  dot: '<path d="M14.25 12C14.25 11.0335 15.0335 10.25 16 10.25C16.9665 10.25 17.75 11.0335 17.75 12C17.75 12.9665 16.9665 13.75 16 13.75C15.0335 13.75 14.25 12.9665 14.25 12Z"/><path d="M8 13.75C8.9665 13.75 9.75 12.9665 9.75 12C9.75 11.0335 8.9665 10.25 8 10.25C7.0335 10.25 6.25 11.0335 6.25 12C6.25 12.9665 7.0335 13.75 8 13.75Z"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM13.2609 13.75C12.9375 13.2449 12.75 12.6443 12.75 12C12.75 10.2051 14.2051 8.75 16 8.75C17.7949 8.75 19.25 10.2051 19.25 12C19.25 13.7949 17.7949 15.25 16 15.25H8C6.20507 15.25 4.75 13.7949 4.75 12C4.75 10.2051 6.20507 8.75 8 8.75C9.79493 8.75 11.25 10.2051 11.25 12C11.25 12.6443 11.0625 13.2449 10.7391 13.75H13.2609Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  person: '<path d="M12 13C15.866 13 19 14.7909 19 17C19 19.2091 15.866 21 12 21C8.13401 21 5 19.2091 5 17C5 14.7909 8.13401 13 12 13Z"/><path d="M12 2C14.2091 2 16 3.79086 16 6C16 8.20914 14.2091 10 12 10C9.79086 10 8 8.20914 8 6C8 3.79086 9.79086 2 12 2Z"/>',
  lock: '<path d="M5.25 10.0546V8C5.25 4.27208 8.27208 1.25 12 1.25C15.7279 1.25 18.75 4.27208 18.75 8V10.0546C19.8648 10.1379 20.5907 10.348 21.1213 10.8787C22 11.7574 22 13.1716 22 16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H8C5.17157 22 3.75736 22 2.87868 21.1213C2 20.2426 2 18.8284 2 16C2 13.1716 2 11.7574 2.87868 10.8787C3.40931 10.348 4.13525 10.1379 5.25 10.0546ZM6.75 8C6.75 5.10051 9.10051 2.75 12 2.75C14.8995 2.75 17.25 5.10051 17.25 8V10.0036C16.867 10 16.4515 10 16 10H8C7.54849 10 7.13301 10 6.75 10.0036V8Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  shield: '<path d="M3.37752 5.08241C3 5.62028 3 7.21907 3 10.4167V11.9914C3 17.6294 7.23896 20.3655 9.89856 21.5273C10.62 21.8424 10.9807 22 12 22C13.0193 22 13.38 21.8424 14.1014 21.5273C16.761 20.3655 21 17.6294 21 11.9914V10.4167C21 7.21907 21 5.62028 20.6225 5.08241C20.245 4.54454 18.7417 4.02996 15.7351 3.00079L15.1623 2.80472C13.595 2.26824 12.8114 2 12 2C11.1886 2 10.405 2.26824 8.83772 2.80472L8.26491 3.00079C5.25832 4.02996 3.75503 4.54454 3.37752 5.08241ZM15.0595 10.4995C15.3353 10.1905 15.3085 9.71642 14.9995 9.44055C14.6905 9.16467 14.2164 9.19151 13.9405 9.50049L10.9286 12.8739L10.0595 11.9005C9.78358 11.5915 9.30947 11.5647 9.00049 11.8405C8.69151 12.1164 8.66467 12.5905 8.94055 12.8995L10.3691 14.4995C10.5114 14.6589 10.7149 14.75 10.9286 14.75C11.1422 14.75 11.3457 14.6589 11.488 14.4995L15.0595 10.4995Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  chart: '<path d="M17.2929 2.29289C17 2.58579 17 3.05719 17 4V17C17 17.9428 17 18.4142 17.2929 18.7071C17.5858 19 18.0572 19 19 19C19.9428 19 20.4142 19 20.7071 18.7071C21 18.4142 21 17.9428 21 17V4C21 3.05719 21 2.58579 20.7071 2.29289C20.4142 2 19.9428 2 19 2C18.0572 2 17.5858 2 17.2929 2.29289Z"/><path d="M10 7C10 6.05719 10 5.58579 10.2929 5.29289C10.5858 5 11.0572 5 12 5C12.9428 5 13.4142 5 13.7071 5.29289C14 5.58579 14 6.05719 14 7V17C14 17.9428 14 18.4142 13.7071 18.7071C13.4142 19 12.9428 19 12 19C11.0572 19 10.5858 19 10.2929 18.7071C10 18.4142 10 17.9428 10 17V7Z"/><path d="M3.29289 9.29289C3 9.58579 3 10.0572 3 11V17C3 17.9428 3 18.4142 3.29289 18.7071C3.58579 19 4.05719 19 5 19C5.94281 19 6.41421 19 6.70711 18.7071C7 18.4142 7 17.9428 7 17V11C7 10.0572 7 9.58579 6.70711 9.29289C6.41421 9 5.94281 9 5 9C4.05719 9 3.58579 9 3.29289 9.29289Z"/><path d="M3 21.25C2.58579 21.25 2.25 21.5858 2.25 22C2.25 22.4142 2.58579 22.75 3 22.75H21C21.4142 22.75 21.75 22.4142 21.75 22C21.75 21.5858 21.4142 21.25 21 21.25H3Z"/>',
  bell: '<path d="M8.35179 20.2418C9.19288 21.311 10.5142 22 12 22C13.4858 22 14.8071 21.311 15.6482 20.2418C13.2264 20.57 10.7736 20.57 8.35179 20.2418Z"/><path d="M18.7491 9V9.7041C18.7491 10.5491 18.9903 11.3752 19.4422 12.0782L20.5496 13.8012C21.5612 15.3749 20.789 17.5139 19.0296 18.0116C14.4273 19.3134 9.57274 19.3134 4.97036 18.0116C3.21105 17.5139 2.43882 15.3749 3.45036 13.8012L4.5578 12.0782C5.00972 11.3752 5.25087 10.5491 5.25087 9.7041V9C5.25087 5.13401 8.27256 2 12 2C15.7274 2 18.7491 5.13401 18.7491 9Z"/>',
  gear: '<path d="M14.2788 2.15224C13.9085 2 13.439 2 12.5 2C11.561 2 11.0915 2 10.7212 2.15224C10.2274 2.35523 9.83509 2.74458 9.63056 3.23463C9.53719 3.45834 9.50065 3.7185 9.48635 4.09799C9.46534 4.65568 9.17716 5.17189 8.69017 5.45093C8.20318 5.72996 7.60864 5.71954 7.11149 5.45876C6.77318 5.2813 6.52789 5.18262 6.28599 5.15102C5.75609 5.08178 5.22018 5.22429 4.79616 5.5472C4.47814 5.78938 4.24339 6.1929 3.7739 6.99993C3.30441 7.80697 3.06967 8.21048 3.01735 8.60491C2.94758 9.1308 3.09118 9.66266 3.41655 10.0835C3.56506 10.2756 3.77377 10.437 4.0977 10.639C4.57391 10.936 4.88032 11.4419 4.88029 12C4.88026 12.5581 4.57386 13.0639 4.0977 13.3608C3.77372 13.5629 3.56497 13.7244 3.41645 13.9165C3.09108 14.3373 2.94749 14.8691 3.01725 15.395C3.06957 15.7894 3.30432 16.193 3.7738 17C4.24329 17.807 4.47804 18.2106 4.79606 18.4527C5.22008 18.7756 5.75599 18.9181 6.28589 18.8489C6.52778 18.8173 6.77305 18.7186 7.11133 18.5412C7.60852 18.2804 8.2031 18.27 8.69012 18.549C9.17714 18.8281 9.46533 19.3443 9.48635 19.9021C9.50065 20.2815 9.53719 20.5417 9.63056 20.7654C9.83509 21.2554 10.2274 21.6448 10.7212 21.8478C11.0915 22 11.561 22 12.5 22C13.439 22 13.9085 22 14.2788 21.8478C14.7726 21.6448 15.1649 21.2554 15.3694 20.7654C15.4628 20.5417 15.4994 20.2815 15.5137 19.902C15.5347 19.3443 15.8228 18.8281 16.3098 18.549C16.7968 18.2699 17.3914 18.2804 17.8886 18.5412C18.2269 18.7186 18.4721 18.8172 18.714 18.8488C19.2439 18.9181 19.7798 18.7756 20.2038 18.4527C20.5219 18.2105 20.7566 17.807 21.2261 16.9999C21.6956 16.1929 21.9303 15.7894 21.9827 15.395C22.0524 14.8691 21.9088 14.3372 21.5835 13.9164C21.4349 13.7243 21.2262 13.5628 20.9022 13.3608C20.4261 13.0639 20.1197 12.558 20.1197 11.9999C20.1197 11.4418 20.4261 10.9361 20.9022 10.6392C21.2263 10.4371 21.435 10.2757 21.5836 10.0835C21.9089 9.66273 22.0525 9.13087 21.9828 8.60497C21.9304 8.21055 21.6957 7.80703 21.2262 7C20.7567 6.19297 20.522 5.78945 20.2039 5.54727C19.7799 5.22436 19.244 5.08185 18.7141 5.15109C18.4722 5.18269 18.2269 5.28136 17.8887 5.4588C17.3915 5.71959 16.7969 5.73002 16.3099 5.45096C15.8229 5.17191 15.5347 4.65566 15.5136 4.09794C15.4993 3.71848 15.4628 3.45833 15.3694 3.23463C15.1649 2.74458 14.7726 2.35523 14.2788 2.15224ZM12.5 15C14.1695 15 15.5228 13.6569 15.5228 12C15.5228 10.3431 14.1695 9 12.5 9C10.8305 9 9.47716 10.3431 9.47716 12C9.47716 13.6569 10.8305 15 12.5 15Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  audio: '<path d="M9.64844 6.19164C11.9868 4.54764 13.1563 3.72547 14.1377 4.08227C14.3259 4.15074 14.5082 4.2504 14.6709 4.37231C15.5192 5.00819 15.584 6.48716 15.7129 9.44555C15.7606 10.541 15.793 11.4787 15.793 12.0002C15.793 12.5218 15.7606 13.4594 15.7129 14.5549C15.584 17.5133 15.5192 18.9923 14.6709 19.6282C14.5082 19.7501 14.3259 19.8497 14.1377 19.9182C13.1563 20.275 11.9868 19.4528 9.64844 17.8088C9.05567 17.3921 8.75916 17.1838 8.42871 17.0627C8.36014 17.0376 8.29091 17.0146 8.2207 16.9954C7.88238 16.9025 7.52711 16.9026 6.81738 16.9026C4.83047 16.9026 3.83649 16.9029 3.08398 16.2678C2.94663 16.1519 2.78259 15.9801 2.6709 15.8362C2.05918 15.0477 2.04026 14.1264 2.00293 12.2844C2.00097 12.1878 2 12.0929 2 12.0002C2 11.9076 2.00097 11.8127 2.00293 11.7161C2.04026 9.87406 2.05918 8.95276 2.6709 8.1643C2.78259 8.02038 2.94663 7.84862 3.08398 7.73266C3.83649 7.09753 4.83047 7.09789 6.81738 7.09789C7.52711 7.09789 7.88238 7.098 8.2207 7.00512C8.29091 6.98584 8.36014 6.96285 8.42871 6.93774C8.75916 6.81667 9.05567 6.6084 9.64844 6.19164Z"/><path d="M19.2744 5.42406C19.5925 5.15898 20.0658 5.2018 20.3311 5.51977L19.8369 5.93188C20.3264 5.524 20.332 5.52077 20.332 5.52074L20.3369 5.5266C20.339 5.52917 20.341 5.53294 20.3438 5.53637C20.3494 5.54342 20.357 5.55207 20.3652 5.56274C20.3819 5.58427 20.4037 5.61322 20.4297 5.64965C20.4819 5.72277 20.5519 5.82636 20.6328 5.96117C20.7947 6.23097 21.0014 6.62684 21.2051 7.15649C21.6132 8.21784 22.0049 9.80904 22.0049 12.0002C22.0049 14.1914 21.6132 15.7826 21.2051 16.844C21.0014 17.3736 20.7947 17.7695 20.6328 18.0393C20.5519 18.1741 20.4819 18.2777 20.4297 18.3508C20.4037 18.3873 20.3819 18.4162 20.3652 18.4377C20.357 18.4484 20.3494 18.457 20.3438 18.4641C20.341 18.4675 20.339 18.4713 20.3369 18.4739L20.332 18.4788C20.3308 18.4779 20.3046 18.4584 19.7549 18.0002L20.3311 18.4807C20.0659 18.7987 19.5926 18.8415 19.2744 18.5764C18.9762 18.3277 18.9201 17.8963 19.1328 17.5813L19.1748 17.5256L19.1758 17.5237L19.1777 17.5217L19.1787 17.5198C19.1841 17.5128 19.1944 17.4991 19.209 17.4788C19.2387 17.4371 19.2861 17.3671 19.3457 17.2678C19.4651 17.0689 19.6335 16.7511 19.8047 16.3059C20.1465 15.4173 20.5049 14.0086 20.5049 12.0002C20.5049 9.99187 20.1465 8.58319 19.8047 7.69457C19.6335 7.2494 19.4651 6.93158 19.3457 6.73266C19.2861 6.6334 19.2387 6.56336 19.209 6.52172L19.1787 6.48071L19.1328 6.41918C18.9201 6.10411 18.9762 5.67273 19.2744 5.42406Z"/><path d="M17.7568 8.41625C18.0897 8.21905 18.5103 8.34655 18.6953 8.70141V8.70336L18.6963 8.70434L18.6982 8.70727L18.7012 8.7141L18.71 8.73266C18.7166 8.74638 18.725 8.7635 18.7344 8.78442C18.7532 8.8266 18.7776 8.88418 18.8047 8.95629C18.8588 9.10056 18.9254 9.30584 18.9902 9.57543C19.1201 10.1156 19.2412 10.9122 19.2412 12.0002C19.2412 13.0886 19.1201 13.8858 18.9902 14.426C18.9254 14.6958 18.8588 14.9009 18.8047 15.0452C18.7777 15.1172 18.7532 15.1739 18.7344 15.2161C18.725 15.2371 18.7166 15.255 18.71 15.2688L18.7012 15.2864L18.6982 15.2932L18.6963 15.2961L18.6953 15.2981C18.6924 15.2966 18.6521 15.2736 18.0918 14.9416L18.6953 15.2981C18.5103 15.6531 18.0898 15.7824 17.7568 15.5852C17.4268 15.3896 17.3062 14.9475 17.4844 14.594L17.4893 14.5842C17.4955 14.5701 17.5075 14.5419 17.5234 14.4993C17.5555 14.4137 17.6042 14.2689 17.6543 14.0608C17.7543 13.645 17.8623 12.9707 17.8623 12.0002C17.8623 11.0302 17.7542 10.3565 17.6543 9.94067C17.6042 9.73252 17.5555 9.5877 17.5234 9.50219C17.5074 9.45954 17.4956 9.43138 17.4893 9.41723L17.4844 9.40746C17.3062 9.05402 17.4269 8.61191 17.7568 8.41625Z"/>',
  storage: '<path d="M20 18C20 20.2091 16.4183 22 12 22C7.58172 22 4 20.2091 4 18V13.974C4.50221 14.5906 5.21495 15.1029 6.00774 15.4992C7.58004 16.2854 9.69967 16.75 12 16.75C14.3003 16.75 16.42 16.2854 17.9923 15.4992C18.7851 15.1029 19.4978 14.5906 20 13.974V18Z"/><path d="M12 10.75C14.3003 10.75 16.42 10.2854 17.9923 9.49925C18.7851 9.10285 19.4978 8.59059 20 7.97397V12C20 12.5 18.2143 13.5911 17.3214 14.1576C15.9983 14.8192 14.118 15.25 12 15.25C9.88205 15.25 8.00168 14.8192 6.67856 14.1576C5.5 13.5683 4 12.5 4 12V7.97397C4.50221 8.59059 5.21495 9.10285 6.00774 9.49925C7.58004 10.2854 9.69967 10.75 12 10.75Z"/><path d="M17.3214 8.15761C15.9983 8.81917 14.118 9.25 12 9.25C9.88205 9.25 8.00168 8.81917 6.67856 8.15761C6.16384 7.95596 5.00637 7.31492 4.2015 6.27935C4.06454 6.10313 4.00576 5.87853 4.03988 5.65798C4.06283 5.50969 4.0948 5.35695 4.13578 5.26226C4.82815 3.40554 8.0858 2 12 2C15.9142 2 19.1718 3.40554 19.8642 5.26226C19.9052 5.35695 19.9372 5.50969 19.9601 5.65798C19.9942 5.87853 19.9355 6.10313 19.7985 6.27935C18.9936 7.31492 17.8362 7.95596 17.3214 8.15761Z"/>',
  plug: '<path d="M1.25 9C1.25 5.27208 4.27208 2.25 8 2.25H12C15.7279 2.25 18.75 5.27208 18.75 9C18.75 12.7279 15.7279 15.75 12 15.75H10C9.58579 15.75 9.25 15.4142 9.25 15C9.25 14.5858 9.58579 14.25 10 14.25H12C14.8995 14.25 17.25 11.8995 17.25 9C17.25 6.10051 14.8995 3.75 12 3.75H8C5.10051 3.75 2.75 6.10051 2.75 9C2.75 10.3451 3.25487 11.5705 4.08664 12.4998C4.36288 12.8085 4.33662 13.2826 4.02797 13.5589C3.71933 13.8351 3.24518 13.8088 2.96894 13.5002C1.90054 12.3065 1.25 10.7283 1.25 9ZM12 9.75C9.10051 9.75 6.75 12.1005 6.75 15C6.75 17.8995 9.10051 20.25 12 20.25H16C18.8995 20.25 21.25 17.8995 21.25 15C21.25 13.6549 20.7451 12.4295 19.9134 11.5002C19.6371 11.1915 19.6634 10.7174 19.972 10.4411C20.2807 10.1649 20.7548 10.1912 21.0311 10.4998C22.0995 11.6935 22.75 13.2717 22.75 15C22.75 18.7279 19.7279 21.75 16 21.75H12C8.27208 21.75 5.25 18.7279 5.25 15C5.25 11.2721 8.27208 8.25 12 8.25H14C14.4142 8.25 14.75 8.58579 14.75 9C14.75 9.41421 14.4142 9.75 14 9.75H12Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  keyboard: '<path d="M8 5H16C18.8284 5 20.2426 5 21.1213 5.87868C22 6.75736 22 8.17157 22 11V13C22 15.8284 22 17.2426 21.1213 18.1213C20.2426 19 18.8284 19 16 19H8C5.17157 19 3.75736 19 2.87868 18.1213C2 17.2426 2 15.8284 2 13V11C2 8.17157 2 6.75736 2.87868 5.87868C3.75736 5 5.17157 5 8 5ZM6 10C6.55228 10 7 9.55228 7 9C7 8.44772 6.55228 8 6 8C5.44772 8 5 8.44772 5 9C5 9.55228 5.44772 10 6 10ZM6 13C6.55228 13 7 12.5523 7 12C7 11.4477 6.55228 11 6 11C5.44772 11 5 11.4477 5 12C5 12.5523 5.44772 13 6 13ZM9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12C8 12.5523 8.44772 13 9 13ZM9 10C9.55228 10 10 9.55228 10 9C10 8.44772 9.55228 8 9 8C8.44772 8 8 8.44772 8 9C8 9.55228 8.44772 10 9 10ZM12 10C12.5523 10 13 9.55228 13 9C13 8.44772 12.5523 8 12 8C11.4477 8 11 8.44772 11 9C11 9.55228 11.4477 10 12 10ZM12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13ZM15 10C15.5523 10 16 9.55228 16 9C16 8.44772 15.5523 8 15 8C14.4477 8 14 8.44772 14 9C14 9.55228 14.4477 10 15 10ZM15 13C15.5523 13 16 12.5523 16 12C16 11.4477 15.5523 11 15 11C14.4477 11 14 11.4477 14 12C14 12.5523 14.4477 13 15 13ZM18 10C18.5523 10 19 9.55228 19 9C19 8.44772 18.5523 8 18 8C17.4477 8 17 8.44772 17 9C17 9.55228 17.4477 10 18 10ZM18 13C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11C17.4477 11 17 11.4477 17 12C17 12.5523 17.4477 13 18 13ZM17.75 16C17.75 16.4142 17.4142 16.75 17 16.75H7C6.58579 16.75 6.25 16.4142 6.25 16C6.25 15.5858 6.58579 15.25 7 15.25H17C17.4142 15.25 17.75 15.5858 17.75 16Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  import: '<path d="M15.5303 10.4697C15.2374 10.1768 14.7626 10.1768 14.4697 10.4697L12.75 12.1893V4C12.75 3.58579 12.4142 3.25 12 3.25C11.5858 3.25 11.25 3.58579 11.25 4L11.25 12.1893L9.53033 10.4697C9.23744 10.1768 8.76256 10.1768 8.46967 10.4697C8.17678 10.7626 8.17678 11.2374 8.46967 11.5303L11.4697 14.5303C11.7626 14.8232 12.2374 14.8232 12.5303 14.5303L15.5303 11.5303C15.8232 11.2374 15.8232 10.7626 15.5303 10.4697Z" fill-rule="evenodd" clip-rule="evenodd"/><path d="M17.7476 12C17.2996 12 16.9077 12.2742 16.591 12.591L13.591 15.591C12.7123 16.4697 11.2877 16.4697 10.409 15.591L7.40901 12.591C7.09226 12.2742 6.70041 12 6.25245 12H4C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12H17.7476Z"/>',
  info: '<path d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM12 17.75C12.4142 17.75 12.75 17.4142 12.75 17V11C12.75 10.5858 12.4142 10.25 12 10.25C11.5858 10.25 11.25 10.5858 11.25 11V17C11.25 17.4142 11.5858 17.75 12 17.75ZM12 7C12.5523 7 13 7.44772 13 8C13 8.55228 12.5523 9 12 9C11.4477 9 11 8.55228 11 8C11 7.44772 11.4477 7 12 7Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  look: '<path d="M10 6V18C10 19.4001 10 20.1002 9.72752 20.635C9.48783 21.1054 9.10538 21.4878 8.63498 21.7275C8.1002 22 7.40013 22 6 22C4.59987 22 3.8998 22 3.36502 21.7275C2.89462 21.4878 2.51217 21.1054 2.27248 20.635C2 20.1002 2 19.4001 2 18V6C2 4.59987 2 3.8998 2.27248 3.36502C2.51217 2.89462 2.89462 2.51217 3.36502 2.27248C3.8998 2 4.59987 2 6 2C7.40013 2 8.1002 2 8.63498 2.27248C9.10538 2.51217 9.48783 2.89462 9.72752 3.36502C10 3.8998 10 4.59987 10 6ZM7 19.75C7.41421 19.75 7.75 19.4142 7.75 19C7.75 18.5858 7.41421 18.25 7 18.25H5C4.58579 18.25 4.25 18.5858 4.25 19C4.25 19.4142 4.58579 19.75 5 19.75H7Z" fill-rule="evenodd" clip-rule="evenodd"/><path d="M19.0599 10.6144L13.2219 16.704C12.492 17.4653 12.1271 17.8459 11.8135 17.7199C11.5 17.5939 11.5 17.0666 11.5 16.0119L11.5 7.7738C11.5012 7.11381 11.7633 6.48107 12.2291 6.01357L13.2839 4.95882L13.7141 4.62987C14.7183 3.86212 15.2204 3.47825 15.7673 3.3603C16.2175 3.26322 16.6857 3.29236 17.1204 3.4445C17.6484 3.62934 18.099 4.0725 19.0003 4.95883C19.9999 5.95839 20.4997 6.45818 20.685 7.03056C20.843 7.51871 20.847 8.04366 20.6964 8.53417C20.5199 9.10931 20.0332 9.61101 19.0599 10.6144Z"/><path d="M12.7897 22H17.8994C19.2995 22 19.9996 22 20.5344 21.7275C21.0048 21.4878 21.3872 21.1054 21.6269 20.635C21.8994 20.1002 21.8994 19.4001 21.8994 18C21.8994 16.5999 21.8994 15.8998 21.6269 15.365C21.3872 14.8946 21.0048 14.5122 20.5344 14.2725C19.9996 14 19.2995 14 17.8994 14H17.6797L11.878 19.798C11.636 20.0399 11.5 20.3391 11.5 20.6813C11.5 21.3936 12.0774 22 12.7897 22Z"/>',
  player: '<path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM10.6935 15.8458L15.4137 13.059C16.1954 12.5974 16.1954 11.4026 15.4137 10.941L10.6935 8.15419C9.93371 7.70561 9 8.28947 9 9.21316V14.7868C9 15.7105 9.93371 16.2944 10.6935 15.8458Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  mini: '<path d="M2.95491 5.06107C2 6.3754 2 8.25027 2 12C2 15.7497 2 17.6246 2.95491 18.9389C3.26331 19.3634 3.6366 19.7367 4.06107 20.0451C5.3754 21 7.25027 21 11 21H13C16.7497 21 18.6246 21 19.9389 20.0451C20.3634 19.7367 20.7367 19.3634 21.0451 18.9389C22 17.6246 22 15.7497 22 12C22 8.25027 22 6.3754 21.0451 5.06107C20.7367 4.6366 20.3634 4.26331 19.9389 3.95491C18.6246 3 16.7497 3 13 3H11C7.25027 3 5.3754 3 4.06107 3.95491C3.6366 4.26331 3.26331 4.6366 2.95491 5.06107ZM11.174 12.4404C11 12.8692 11 13.4128 11 14.5C11 15.5872 11 16.1308 11.174 16.5596C11.406 17.1313 11.8509 17.5856 12.411 17.8224C12.8311 18 13.3636 18 14.4286 18H15.5714C16.6364 18 17.1689 18 17.589 17.8224C18.1491 17.5856 18.594 17.1313 18.826 16.5596C19 16.1308 19 15.5872 19 14.5C19 13.4128 19 12.8692 18.826 12.4404C18.594 11.8687 18.1491 11.4144 17.589 11.1776C17.1689 11 16.6364 11 15.5714 11H14.4286C13.3636 11 12.8311 11 12.411 11.1776C11.8509 11.4144 11.406 11.8687 11.174 12.4404Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  brush: '<path d="M10 6V18C10 19.4001 10 20.1002 9.72752 20.635C9.48783 21.1054 9.10538 21.4878 8.63498 21.7275C8.1002 22 7.40013 22 6 22C4.59987 22 3.8998 22 3.36502 21.7275C2.89462 21.4878 2.51217 21.1054 2.27248 20.635C2 20.1002 2 19.4001 2 18V6C2 4.59987 2 3.8998 2.27248 3.36502C2.51217 2.89462 2.89462 2.51217 3.36502 2.27248C3.8998 2 4.59987 2 6 2C7.40013 2 8.1002 2 8.63498 2.27248C9.10538 2.51217 9.48783 2.89462 9.72752 3.36502C10 3.8998 10 4.59987 10 6ZM7 19.75C7.41421 19.75 7.75 19.4142 7.75 19C7.75 18.5858 7.41421 18.25 7 18.25H5C4.58579 18.25 4.25 18.5858 4.25 19C4.25 19.4142 4.58579 19.75 5 19.75H7Z" fill-rule="evenodd" clip-rule="evenodd"/><path d="M19.0599 10.6144L13.2219 16.704C12.492 17.4653 12.1271 17.8459 11.8135 17.7199C11.5 17.5939 11.5 17.0666 11.5 16.0119L11.5 7.7738C11.5012 7.11381 11.7633 6.48107 12.2291 6.01357L13.2839 4.95882L13.7141 4.62987C14.7183 3.86212 15.2204 3.47825 15.7673 3.3603C16.2175 3.26322 16.6857 3.29236 17.1204 3.4445C17.6484 3.62934 18.099 4.0725 19.0003 4.95883C19.9999 5.95839 20.4997 6.45818 20.685 7.03056C20.843 7.51871 20.847 8.04366 20.6964 8.53417C20.5199 9.10931 20.0332 9.61101 19.0599 10.6144Z"/><path d="M12.7897 22H17.8994C19.2995 22 19.9996 22 20.5344 21.7275C21.0048 21.4878 21.3872 21.1054 21.6269 20.635C21.8994 20.1002 21.8994 19.4001 21.8994 18C21.8994 16.5999 21.8994 15.8998 21.6269 15.365C21.3872 14.8946 21.0048 14.5122 20.5344 14.2725C19.9996 14 19.2995 14 17.8994 14H17.6797L11.878 19.798C11.636 20.0399 11.5 20.3391 11.5 20.6813C11.5 21.3936 12.0774 22 12.7897 22Z"/>',
  workshop: '<path d="M17.5777 4.43152L15.5777 3.38197C13.8221 2.46066 12.9443 2 12 2C11.0557 2 10.1779 2.46066 8.42229 3.38197L8.10057 3.5508L17.0236 8.64967L21.0403 6.64132C20.3941 5.90949 19.3515 5.36234 17.5777 4.43152Z"/><path d="M21.7484 7.96434L17.75 9.96353V13C17.75 13.4142 17.4142 13.75 17 13.75C16.5858 13.75 16.25 13.4142 16.25 13V10.7135L12.75 12.4635V21.904C13.4679 21.7252 14.2848 21.2965 15.5777 20.618L17.5777 19.5685C19.7294 18.4393 20.8052 17.8748 21.4026 16.8603C22 15.8458 22 14.5833 22 12.0585V11.9415C22 10.0489 22 8.86557 21.7484 7.96434Z"/><path d="M11.25 21.904V12.4635L2.25164 7.96434C2 8.86557 2 10.0489 2 11.9415V12.0585C2 14.5833 2 15.8458 2.5974 16.8603C3.19479 17.8748 4.27062 18.4393 6.42228 19.5685L8.42229 20.618C9.71524 21.2965 10.5321 21.7252 11.25 21.904Z"/><path d="M2.95969 6.64132L12 11.1615L15.4112 9.4559L6.52456 4.37785L6.42229 4.43152C4.64855 5.36234 3.6059 5.90949 2.95969 6.64132Z"/>',
  clock: '<path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12 7.25C11.5858 7.25 11.25 7.58579 11.25 8V12C11.25 12.1989 11.3291 12.3896 11.4697 12.5303L13.9697 15.0303C14.2626 15.3232 14.7374 15.3232 15.0303 15.0303C15.3232 14.7374 15.3232 14.2626 15.0303 13.9697L12.75 11.6895V8C12.75 7.58579 12.4142 7.25 12 7.25Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  sliders: '<path d="M9.25 14C10.9069 14 12.25 15.3431 12.25 17C12.25 18.6569 10.9069 20 9.25 20C7.59315 20 6.25 18.6569 6.25 17C6.25 15.3431 7.59315 14 9.25 14Z"/><path d="M14.25 4C12.5931 4 11.25 5.34315 11.25 7C11.25 8.65685 12.5931 10 14.25 10C15.9069 10 17.25 8.65685 17.25 7C17.25 5.34315 15.9069 4 14.25 4Z"/><path d="M8.75 6.20852C9.16421 6.20852 9.5 6.54431 9.5 6.95852C9.5 7.37273 9.16421 7.70852 8.75 7.70852L1.75 7.70852C1.33579 7.70852 1 7.37273 1 6.95852C1 6.54431 1.33579 6.20852 1.75 6.20852H8.75Z"/><path d="M14.75 16.2085C14.3358 16.2085 14 16.5443 14 16.9585C14 17.3727 14.3358 17.7085 14.75 17.7085H21.75C22.1642 17.7085 22.5 17.3727 22.5 16.9585C22.5 16.5443 22.1642 16.2085 21.75 16.2085H14.75Z"/><path d="M1 16.9585C1 16.5443 1.33579 16.2085 1.75 16.2085H3.75C4.16421 16.2085 4.5 16.5443 4.5 16.9585C4.5 17.3727 4.16421 17.7085 3.75 17.7085H1.75C1.33579 17.7085 1 17.3727 1 16.9585Z"/><path d="M21.75 6.20852C22.1642 6.20852 22.5 6.54431 22.5 6.95852C22.5 7.37273 22.1642 7.70852 21.75 7.70852L19.75 7.70852C19.3358 7.70852 19 7.37273 19 6.95852C19 6.54431 19.3358 6.20852 19.75 6.20852H21.75Z"/>',
  trash: '<path d="M3 6.52381C3 6.12932 3.32671 5.80952 3.72973 5.80952H8.51787C8.52437 4.9683 8.61554 3.81504 9.45037 3.01668C10.1074 2.38839 11.0081 2 12 2C12.9919 2 13.8926 2.38839 14.5496 3.01668C15.3844 3.81504 15.4756 4.9683 15.4821 5.80952H20.2703C20.6733 5.80952 21 6.12932 21 6.52381C21 6.9183 20.6733 7.2381 20.2703 7.2381H3.72973C3.32671 7.2381 3 6.9183 3 6.52381Z"/><path d="M11.5956 22H12.4044C15.1871 22 16.5785 22 17.4831 21.1141C18.3878 20.2281 18.4803 18.7749 18.6654 15.8685L18.9321 11.6806C19.0326 10.1036 19.0828 9.31511 18.6289 8.81545C18.1751 8.31579 17.4087 8.31579 15.876 8.31579H8.12404C6.59127 8.31579 5.82488 8.31579 5.37105 8.81545C4.91722 9.31511 4.96744 10.1036 5.06788 11.6806L5.33459 15.8685C5.5197 18.7749 5.61225 20.2281 6.51689 21.1141C7.42153 22 8.81289 22 11.5956 22ZM10.2463 12.1885C10.2051 11.7546 9.83753 11.4381 9.42537 11.4815C9.01321 11.5249 8.71251 11.9117 8.75372 12.3456L9.25372 17.6087C9.29494 18.0426 9.66247 18.3591 10.0746 18.3157C10.4868 18.2724 10.7875 17.8855 10.7463 17.4516L10.2463 12.1885ZM14.5746 11.4815C14.9868 11.5249 15.2875 11.9117 15.2463 12.3456L14.7463 17.6087C14.7051 18.0426 14.3375 18.3591 13.9254 18.3157C13.5132 18.2724 13.2125 17.8855 13.2537 17.4516L13.7537 12.1885C13.7949 11.7546 14.1625 11.4381 14.5746 11.4815Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  sync: '<path d="M12.0789 2.25C7.28537 2.25 3.34474 5.913 2.96052 10.5833H1.99999C1.69611 10.5833 1.42226 10.7667 1.30652 11.0477C1.19078 11.3287 1.25603 11.6517 1.47175 11.8657L3.15156 13.5324C3.44397 13.8225 3.91564 13.8225 4.20805 13.5324L5.88786 11.8657C6.10358 11.6517 6.16883 11.3287 6.05309 11.0477C5.93735 10.7667 5.6635 10.5833 5.35961 10.5833H4.46677C4.84649 6.75167 8.10476 3.75 12.0789 3.75C14.8484 3.75 17.2727 5.20845 18.6156 7.39279C18.8325 7.74565 19.2944 7.85585 19.6473 7.63892C20.0001 7.42199 20.1103 6.96007 19.8934 6.60721C18.287 3.99427 15.3873 2.25 12.0789 2.25Z"/><path d="M20.8411 10.4666C20.5489 10.1778 20.0788 10.1778 19.7867 10.4666L18.1004 12.1333C17.8841 12.3471 17.8183 12.6703 17.9339 12.9517C18.0495 13.233 18.3235 13.4167 18.6277 13.4167H19.5268C19.1455 17.2462 15.8759 20.25 11.8827 20.25C9.10023 20.25 6.66583 18.7903 5.31793 16.6061C5.10039 16.2536 4.6383 16.1442 4.2858 16.3618C3.93331 16.5793 3.8239 17.0414 4.04143 17.3939C5.65404 20.007 8.56403 21.75 11.8827 21.75C16.6906 21.75 20.6474 18.0892 21.0331 13.4167H22.0001C22.3043 13.4167 22.5783 13.233 22.6939 12.9517C22.8094 12.6703 22.7437 12.3471 22.5273 12.1333L20.8411 10.4666Z"/>',
  eye: '<path d="M12 4C16.1819 4 19.0285 6.49933 20.7256 8.7041C21.5755 9.80824 22 10.3607 22 12C22 13.6393 21.5755 14.1918 20.7256 15.2959C19.0285 17.5007 16.1819 20 12 20C7.81811 20 4.97149 17.5007 3.27441 15.2959C2.42453 14.1918 2 13.6393 2 12C2 10.3607 2.42453 9.80824 3.27441 8.7041C4.97149 6.49933 7.81811 4 12 4ZM12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  music: '<path d="M10.0909 11.9629L19.3636 8.63087V14.1707C18.8126 13.8538 18.1574 13.67 17.4545 13.67C15.4964 13.67 13.9091 15.096 13.9091 16.855C13.9091 18.614 15.4964 20.04 17.4545 20.04C19.4126 20.04 21 18.614 21 16.855C21 16.855 21 16.8551 21 16.855L21 7.49236C21 6.37238 21 5.4331 20.9123 4.68472C20.8999 4.57895 20.8852 4.4738 20.869 4.37569C20.7845 3.86441 20.6352 3.38745 20.347 2.98917C20.2028 2.79002 20.024 2.61055 19.8012 2.45628C19.7594 2.42736 19.716 2.39932 19.6711 2.3722L19.6621 2.36679C18.8906 1.90553 18.0233 1.93852 17.1298 2.14305C16.2657 2.34086 15.1944 2.74368 13.8808 3.23763L11.5963 4.09656C10.9806 4.32806 10.4589 4.52419 10.0494 4.72734C9.61376 4.94348 9.23849 5.1984 8.95707 5.57828C8.67564 5.95817 8.55876 6.36756 8.50501 6.81203C8.4545 7.22978 8.45452 7.7378 8.45455 8.33743V16.1307C7.90347 15.8138 7.24835 15.63 6.54545 15.63C4.58735 15.63 3 17.056 3 18.815C3 20.574 4.58735 22 6.54545 22C8.50355 22 10.0909 20.574 10.0909 18.815C10.0909 18.815 10.0909 18.8151 10.0909 18.815L10.0909 11.9629Z"/>',
  text: '<path d="M3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157ZM6.81782 7.78733C7.11779 7.74992 7.48429 7.74996 7.88383 7.75H10.1162C10.5157 7.74996 10.8822 7.74992 11.1822 7.78733C11.5109 7.82833 11.8612 7.9242 12.1624 8.19187C12.2138 8.23753 12.2625 8.28618 12.3081 8.33756C12.5758 8.63878 12.6717 8.98915 12.7127 9.31782C12.7501 9.61779 12.7501 9.98428 12.75 10.3838L12.75 10.425C12.75 10.8392 12.4142 11.175 12 11.175C11.5858 11.175 11.25 10.8392 11.25 10.425C11.25 9.97047 11.2486 9.69931 11.2242 9.50348C11.1998 9.30765 10.9965 9.2758 10.9965 9.2758C10.8007 9.25137 10.5295 9.25001 10.075 9.25001H9.75001V14.75H11C11.4142 14.75 11.75 15.0858 11.75 15.5C11.75 15.9142 11.4142 16.25 11 16.25H7.00001C6.58579 16.25 6.25001 15.9142 6.25001 15.5C6.25001 15.0858 6.58579 14.75 7.00001 14.75H8.25001V9.25001H7.925C7.47047 9.25001 7.19931 9.25137 7.00348 9.2758C7.00348 9.2758 6.80023 9.30765 6.7758 9.50348C6.75137 9.69931 6.75001 9.97047 6.75001 10.425C6.75001 10.8392 6.41422 11.175 6.00001 11.175C5.58579 11.175 5.25001 10.8392 5.25001 10.425L5.25 10.3838C5.24996 9.98428 5.24992 9.61779 5.28733 9.31782C5.32833 8.98915 5.4242 8.63878 5.69187 8.33756C5.73753 8.28618 5.78618 8.23753 5.83756 8.19187C6.13878 7.9242 6.48915 7.82833 6.81782 7.78733Z" fill-rule="evenodd" clip-rule="evenodd"/>',
  code: '<path d="M14.1814 4.27556C14.5815 4.38277 14.819 4.79402 14.7117 5.19412L10.7381 20.0238C10.6309 20.4239 10.2197 20.6614 9.81958 20.5542C9.41948 20.447 9.18204 20.0357 9.28925 19.6356L13.2629 4.80589C13.3701 4.40579 13.7813 4.16835 14.1814 4.27556Z"/><path d="M16.443 7.32787C16.7201 7.01999 17.1943 6.99503 17.5022 7.27212L19.2397 8.83586C19.976 9.49853 20.5868 10.0482 21.0063 10.5468C21.4473 11.071 21.7608 11.6343 21.7608 12.3296C21.7608 13.0249 21.4473 13.5881 21.0063 14.1124C20.5868 14.611 19.976 15.1607 19.2397 15.8233L17.5022 17.3871C17.1943 17.6642 16.7201 17.6392 16.443 17.3313C16.1659 17.0234 16.1909 16.5492 16.4988 16.2721L18.1952 14.7453C18.9831 14.0362 19.5143 13.5558 19.8584 13.1468C20.1887 12.7542 20.2608 12.525 20.2608 12.3296C20.2608 12.1342 20.1887 11.905 19.8584 11.5124C19.5143 11.1034 18.9831 10.623 18.1952 9.91389L16.4988 8.38706C16.1909 8.10997 16.1659 7.63575 16.443 7.32787Z"/><path d="M7.50226 8.38706C7.81015 8.10997 7.8351 7.63575 7.55801 7.32787C7.28092 7.01999 6.8067 6.99503 6.49882 7.27212L4.76133 8.83586C4.02499 9.49853 3.41418 10.0482 2.99477 10.5468C2.55374 11.071 2.24023 11.6343 2.24023 12.3296C2.24023 13.0249 2.55374 13.5881 2.99477 14.1124C3.41418 14.611 4.02497 15.1606 4.76131 15.8233L6.49882 17.3871C6.8067 17.6642 7.28092 17.6392 7.55801 17.3313C7.8351 17.0234 7.81015 16.5492 7.50226 16.2721L5.80579 14.7453C5.01792 14.0362 4.48672 13.5558 4.14262 13.1468C3.81237 12.7542 3.74023 12.525 3.74023 12.3296C3.74023 12.1342 3.81237 11.905 4.14262 11.5124C4.48672 11.1034 5.01792 10.623 5.80579 9.91389L7.50226 8.38706Z"/>',
  reset: '<path d="M18.2577 3.50828C18.538 3.62437 18.7207 3.89785 18.7207 4.20119V8.44383C18.7207 8.85805 18.3849 9.19383 17.9707 9.19383H13.728C13.4247 9.19383 13.1512 9.0111 13.0351 8.73085C12.9191 8.45059 12.9832 8.128 13.1977 7.9135L14.8007 6.3105C12.1674 5.20912 9.01606 5.7309 6.87348 7.87348C4.04217 10.7048 4.04217 15.2952 6.87348 18.1265C9.70478 20.9578 14.2952 20.9578 17.1265 18.1265C18.7727 16.4803 19.4622 14.2401 19.1935 12.0937C19.142 11.6827 19.4335 11.3078 19.8445 11.2563C20.2555 11.2049 20.6304 11.4963 20.6819 11.9073C21.0057 14.4934 20.1746 17.1997 18.1872 19.1872C14.7701 22.6043 9.2299 22.6043 5.81282 19.1872C2.39573 15.7701 2.39573 10.2299 5.81282 6.81282C8.55119 4.07444 12.6515 3.5312 15.9309 5.18028L17.4404 3.67086C17.6549 3.45637 17.9774 3.3922 18.2577 3.50828Z"/>'
};
function vlIcon(name) {
  return '<svg class="sl" viewBox="0 0 24 24" aria-hidden="true">' + (VL_ICONS[name] || VL_ICONS.dot) + "</svg>";
}

const VL_TABS = {
  account: { icon: "person", title: { ru: "Профиль", en: "Profile" } },
  security: { icon: "lock", title: { ru: "Безопасность", en: "Security" } },
  privacy: { icon: "shield", title: { ru: "Приватность", en: "Privacy" }, desc: { ru: "Что приложение запоминает о тебе и что показывает в твоём профиле", en: "What the app remembers about you and what it shows on your profile" } },
  stats: { icon: "chart", title: { ru: "Статистика", en: "Statistics" }, desc: { ru: "Сколько и что ты слушал, данные считаются только на этом устройстве", en: "How much and what you listened to, counted on this device only" } },
  notifications: { icon: "bell", title: { ru: "Уведомления", en: "Notifications" }, desc: { ru: "Какие подсказки и сообщения показывать внутри приложения", en: "Which hints and messages are shown inside the app" } },
  general: { icon: "gear", title: { ru: "Расширенные", en: "Advanced" }, desc: { ru: "Язык, библиотека и общее поведение приложения", en: "Language, library and general app behaviour" } },
  audio: { icon: "audio", title: { ru: "Аудио", en: "Audio" }, desc: { ru: "Громкость, переходы между треками и обработка звука", en: "Volume, transitions between tracks and sound processing" } },
  storage: { icon: "storage", title: { ru: "Хранилище", en: "Storage" }, desc: { ru: "Треки и настройки хранятся на этом устройстве", en: "Tracks and settings are stored on this device" } },
  integrations: { icon: "plug", title: { ru: "Интеграции", en: "Integrations" }, desc: { ru: "Подключение Spotify и других сервисов", en: "Connect Spotify and other services" } },
  hotkeys: { icon: "keyboard", title: { ru: "Клавиши", en: "Hotkeys" }, desc: { ru: "Нажми на сочетание, чтобы назначить другое, Backspace убирает его, Esc отменяет", en: "Click a shortcut to change it, Backspace clears it, Esc cancels" } },
  about: { icon: "info", title: { ru: "О приложении", en: "About" } },
  theme: { icon: "look", title: { ru: "Тема", en: "Theme" }, desc: { ru: "Светлая или тёмная тема, акцентный цвет и подсветка шапки", en: "Light or dark theme, accent colour and header glow" } },
  tracks: { icon: "music", title: { ru: "Треки", en: "Tracks" }, desc: { ru: "Как выглядят строки с треками в списках", en: "How track rows look in lists" } },
  banners: { icon: "look", title: { ru: "Баннеры", en: "Banners" }, desc: { ru: "Баннеры плейлистов, главной и фон полноэкранного режима", en: "Playlist and home banners and the fullscreen background" } },
  look: { icon: "look", title: { ru: "Интерфейс", en: "Interface" }, desc: { ru: "Масштаб, шрифт, скругления и скорость анимаций", en: "Scale, font, corner radius and animation speed" } },
  player: { icon: "player", title: { ru: "Плеер", en: "Player" }, desc: { ru: "Как выглядит нижняя панель с управлением", en: "How the bottom control bar looks" } },
  miniplayer: { icon: "mini", title: { ru: "Мини плеер", en: "Mini player" }, desc: { ru: "Маленькое окно с управлением, которое можно держать поверх других", en: "A small control window you can keep on top of other apps" } },
  custom: { icon: "brush", title: { ru: "Фон", en: "Background" }, desc: { ru: "Цвет фона, прозрачность панелей и свой CSS", en: "Background colour, panel opacity and custom CSS" } },
  workshop: { icon: "workshop", title: { ru: "Мастерская", en: "Workshop" }, desc: { ru: "Темы, фоны и эквалайзеры от других пользователей", en: "Themes, backgrounds and equalizers from other users" } }
};
const VL_NAV_ICONS = {"look": "<path fill=\"currentColor\" d=\"M6.5 13C8.62132 13 9.68181 13.0002 10.3408 13.6592C10.9998 14.3182 11 15.3787 11 17.5C11 19.6213 10.9998 20.6818 10.3408 21.3408C9.68181 21.9998 8.62132 22 6.5 22C4.37868 22 3.31819 21.9998 2.65918 21.3408C2.00017 20.6818 2 19.6213 2 17.5C2 15.3787 2.00017 14.3182 2.65918 13.6592C3.31819 13.0002 4.37868 13 6.5 13Z\"/><path fill=\"currentColor\" d=\"M17.5 13C19.6213 13 20.6818 13.0002 21.3408 13.6592C21.9998 14.3182 22 15.3787 22 17.5C22 19.6213 21.9998 20.6818 21.3408 21.3408C20.6818 21.9998 19.6213 22 17.5 22C15.3787 22 14.3182 21.9998 13.6592 21.3408C13.0002 20.6818 13 19.6213 13 17.5C13 15.3787 13.0002 14.3182 13.6592 13.6592C14.3182 13.0002 15.3787 13 17.5 13Z\"/><path fill=\"currentColor\" d=\"M6.5 2C8.62132 2 9.68181 2.00017 10.3408 2.65918C10.9998 3.31819 11 4.37868 11 6.5C11 8.62132 10.9998 9.68181 10.3408 10.3408C9.68181 10.9998 8.62132 11 6.5 11C4.37868 11 3.31819 10.9998 2.65918 10.3408C2.00017 9.68181 2 8.62132 2 6.5C2 4.37868 2.00017 3.31819 2.65918 2.65918C3.31819 2.00017 4.37868 2 6.5 2Z\"/><path fill=\"currentColor\" d=\"M17.5 2C19.6213 2 20.6818 2.00017 21.3408 2.65918C21.9998 3.31819 22 4.37868 22 6.5C22 8.62132 21.9998 9.68181 21.3408 10.3408C20.6818 10.9998 19.6213 11 17.5 11C15.3787 11 14.3182 10.9998 13.6592 10.3408C13.0002 9.68181 13 8.62132 13 6.5C13 4.37868 13.0002 3.31819 13.6592 2.65918C14.3182 2.00017 15.3787 2 17.5 2Z\"/>", "theme": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M10 6V18C10 19.4001 10 20.1002 9.72752 20.635C9.48783 21.1054 9.10538 21.4878 8.63498 21.7275C8.1002 22 7.40013 22 6 22C4.59987 22 3.8998 22 3.36502 21.7275C2.89462 21.4878 2.51217 21.1054 2.27248 20.635C2 20.1002 2 19.4001 2 18V6C2 4.59987 2 3.8998 2.27248 3.36502C2.51217 2.89462 2.89462 2.51217 3.36502 2.27248C3.8998 2 4.59987 2 6 2C7.40013 2 8.1002 2 8.63498 2.27248C9.10538 2.51217 9.48783 2.89462 9.72752 3.36502C10 3.8998 10 4.59987 10 6ZM7 19.75C7.41421 19.75 7.75 19.4142 7.75 19C7.75 18.5858 7.41421 18.25 7 18.25H5C4.58579 18.25 4.25 18.5858 4.25 19C4.25 19.4142 4.58579 19.75 5 19.75H7Z\" clip-rule=\"evenodd\"/><path fill=\"currentColor\" d=\"M19.0599 10.6144L13.2219 16.704C12.492 17.4653 12.1271 17.8459 11.8135 17.7199C11.5 17.5939 11.5 17.0666 11.5 16.0119L11.5 7.7738C11.5012 7.11381 11.7633 6.48107 12.2291 6.01357L13.2839 4.95882L13.7141 4.62987C14.7183 3.86212 15.2204 3.47825 15.7673 3.3603C16.2175 3.26322 16.6857 3.29236 17.1204 3.4445C17.6484 3.62934 18.099 4.0725 19.0003 4.95883C19.9999 5.95839 20.4997 6.45818 20.685 7.03056C20.843 7.51871 20.847 8.04366 20.6964 8.53417C20.5199 9.10931 20.0332 9.61101 19.0599 10.6144Z\"/><path fill=\"currentColor\" d=\"M12.7897 22H17.8994C19.2995 22 19.9996 22 20.5344 21.7275C21.0048 21.4878 21.3872 21.1054 21.6269 20.635C21.8994 20.1002 21.8994 19.4001 21.8994 18C21.8994 16.5999 21.8994 15.8998 21.6269 15.365C21.3872 14.8946 21.0048 14.5122 20.5344 14.2725C19.9996 14 19.2995 14 17.8994 14H17.6797L11.878 19.798C11.636 20.0399 11.5 20.3391 11.5 20.6813C11.5 21.3936 12.0774 22 12.7897 22Z\"/>", "banners": "<path fill=\"currentColor\" d=\"M18 8C18 9.10457 17.1046 10 16 10C14.8954 10 14 9.10457 14 8C14 6.89543 14.8954 6 16 6C17.1046 6 18 6.89543 18 8Z\"/><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M11.9426 1.25H12.0574C14.3658 1.24999 16.1748 1.24998 17.5863 1.43975C19.031 1.63399 20.1711 2.03933 21.0659 2.93414C21.9607 3.82895 22.366 4.96897 22.5603 6.41371C22.75 7.82519 22.75 9.63423 22.75 11.9426V12.0309C22.75 13.9397 22.75 15.5023 22.6463 16.7745C22.5422 18.0531 22.3287 19.1214 21.8509 20.0087C21.6401 20.4001 21.3812 20.7506 21.0659 21.0659C20.1711 21.9607 19.031 22.366 17.5863 22.5603C16.1748 22.75 14.3658 22.75 12.0574 22.75H11.9426C9.63423 22.75 7.82519 22.75 6.41371 22.5603C4.96897 22.366 3.82895 21.9607 2.93414 21.0659C2.14086 20.2726 1.7312 19.2852 1.51335 18.0604C1.29935 16.8573 1.2602 15.3603 1.25207 13.5015C1.25 13.0287 1.25 12.5286 1.25 12.001V11.9426C1.24999 9.63424 1.24998 7.82519 1.43975 6.41371C1.63399 4.96897 2.03933 3.82895 2.93414 2.93414C3.82895 2.03933 4.96897 1.63399 6.41371 1.43975C7.82519 1.24998 9.63424 1.24999 11.9426 1.25ZM6.61358 2.92637C5.33517 3.09825 4.56445 3.42514 3.9948 3.9948C3.42514 4.56445 3.09825 5.33517 2.92637 6.61358C2.75159 7.91356 2.75 9.62178 2.75 12C2.75 12.2905 2.75 12.5715 2.75034 12.8435L3.75148 11.9675C4.66275 11.1702 6.03617 11.2159 6.89238 12.0721L11.1821 16.3618C11.8693 17.0491 12.9511 17.1428 13.7463 16.5839L14.0445 16.3744C15.1887 15.5702 16.7368 15.6634 17.7764 16.599L20.6068 19.1463C20.8917 18.548 21.0609 17.7618 21.1513 16.6527C21.2494 15.4482 21.25 13.9459 21.25 12C21.25 9.62178 21.2484 7.91356 21.0736 6.61358C20.9018 5.33517 20.5749 4.56445 20.0052 3.9948C19.4355 3.42514 18.6648 3.09825 17.3864 2.92637C16.0864 2.75159 14.3782 2.75 12 2.75C9.62178 2.75 7.91356 2.75159 6.61358 2.92637Z\" clip-rule=\"evenodd\"/>", "tracks": "<path fill=\"currentColor\" d=\"M19.2021 2.4873C20.0211 2.27862 20.8163 2.2453 21.5234 2.71582L21.5322 2.72168C21.5733 2.74929 21.6132 2.77817 21.6514 2.80762C21.8555 2.96498 22.0193 3.14846 22.1514 3.35156C22.4154 3.75783 22.5524 4.24417 22.6299 4.76562C22.6447 4.86568 22.6586 4.9732 22.6699 5.08105C22.7504 5.84471 22.75 6.80345 22.75 7.94629V17.5C22.75 19.2949 21.2949 20.75 19.5 20.75C17.7051 20.75 16.25 19.2949 16.25 17.5C16.25 15.7051 17.7051 14.25 19.5 14.25C20.1443 14.25 20.7449 14.4374 21.25 14.7607V9.1084L12.75 12.5078V19.5C12.75 21.2949 11.2949 22.75 9.5 22.75C7.70507 22.75 6.25 21.2949 6.25 19.5C6.25 17.7051 7.70507 16.25 9.5 16.25C10.1443 16.25 10.7449 16.4374 11.25 16.7607V8.80859C11.25 8.19672 11.2496 7.67822 11.2959 7.25195C11.3452 6.79843 11.453 6.38079 11.7109 5.99316C11.9689 5.60562 12.3126 5.34552 12.7119 5.125C13.0872 4.91773 13.5655 4.71764 14.1299 4.48145L16.2236 3.60449C17.4278 3.10046 18.4101 2.68915 19.2021 2.4873Z\"/><path fill=\"currentColor\" d=\"M7 1.25C7.41421 1.25 7.75 1.58579 7.75 2C7.75 2.79785 8.07852 3.34048 8.51172 3.69824C8.96643 4.07376 9.54565 4.25 10 4.25C10.4142 4.25 10.75 4.58579 10.75 5C10.75 5.41421 10.4142 5.75 10 5.75C9.27961 5.75 8.44848 5.50942 7.75 5.00488V10.5C7.75 12.2949 6.29493 13.75 4.5 13.75C2.70507 13.75 1.25 12.2949 1.25 10.5C1.25 8.70507 2.70507 7.25 4.5 7.25C5.14429 7.25 5.74487 7.43736 6.25 7.76074V2C6.25 1.58579 6.58579 1.25 7 1.25Z\"/>", "integrations": "<path fill=\"currentColor\" d=\"M15.729 3.88393C17.1633 2.44404 19.2614 2.4138 20.4229 3.57978C21.5865 4.74795 21.5552 6.85919 20.1199 8.30006L17.6961 10.7333C17.4037 11.0268 17.4047 11.5016 17.6981 11.794C17.9916 12.0863 18.4665 12.0854 18.7588 11.7919L21.1826 9.35866C23.0939 7.43995 23.3339 4.37662 21.4856 2.52117C19.6351 0.66352 16.5786 0.905633 14.6663 2.82533L9.81866 7.69179C7.90736 9.6105 7.66741 12.6739 9.51567 14.5293C9.808 14.8228 10.2829 14.8237 10.5763 14.5314C10.8698 14.239 10.8707 13.7642 10.5784 13.4707C9.41473 12.3025 9.44608 10.1913 10.8814 8.75039L15.729 3.88393Z\"/><path fill=\"currentColor\" d=\"M14.4856 9.47071C14.1933 9.17725 13.7184 9.17633 13.4249 9.46865C13.1315 9.76098 13.1305 10.2359 13.4229 10.5293C14.5865 11.6975 14.5552 13.8087 13.1199 15.2496L8.27226 20.1161C6.83794 21.556 4.73986 21.5862 3.57839 20.4202C2.41473 19.2521 2.44607 17.1408 3.88138 15.6999L6.30522 13.2667C6.59755 12.9732 6.59663 12.4983 6.30317 12.206C6.00971 11.9137 5.53483 11.9146 5.24251 12.2081L2.81867 14.6413C0.907364 16.56 0.667404 19.6234 2.51568 21.4788C4.36615 23.3365 7.4227 23.0944 9.33498 21.1747L14.1826 16.3082C16.0939 14.3895 16.3339 11.3262 14.4856 9.47071Z\"/>", "storage": "<path fill=\"currentColor\" d=\"M20 18C20 20.2091 16.4183 22 12 22C7.58172 22 4 20.2091 4 18V13.974C4.50221 14.5906 5.21495 15.1029 6.00774 15.4992C7.58004 16.2854 9.69967 16.75 12 16.75C14.3003 16.75 16.42 16.2854 17.9923 15.4992C18.7851 15.1029 19.4978 14.5906 20 13.974V18Z\"/><path fill=\"currentColor\" d=\"M12 10.75C14.3003 10.75 16.42 10.2854 17.9923 9.49925C18.7851 9.10285 19.4978 8.59059 20 7.97397V12C20 12.5 18.2143 13.5911 17.3214 14.1576C15.9983 14.8192 14.118 15.25 12 15.25C9.88205 15.25 8.00168 14.8192 6.67856 14.1576C5.5 13.5683 4 12.5 4 12V7.97397C4.50221 8.59059 5.21495 9.10285 6.00774 9.49925C7.58004 10.2854 9.69967 10.75 12 10.75Z\"/><path fill=\"currentColor\" d=\"M17.3214 8.15761C15.9983 8.81917 14.118 9.25 12 9.25C9.88205 9.25 8.00168 8.81917 6.67856 8.15761C6.16384 7.95596 5.00637 7.31492 4.2015 6.27935C4.06454 6.10313 4.00576 5.87853 4.03988 5.65798C4.06283 5.50969 4.0948 5.35695 4.13578 5.26226C4.82815 3.40554 8.0858 2 12 2C15.9142 2 19.1718 3.40554 19.8642 5.26226C19.9052 5.35695 19.9372 5.50969 19.9601 5.65798C19.9942 5.87853 19.9355 6.10313 19.7985 6.27935C18.9936 7.31492 17.8362 7.95596 17.3214 8.15761Z\"/>", "general": "<path fill=\"currentColor\" d=\"M14.1814 4.27556C14.5815 4.38277 14.819 4.79402 14.7117 5.19412L10.7381 20.0238C10.6309 20.4239 10.2197 20.6614 9.81958 20.5542C9.41948 20.447 9.18204 20.0357 9.28925 19.6356L13.2629 4.80589C13.3701 4.40579 13.7813 4.16835 14.1814 4.27556Z\"/><path fill=\"currentColor\" d=\"M16.443 7.32787C16.7201 7.01999 17.1943 6.99503 17.5022 7.27212L19.2397 8.83586C19.976 9.49853 20.5868 10.0482 21.0063 10.5468C21.4473 11.071 21.7608 11.6343 21.7608 12.3296C21.7608 13.0249 21.4473 13.5881 21.0063 14.1124C20.5868 14.611 19.976 15.1607 19.2397 15.8233L17.5022 17.3871C17.1943 17.6642 16.7201 17.6392 16.443 17.3313C16.1659 17.0234 16.1909 16.5492 16.4988 16.2721L18.1952 14.7453C18.9831 14.0362 19.5143 13.5558 19.8584 13.1468C20.1887 12.7542 20.2608 12.525 20.2608 12.3296C20.2608 12.1342 20.1887 11.905 19.8584 11.5124C19.5143 11.1034 18.9831 10.623 18.1952 9.91389L16.4988 8.38706C16.1909 8.10997 16.1659 7.63575 16.443 7.32787Z\"/><path fill=\"currentColor\" d=\"M7.50226 8.38706C7.81015 8.10997 7.8351 7.63575 7.55801 7.32787C7.28092 7.01999 6.8067 6.99503 6.49882 7.27212L4.76133 8.83586C4.02499 9.49853 3.41418 10.0482 2.99477 10.5468C2.55374 11.071 2.24023 11.6343 2.24023 12.3296C2.24023 13.0249 2.55374 13.5881 2.99477 14.1124C3.41418 14.611 4.02497 15.1606 4.76131 15.8233L6.49882 17.3871C6.8067 17.6642 7.28092 17.6392 7.55801 17.3313C7.8351 17.0234 7.81015 16.5492 7.50226 16.2721L5.80579 14.7453C5.01792 14.0362 4.48672 13.5558 4.14262 13.1468C3.81237 12.7542 3.74023 12.525 3.74023 12.3296C3.74023 12.1342 3.81237 11.905 4.14262 11.5124C4.48672 11.1034 5.01792 10.623 5.80579 9.91389L7.50226 8.38706Z\"/>", "about": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM12 17.75C12.4142 17.75 12.75 17.4142 12.75 17V11C12.75 10.5858 12.4142 10.25 12 10.25C11.5858 10.25 11.25 10.5858 11.25 11V17C11.25 17.4142 11.5858 17.75 12 17.75ZM12 7C12.5523 7 13 7.44772 13 8C13 8.55228 12.5523 9 12 9C11.4477 9 11 8.55228 11 8C11 7.44772 11.4477 7 12 7Z\" clip-rule=\"evenodd\"/>", "custom": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M10 6V18C10 19.4001 10 20.1002 9.72752 20.635C9.48783 21.1054 9.10538 21.4878 8.63498 21.7275C8.1002 22 7.40013 22 6 22C4.59987 22 3.8998 22 3.36502 21.7275C2.89462 21.4878 2.51217 21.1054 2.27248 20.635C2 20.1002 2 19.4001 2 18V6C2 4.59987 2 3.8998 2.27248 3.36502C2.51217 2.89462 2.89462 2.51217 3.36502 2.27248C3.8998 2 4.59987 2 6 2C7.40013 2 8.1002 2 8.63498 2.27248C9.10538 2.51217 9.48783 2.89462 9.72752 3.36502C10 3.8998 10 4.59987 10 6ZM7 19.75C7.41421 19.75 7.75 19.4142 7.75 19C7.75 18.5858 7.41421 18.25 7 18.25H5C4.58579 18.25 4.25 18.5858 4.25 19C4.25 19.4142 4.58579 19.75 5 19.75H7Z\" clip-rule=\"evenodd\"/><path fill=\"currentColor\" d=\"M19.0599 10.6144L13.2219 16.704C12.492 17.4653 12.1271 17.8459 11.8135 17.7199C11.5 17.5939 11.5 17.0666 11.5 16.0119L11.5 7.7738C11.5012 7.11381 11.7633 6.48107 12.2291 6.01357L13.2839 4.95882L13.7141 4.62987C14.7183 3.86212 15.2204 3.47825 15.7673 3.3603C16.2175 3.26322 16.6857 3.29236 17.1204 3.4445C17.6484 3.62934 18.099 4.0725 19.0003 4.95883C19.9999 5.95839 20.4997 6.45818 20.685 7.03056C20.843 7.51871 20.847 8.04366 20.6964 8.53417C20.5199 9.10931 20.0332 9.61101 19.0599 10.6144Z\"/><path fill=\"currentColor\" d=\"M12.7897 22H17.8994C19.2995 22 19.9996 22 20.5344 21.7275C21.0048 21.4878 21.3872 21.1054 21.6269 20.635C21.8994 20.1002 21.8994 19.4001 21.8994 18C21.8994 16.5999 21.8994 15.8998 21.6269 15.365C21.3872 14.8946 21.0048 14.5122 20.5344 14.2725C19.9996 14 19.2995 14 17.8994 14H17.6797L11.878 19.798C11.636 20.0399 11.5 20.3391 11.5 20.6813C11.5 21.3936 12.0774 22 12.7897 22Z\"/>", "account": "<path d=\"M12 13C15.866 13 19 14.7909 19 17C19 19.2091 15.866 21 12 21C8.13401 21 5 19.2091 5 17C5 14.7909 8.13401 13 12 13Z\"/><path d=\"M12 2C14.2091 2 16 3.79086 16 6C16 8.20914 14.2091 10 12 10C9.79086 10 8 8.20914 8 6C8 3.79086 9.79086 2 12 2Z\"/>", "security": "<path d=\"M5.25 10.0546V8C5.25 4.27208 8.27208 1.25 12 1.25C15.7279 1.25 18.75 4.27208 18.75 8V10.0546C19.8648 10.1379 20.5907 10.348 21.1213 10.8787C22 11.7574 22 13.1716 22 16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H8C5.17157 22 3.75736 22 2.87868 21.1213C2 20.2426 2 18.8284 2 16C2 13.1716 2 11.7574 2.87868 10.8787C3.40931 10.348 4.13525 10.1379 5.25 10.0546ZM6.75 8C6.75 5.10051 9.10051 2.75 12 2.75C14.8995 2.75 17.25 5.10051 17.25 8V10.0036C16.867 10 16.4515 10 16 10H8C7.54849 10 7.13301 10 6.75 10.0036V8Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"/>", "privacy": "<path d=\"M3.37752 5.08241C3 5.62028 3 7.21907 3 10.4167V11.9914C3 17.6294 7.23896 20.3655 9.89856 21.5273C10.62 21.8424 10.9807 22 12 22C13.0193 22 13.38 21.8424 14.1014 21.5273C16.761 20.3655 21 17.6294 21 11.9914V10.4167C21 7.21907 21 5.62028 20.6225 5.08241C20.245 4.54454 18.7417 4.02996 15.7351 3.00079L15.1623 2.80472C13.595 2.26824 12.8114 2 12 2C11.1886 2 10.405 2.26824 8.83772 2.80472L8.26491 3.00079C5.25832 4.02996 3.75503 4.54454 3.37752 5.08241ZM15.0595 10.4995C15.3353 10.1905 15.3085 9.71642 14.9995 9.44055C14.6905 9.16467 14.2164 9.19151 13.9405 9.50049L10.9286 12.8739L10.0595 11.9005C9.78358 11.5915 9.30947 11.5647 9.00049 11.8405C8.69151 12.1164 8.66467 12.5905 8.94055 12.8995L10.3691 14.4995C10.5114 14.6589 10.7149 14.75 10.9286 14.75C11.1422 14.75 11.3457 14.6589 11.488 14.4995L15.0595 10.4995Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"/>", "stats": "<path d=\"M17.2929 2.29289C17 2.58579 17 3.05719 17 4V17C17 17.9428 17 18.4142 17.2929 18.7071C17.5858 19 18.0572 19 19 19C19.9428 19 20.4142 19 20.7071 18.7071C21 18.4142 21 17.9428 21 17V4C21 3.05719 21 2.58579 20.7071 2.29289C20.4142 2 19.9428 2 19 2C18.0572 2 17.5858 2 17.2929 2.29289Z\"/><path d=\"M10 7C10 6.05719 10 5.58579 10.2929 5.29289C10.5858 5 11.0572 5 12 5C12.9428 5 13.4142 5 13.7071 5.29289C14 5.58579 14 6.05719 14 7V17C14 17.9428 14 18.4142 13.7071 18.7071C13.4142 19 12.9428 19 12 19C11.0572 19 10.5858 19 10.2929 18.7071C10 18.4142 10 17.9428 10 17V7Z\"/><path d=\"M3.29289 9.29289C3 9.58579 3 10.0572 3 11V17C3 17.9428 3 18.4142 3.29289 18.7071C3.58579 19 4.05719 19 5 19C5.94281 19 6.41421 19 6.70711 18.7071C7 18.4142 7 17.9428 7 17V11C7 10.0572 7 9.58579 6.70711 9.29289C6.41421 9 5.94281 9 5 9C4.05719 9 3.58579 9 3.29289 9.29289Z\"/><path d=\"M3 21.25C2.58579 21.25 2.25 21.5858 2.25 22C2.25 22.4142 2.58579 22.75 3 22.75H21C21.4142 22.75 21.75 22.4142 21.75 22C21.75 21.5858 21.4142 21.25 21 21.25H3Z\"/>", "notifications": "<path d=\"M8.35179 20.2418C9.19288 21.311 10.5142 22 12 22C13.4858 22 14.8071 21.311 15.6482 20.2418C13.2264 20.57 10.7736 20.57 8.35179 20.2418Z\"/><path d=\"M18.7491 9V9.7041C18.7491 10.5491 18.9903 11.3752 19.4422 12.0782L20.5496 13.8012C21.5612 15.3749 20.789 17.5139 19.0296 18.0116C14.4273 19.3134 9.57274 19.3134 4.97036 18.0116C3.21105 17.5139 2.43882 15.3749 3.45036 13.8012L4.5578 12.0782C5.00972 11.3752 5.25087 10.5491 5.25087 9.7041V9C5.25087 5.13401 8.27256 2 12 2C15.7274 2 18.7491 5.13401 18.7491 9Z\"/>", "audio": "<path d=\"M9.64844 6.19164C11.9868 4.54764 13.1563 3.72547 14.1377 4.08227C14.3259 4.15074 14.5082 4.2504 14.6709 4.37231C15.5192 5.00819 15.584 6.48716 15.7129 9.44555C15.7606 10.541 15.793 11.4787 15.793 12.0002C15.793 12.5218 15.7606 13.4594 15.7129 14.5549C15.584 17.5133 15.5192 18.9923 14.6709 19.6282C14.5082 19.7501 14.3259 19.8497 14.1377 19.9182C13.1563 20.275 11.9868 19.4528 9.64844 17.8088C9.05567 17.3921 8.75916 17.1838 8.42871 17.0627C8.36014 17.0376 8.29091 17.0146 8.2207 16.9954C7.88238 16.9025 7.52711 16.9026 6.81738 16.9026C4.83047 16.9026 3.83649 16.9029 3.08398 16.2678C2.94663 16.1519 2.78259 15.9801 2.6709 15.8362C2.05918 15.0477 2.04026 14.1264 2.00293 12.2844C2.00097 12.1878 2 12.0929 2 12.0002C2 11.9076 2.00097 11.8127 2.00293 11.7161C2.04026 9.87406 2.05918 8.95276 2.6709 8.1643C2.78259 8.02038 2.94663 7.84862 3.08398 7.73266C3.83649 7.09753 4.83047 7.09789 6.81738 7.09789C7.52711 7.09789 7.88238 7.098 8.2207 7.00512C8.29091 6.98584 8.36014 6.96285 8.42871 6.93774C8.75916 6.81667 9.05567 6.6084 9.64844 6.19164Z\"/><path d=\"M19.2744 5.42406C19.5925 5.15898 20.0658 5.2018 20.3311 5.51977L19.8369 5.93188C20.3264 5.524 20.332 5.52077 20.332 5.52074L20.3369 5.5266C20.339 5.52917 20.341 5.53294 20.3438 5.53637C20.3494 5.54342 20.357 5.55207 20.3652 5.56274C20.3819 5.58427 20.4037 5.61322 20.4297 5.64965C20.4819 5.72277 20.5519 5.82636 20.6328 5.96117C20.7947 6.23097 21.0014 6.62684 21.2051 7.15649C21.6132 8.21784 22.0049 9.80904 22.0049 12.0002C22.0049 14.1914 21.6132 15.7826 21.2051 16.844C21.0014 17.3736 20.7947 17.7695 20.6328 18.0393C20.5519 18.1741 20.4819 18.2777 20.4297 18.3508C20.4037 18.3873 20.3819 18.4162 20.3652 18.4377C20.357 18.4484 20.3494 18.457 20.3438 18.4641C20.341 18.4675 20.339 18.4713 20.3369 18.4739L20.332 18.4788C20.3308 18.4779 20.3046 18.4584 19.7549 18.0002L20.3311 18.4807C20.0659 18.7987 19.5926 18.8415 19.2744 18.5764C18.9762 18.3277 18.9201 17.8963 19.1328 17.5813L19.1748 17.5256L19.1758 17.5237L19.1777 17.5217L19.1787 17.5198C19.1841 17.5128 19.1944 17.4991 19.209 17.4788C19.2387 17.4371 19.2861 17.3671 19.3457 17.2678C19.4651 17.0689 19.6335 16.7511 19.8047 16.3059C20.1465 15.4173 20.5049 14.0086 20.5049 12.0002C20.5049 9.99187 20.1465 8.58319 19.8047 7.69457C19.6335 7.2494 19.4651 6.93158 19.3457 6.73266C19.2861 6.6334 19.2387 6.56336 19.209 6.52172L19.1787 6.48071L19.1328 6.41918C18.9201 6.10411 18.9762 5.67273 19.2744 5.42406Z\"/><path d=\"M17.7568 8.41625C18.0897 8.21905 18.5103 8.34655 18.6953 8.70141V8.70336L18.6963 8.70434L18.6982 8.70727L18.7012 8.7141L18.71 8.73266C18.7166 8.74638 18.725 8.7635 18.7344 8.78442C18.7532 8.8266 18.7776 8.88418 18.8047 8.95629C18.8588 9.10056 18.9254 9.30584 18.9902 9.57543C19.1201 10.1156 19.2412 10.9122 19.2412 12.0002C19.2412 13.0886 19.1201 13.8858 18.9902 14.426C18.9254 14.6958 18.8588 14.9009 18.8047 15.0452C18.7777 15.1172 18.7532 15.1739 18.7344 15.2161C18.725 15.2371 18.7166 15.255 18.71 15.2688L18.7012 15.2864L18.6982 15.2932L18.6963 15.2961L18.6953 15.2981C18.6924 15.2966 18.6521 15.2736 18.0918 14.9416L18.6953 15.2981C18.5103 15.6531 18.0898 15.7824 17.7568 15.5852C17.4268 15.3896 17.3062 14.9475 17.4844 14.594L17.4893 14.5842C17.4955 14.5701 17.5075 14.5419 17.5234 14.4993C17.5555 14.4137 17.6042 14.2689 17.6543 14.0608C17.7543 13.645 17.8623 12.9707 17.8623 12.0002C17.8623 11.0302 17.7542 10.3565 17.6543 9.94067C17.6042 9.73252 17.5555 9.5877 17.5234 9.50219C17.5074 9.45954 17.4956 9.43138 17.4893 9.41723L17.4844 9.40746C17.3062 9.05402 17.4269 8.61191 17.7568 8.41625Z\"/>", "player": "<path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM10.6935 15.8458L15.4137 13.059C16.1954 12.5974 16.1954 11.4026 15.4137 10.941L10.6935 8.15419C9.93371 7.70561 9 8.28947 9 9.21316V14.7868C9 15.7105 9.93371 16.2944 10.6935 15.8458Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"/>", "miniplayer": "<path d=\"M2.95491 5.06107C2 6.3754 2 8.25027 2 12C2 15.7497 2 17.6246 2.95491 18.9389C3.26331 19.3634 3.6366 19.7367 4.06107 20.0451C5.3754 21 7.25027 21 11 21H13C16.7497 21 18.6246 21 19.9389 20.0451C20.3634 19.7367 20.7367 19.3634 21.0451 18.9389C22 17.6246 22 15.7497 22 12C22 8.25027 22 6.3754 21.0451 5.06107C20.7367 4.6366 20.3634 4.26331 19.9389 3.95491C18.6246 3 16.7497 3 13 3H11C7.25027 3 5.3754 3 4.06107 3.95491C3.6366 4.26331 3.26331 4.6366 2.95491 5.06107ZM11.174 12.4404C11 12.8692 11 13.4128 11 14.5C11 15.5872 11 16.1308 11.174 16.5596C11.406 17.1313 11.8509 17.5856 12.411 17.8224C12.8311 18 13.3636 18 14.4286 18H15.5714C16.6364 18 17.1689 18 17.589 17.8224C18.1491 17.5856 18.594 17.1313 18.826 16.5596C19 16.1308 19 15.5872 19 14.5C19 13.4128 19 12.8692 18.826 12.4404C18.594 11.8687 18.1491 11.4144 17.589 11.1776C17.1689 11 16.6364 11 15.5714 11H14.4286C13.3636 11 12.8311 11 12.411 11.1776C11.8509 11.4144 11.406 11.8687 11.174 12.4404Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"/>", "hotkeys": "<path d=\"M8 5H16C18.8284 5 20.2426 5 21.1213 5.87868C22 6.75736 22 8.17157 22 11V13C22 15.8284 22 17.2426 21.1213 18.1213C20.2426 19 18.8284 19 16 19H8C5.17157 19 3.75736 19 2.87868 18.1213C2 17.2426 2 15.8284 2 13V11C2 8.17157 2 6.75736 2.87868 5.87868C3.75736 5 5.17157 5 8 5ZM6 10C6.55228 10 7 9.55228 7 9C7 8.44772 6.55228 8 6 8C5.44772 8 5 8.44772 5 9C5 9.55228 5.44772 10 6 10ZM6 13C6.55228 13 7 12.5523 7 12C7 11.4477 6.55228 11 6 11C5.44772 11 5 11.4477 5 12C5 12.5523 5.44772 13 6 13ZM9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12C8 12.5523 8.44772 13 9 13ZM9 10C9.55228 10 10 9.55228 10 9C10 8.44772 9.55228 8 9 8C8.44772 8 8 8.44772 8 9C8 9.55228 8.44772 10 9 10ZM12 10C12.5523 10 13 9.55228 13 9C13 8.44772 12.5523 8 12 8C11.4477 8 11 8.44772 11 9C11 9.55228 11.4477 10 12 10ZM12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13ZM15 10C15.5523 10 16 9.55228 16 9C16 8.44772 15.5523 8 15 8C14.4477 8 14 8.44772 14 9C14 9.55228 14.4477 10 15 10ZM15 13C15.5523 13 16 12.5523 16 12C16 11.4477 15.5523 11 15 11C14.4477 11 14 11.4477 14 12C14 12.5523 14.4477 13 15 13ZM18 10C18.5523 10 19 9.55228 19 9C19 8.44772 18.5523 8 18 8C17.4477 8 17 8.44772 17 9C17 9.55228 17.4477 10 18 10ZM18 13C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11C17.4477 11 17 11.4477 17 12C17 12.5523 17.4477 13 18 13ZM17.75 16C17.75 16.4142 17.4142 16.75 17 16.75H7C6.58579 16.75 6.25 16.4142 6.25 16C6.25 15.5858 6.58579 15.25 7 15.25H17C17.4142 15.25 17.75 15.5858 17.75 16Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\"/>", "workshop": "<path d=\"M17.5777 4.43152L15.5777 3.38197C13.8221 2.46066 12.9443 2 12 2C11.0557 2 10.1779 2.46066 8.42229 3.38197L8.10057 3.5508L17.0236 8.64967L21.0403 6.64132C20.3941 5.90949 19.3515 5.36234 17.5777 4.43152Z\"/><path d=\"M21.7484 7.96434L17.75 9.96353V13C17.75 13.4142 17.4142 13.75 17 13.75C16.5858 13.75 16.25 13.4142 16.25 13V10.7135L12.75 12.4635V21.904C13.4679 21.7252 14.2848 21.2965 15.5777 20.618L17.5777 19.5685C19.7294 18.4393 20.8052 17.8748 21.4026 16.8603C22 15.8458 22 14.5833 22 12.0585V11.9415C22 10.0489 22 8.86557 21.7484 7.96434Z\"/><path d=\"M11.25 21.904V12.4635L2.25164 7.96434C2 8.86557 2 10.0489 2 11.9415V12.0585C2 14.5833 2 15.8458 2.5974 16.8603C3.19479 17.8748 4.27062 18.4393 6.42228 19.5685L8.42229 20.618C9.71524 21.2965 10.5321 21.7252 11.25 21.904Z\"/><path d=\"M2.95969 6.64132L12 11.1615L15.4112 9.4559L6.52456 4.37785L6.42229 4.43152C4.64855 5.36234 3.6059 5.90949 2.95969 6.64132Z\"/>"};
const VL_NAV = [
  { tabs: ["look", "theme", "banners", "tracks", "player", "miniplayer", "audio", "integrations", "storage", "privacy", "notifications", "hotkeys", "stats", "general", "custom", "workshop", "security", "account", "about"] }
];

const VL_ROWS = {
  general: [
    { t: "choice", key: "add_to_playlist", icon: "music", title: { ru: "Добавление в плейлист", en: "Adding to a playlist" }, desc: { ru: "Новые треки попадают в начало или в конец плейлиста", en: "New tracks go to the start or the end of the playlist" }, opts: [["start", { ru: "В начало", en: "To the top" }], ["end", { ru: "В конец", en: "To the end" }]] },
    { t: "switch", key: "auto_update", icon: "sync", title: { ru: "Проверять обновления", en: "Check for updates" }, desc: { ru: "При запуске Villife сам проверит, есть ли новая версия, и предложит её установить", en: "Villife looks for a new version on launch and offers to install it" } },
    { t: "switch", key: "global_keys", icon: "keyboard", title: { ru: "Клавиши вне окна", en: "Keys outside the window" }, desc: { ru: "Сочетания из колонки «Везде» работают, даже когда Villife свёрнут или открыт другой экран", en: "Shortcuts from the Global column work even when Villife is minimized or another app is in focus" } },
    { t: "choice", key: "power_save", icon: "clock", title: { ru: "Экономия ресурсов", en: "Power saving" }, desc: { ru: "В выбранные моменты Villife отключает анимации и размытие, чтобы меньше нагружать компьютер", en: "At the chosen moments Villife turns off animations and blur to go easier on your computer" }, opts: [["off", { ru: "Выключено", en: "Off" }], ["minimized", { ru: "При сворачивании", en: "When minimized" }], ["background", { ru: "В фоне", en: "In background" }]] },
    { t: "button", icon: "sync", title: { ru: "Синхронизировать", en: "Sync now" }, label: { ru: "Синхронизировать", en: "Sync" }, run: () => vlSyncNow() }
  ],
  audio: [
    { t: "switch", key: "normalize", icon: "sliders", title: { ru: "Нормализация громкости", en: "Equal track loudness" }, desc: { ru: "Единый уровень громкости для всех треков", en: "Quiet and loud tracks are levelled so you don't keep adjusting the volume" } },
    { t: "switch", key: "mono", icon: "audio", title: { ru: "Монозвук", en: "Mono" }, desc: { ru: "Сведение левого и правого каналов в один", en: "Left and right channels are mixed into one, handy for a single earbud or speaker" } },
    { t: "switch", key: "muffle", icon: "audio", title: { ru: "Приглушать в фоне", en: "Muffle when minimized" }, desc: { ru: "Снижать громкость при сворачивании окна", en: "The sound gets duller while the Villife window is minimized" } },
    { t: "output" }
  ],
  storage: [
    { t: "button", icon: "reset", title: { ru: "Настройки треков", en: "Track settings" }, label: { ru: "Сбросить", en: "Reset" }, run: () => { fxTrackMemory = {}; fxWrite("vl_track_fx", {}); fxOnTrackChange(qIndex >= 0 ? queue[qIndex] : null); toast(lang === "en" ? "Track settings reset" : "Настройки треков сброшены"); } },
    { t: "button", icon: "trash", danger: true, title: { ru: "Сбросить все настройки", en: "Reset all settings" }, label: { ru: "Сбросить", en: "Reset" }, run: () => vlResetAll() }
  ],
  tracks: [
    { t: "switch", key: "track_art", icon: "look", title: { ru: "Обложки в списках", en: "Covers in lists" }, desc: { ru: "Показывать маленькую обложку слева от каждого трека", en: "Show a small cover to the left of every track" } },
    { t: "choice", key: "track_art_shape", icon: "look", opts: [["round", { ru: "Скруглённые", en: "Rounded" }], ["square", { ru: "Квадратные", en: "Square" }], ["circle", { ru: "Круглые", en: "Round" }]], title: { ru: "Форма обложек", en: "Cover shape" }, desc: { ru: "Какой формы будут обложки в списках треков", en: "The shape of covers in track lists" } },
    { t: "stepper", key: "track_art_size", icon: "look", min: 32, max: 72, step: 4, unit: " px", title: { ru: "Размер обложек", en: "Cover size" }, desc: { ru: "Насколько крупными будут обложки в списках треков", en: "How large covers are in track lists" } },
    { t: "stepper", key: "track_title_size", icon: "look", min: 12, max: 18, step: 1, unit: " px", title: { ru: "Размер названия", en: "Title size" }, desc: { ru: "Размер шрифта у названия трека в списках", en: "Font size of the track title in lists" } },
    { t: "switch", key: "track_dur", icon: "look", title: { ru: "Длительность треков", en: "Track duration" }, desc: { ru: "Показывать справа время звучания каждого трека", en: "Show the length of every track on the right" } },
    { t: "choice", key: "track_hover", icon: "look", opts: [["soft", { ru: "Мягкая", en: "Soft" }], ["accent", { ru: "Акцент", en: "Accent" }], ["off", { ru: "Нет", en: "Off" }]], title: { ru: "Подсветка при наведении", en: "Hover highlight" }, desc: { ru: "Как выделяется строка трека, когда ты наводишь на неё курсор", en: "How a track row is highlighted when the cursor is over it" } },
    { t: "switch", key: "track_playing_accent", icon: "look", title: { ru: "Цвет играющего трека", en: "Playing track colour" }, desc: { ru: "Название трека, который сейчас играет, окрашивается в акцентный цвет", en: "The title of the track that is playing is painted in the accent colour" } },
    { t: "switch", key: "track_dividers", icon: "look", title: { ru: "Линии между треками", en: "Lines between tracks" }, desc: { ru: "Тонкая линия между строками помогает не потеряться в длинном списке", en: "A thin line between rows makes long lists easier to follow" } },
    { t: "stepper", key: "track_gap", icon: "look", min: 0, max: 12, step: 2, unit: " px", title: { ru: "Отступ между треками", en: "Spacing between tracks" }, desc: { ru: "Расстояние между строками в списке", en: "The distance between rows in a list" } }
  ],
  theme: [
    { t: "choice", key: "hdr_mode", icon: "look", title: { ru: "Подсветка шапки", en: "Header glow" }, desc: { ru: "Свечение в верхней части окна", en: "A coloured glow at the top of the window" }, opts: [["off", { ru: "Нет", en: "Off" }], ["accent", { ru: "Акцент", en: "Accent" }], ["custom", { ru: "Свой", en: "Custom" }]] },
    { t: "color", key: "hdr_color", icon: "look", title: { ru: "Цвет подсветки", en: "Glow colour" }, desc: { ru: "Цвет свечения для режима «Свой»", en: "The colour of the glow when Custom is selected" } },
    { t: "stepper", key: "hdr_amount", min: 10, max: 100, step: 5, unit: " %", icon: "look", title: { ru: "Яркость подсветки", en: "Glow strength" }, desc: { ru: "Интенсивность свечения в шапке", en: "How visible the glow in the header is" } },
    { t: "stepper", key: "grad_amount", min: 0, max: 100, step: 10, unit: " %", icon: "look", title: { ru: "Градиент страниц", en: "Page gradient" }, desc: { ru: "Заливка в верхней части страниц плейлистов и артистов", en: "A coloured fill at the top of playlist, artist and Favourites pages" } },
    { t: "switch", key: "fav_follow", icon: "look", title: { ru: "Акцент для «Любимых»", en: "Favourites colour" }, desc: { ru: "Использовать акцентный цвет для обложки и фона «Любимых»", en: "The Favourites cover and background follow the chosen accent colour" } },
    { t: "switch", key: "glass", icon: "look", title: { ru: "Эффект стекла", en: "Glass panels" }, desc: { ru: "Полупрозрачные панели с размытием фона", en: "Panels become translucent and blur what is behind them" } },
    { t: "switch", key: "compact", icon: "look", title: { ru: "Компактный режим", en: "Compact lists" }, desc: { ru: "Уменьшенная высота строк в списках треков", en: "Track rows get shorter, so more fit on screen" } }
  ],
  banners: [
    { t: "switch", key: "fs_bg", icon: "look", title: { ru: "Фон из обложки", en: "Cover background" }, desc: { ru: "В полноэкранном режиме за текстом песни переливается размытая обложка трека", en: "In fullscreen a blurred cover of the track flows behind the lyrics" } },
    { t: "stepper", key: "fs_bg_bright", min: 20, max: 100, step: 4, unit: " %", icon: "look", title: { ru: "Яркость фона", en: "Background brightness" }, desc: { ru: "Насколько светлым будет фон из обложки", en: "How bright the cover background is" } },
    { t: "stepper", key: "fs_bg_blur", min: 20, max: 120, step: 4, unit: " px", icon: "look", title: { ru: "Размытие фона", en: "Background blur" }, desc: { ru: "Насколько сильно размыта обложка на фоне", en: "How strongly the cover in the background is blurred" } },
    { t: "switch", key: "home_hero", icon: "look", title: { ru: "Баннер на главной", en: "Home banner" }, desc: { ru: "Большой баннер с приветствием в верхней части главной страницы", en: "A large greeting banner at the top of the home page" } },
    { t: "stepper", key: "det_op", icon: "look", min: 10, max: 100, step: 5, unit: " %", title: { ru: "Яркость баннера", en: "Banner brightness" }, desc: { ru: "Насколько ярко выглядит цветной баннер у плейлиста", en: "How bright the coloured banner of a playlist looks" } },
    { t: "stepper", key: "det_blur", icon: "look", min: 0, max: 120, step: 8, unit: " px", title: { ru: "Размытие баннера", en: "Banner blur" }, desc: { ru: "Насколько сильно размыта обложка на баннере плейлиста", en: "How strongly the cover on the playlist banner is blurred" } },
    { t: "stepper", key: "det_h", icon: "look", min: 200, max: 600, step: 20, unit: " px", title: { ru: "Высота баннера", en: "Banner height" }, desc: { ru: "Сколько места баннер занимает сверху на странице плейлиста", en: "How much room the banner takes at the top of a playlist page" } },
    { t: "stepper", key: "det_cover", icon: "look", min: 110, max: 220, step: 10, unit: " px", title: { ru: "Размер обложки на баннере", en: "Cover size on the banner" }, desc: { ru: "Размер обложки рядом с названием плейлиста", en: "The size of the cover next to the playlist name" } },
    { t: "stepper", key: "det_radius", icon: "look", min: 0, max: 32, step: 2, unit: " px", title: { ru: "Скругление обложки на баннере", en: "Banner cover corners" }, desc: { ru: "Насколько скруглены углы обложки на баннере", en: "How rounded the corners of the cover on the banner are" } },
    { t: "stepper", key: "fs_bg_speed", min: 8, max: 120, step: 2, unit: " s", icon: "look", title: { ru: "Скорость переливания", en: "Flow speed" }, desc: { ru: "За сколько секунд фон успевает сменить рисунок, чем меньше число, тем быстрее", en: "Seconds the background takes to change its pattern, a smaller number is faster" } }
  ],
  look: [
    { t: "stepper", key: "ui_scale", min: 80, max: 130, step: 5, unit: " %", icon: "look", title: { ru: "Масштаб интерфейса", en: "Interface scale" }, desc: { ru: "Увеличивает или уменьшает всё в приложении сразу", en: "Makes everything in the app larger or smaller at once" } },
    { t: "stepper", key: "ui_weight", min: 300, max: 700, step: 100, unit: "", icon: "look", title: { ru: "Толщина шрифта", en: "Font weight" }, desc: { ru: "Насколько жирным выглядит текст в интерфейсе", en: "How bold the text in the interface looks" } },
    { t: "stepper", key: "ui_radius", min: 0, max: 24, step: 2, unit: " px", icon: "look", title: { ru: "Скругление углов", en: "Corner radius" }, desc: { ru: "Насколько скруглены кнопки, карточки и панели", en: "How rounded buttons, cards and panels are" } },
    { t: "stepper", key: "popup_blur", min: 0, max: 60, step: 4, unit: " px", icon: "look", title: { ru: "Размытие под окнами", en: "Blur behind windows" }, desc: { ru: "Насколько размыто всё, что за меню и диалогами", en: "How blurred everything behind menus and dialogs is" } },
    { t: "choice", key: "motion", icon: "look", opts: [["normal", { ru: "Обычные", en: "Normal" }], ["fast", { ru: "Быстрые", en: "Fast" }], ["off", { ru: "Отключить", en: "Off" }]], title: { ru: "Скорость анимаций", en: "Animation speed" }, desc: { ru: "Как быстро открываются меню, страницы и переходы", en: "How quickly menus, pages and transitions play" } },
    { t: "stepper", key: "tile_w", icon: "look", min: 140, max: 260, step: 10, unit: " px", title: { ru: "Размер карточек в библиотеке", en: "Library card size" }, desc: { ru: "Ширина карточек плейлистов и исполнителей", en: "The width of playlist and artist cards" } },
    { t: "choice", key: "toast_pos", icon: "look", opts: [["top", { ru: "Сверху", en: "Top" }], ["bottom", { ru: "Снизу", en: "Bottom" }]], title: { ru: "Где показывать уведомления", en: "Notification position" }, desc: { ru: "Короткие сообщения появляются сверху или снизу окна", en: "Short messages appear at the top or the bottom of the window" } },
    { t: "switch", key: "scrollbars", icon: "look", title: { ru: "Полосы прокрутки", en: "Scrollbars" }, desc: { ru: "Показывать тонкую полосу справа в списках и на страницах", en: "Show a thin bar on the right of lists and pages" } },
    { t: "choice", key: "font", icon: "text", title: { ru: "Шрифт", en: "Font" }, desc: { ru: "Каким шрифтом написан весь интерфейс", en: "The typeface used across the whole interface" }, opts: [["brand", { ru: "Villife", en: "Villife" }], ["system", { ru: "Система", en: "System" }], ["serif", { ru: "Засечки", en: "Serif" }], ["mono", { ru: "Монозвук", en: "Mono" }]] }
  ],
  player: [
    { t: "choice", key: "pl_bar", icon: "sliders", title: { ru: "Полоса перемотки", en: "Seek bar" }, desc: { ru: "Стиль шкалы воспроизведения в нижней панели", en: "How the time slider in the bottom bar looks" }, opts: [["normal", { ru: "Обычная", en: "Normal" }], ["thin", { ru: "Тонкая", en: "Thin" }], ["round", { ru: "С шариком", en: "With knob" }]] },
    { t: "stepper", key: "pl_art_radius", icon: "look", min: 0, max: 24, step: 2, unit: " px", title: { ru: "Скругление обложки", en: "Player cover corners" }, desc: { ru: "Радиус скругления углов обложки в нижней панели", en: "How rounded the corners of the cover in the bottom bar are" } },
    { t: "switch", key: "pl_time", icon: "clock", title: { ru: "Таймкоды у полосы", en: "Time on the bar" }, desc: { ru: "Отображать текущее и оставшееся время трека", en: "Show elapsed and total time at the edges of the bar" } },
    { t: "choice", key: "pl_cover", icon: "music", title: { ru: "Размер обложки", en: "Player cover size" }, desc: { ru: "Размер миниатюры трека в нижней панели", en: "How large the cover in the bottom bar is" }, opts: [["s", { ru: "Малая", en: "Small" }], ["m", { ru: "Обычная", en: "Normal" }], ["l", { ru: "Большая", en: "Large" }]] },
    { t: "choice", key: "restore", icon: "reset", title: { ru: "При запуске", en: "On launch" }, desc: { ru: "Восстанавливать последний трек или очередь при открытии", en: "What comes back when you open Villife again" }, opts: [["none", { ru: "Ничего", en: "Nothing" }], ["track", { ru: "Трек", en: "Track" }], ["queue", { ru: "Очередь", en: "Queue" }]] },
    { t: "switch", key: "title_track", icon: "text", title: { ru: "Трек в заголовке окна", en: "Track in the window title" }, desc: { ru: "Показывать название и исполнителя в заголовке окна", en: "Title and artist are shown in the window title and on the taskbar" } }
  ],
  miniplayer: [
    { t: "range", key: "mini_opacity", icon: "eye", min: 40, max: 100, step: 5, unit: "%", title: { ru: "Прозрачность мини плеера", en: "Mini player opacity" }, desc: { ru: "Насколько мини плеер просвечивает то, что за ним", en: "How much of what is behind the mini player shows through" } },
    { t: "choice", key: "mini_size", icon: "mini", title: { ru: "Размер мини плеера", en: "Mini player size" }, desc: { ru: "Высота и плотность окна мини плеера", en: "Height and density of the mini player window" }, opts: [["compact", { ru: "Компактный", en: "Compact" }], ["normal", { ru: "Обычный", en: "Normal" }], ["large", { ru: "Крупный", en: "Large" }]] },
    { t: "switch", key: "mini_nav", icon: "music", title: { ru: "Кнопки переключения", en: "Skip buttons" }, desc: { ru: "Кнопки предыдущего и следующего трека в мини плеере", en: "Previous and next track buttons in the mini player" } }
  ],
  custom: [
    { t: "choice", key: "app_bg", icon: "look", title: { ru: "Фон окна", en: "Window background" }, desc: { ru: "Какого цвета фон приложения за всеми панелями", en: "The colour of the app background behind all panels" }, opts: [["black", { ru: "Чёрный", en: "Black" }], ["graphite", { ru: "Графит", en: "Graphite" }], ["accent", { ru: "От акцента", en: "Accent" }]] },
    { t: "switch", key: "vignette", icon: "look", title: { ru: "Затемнение по краям", en: "Edge darkening" }, desc: { ru: "Углы окна становятся чуть темнее, и взгляд держится по центру", en: "The window corners get slightly darker, keeping the eye on the centre" } },
    { t: "css" }
  ],
  privacy: [
    { t: "switch", key: "history", icon: "clock", title: { ru: "Запоминать историю", en: "Remember history" }, desc: { ru: "Villife хранит последние треки и считает статистику, если выключить, новые прослушивания не записываются", en: "Villife keeps recent tracks and counts statistics, when off new plays are not recorded" } },
    { t: "switch", key: "sync", icon: "sync", title: { ru: "Синхронизация аккаунта", en: "Account sync" }, desc: { ru: "Библиотека, избранное и история отправляются на сервер Villife и доступны на других устройствах", en: "Library, favourites and history are sent to the Villife server and available on other devices" } },
    { t: "switch", key: "profile_top", icon: "chart", title: { ru: "Топ исполнителей в профиле", en: "Top artists on profile" }, desc: { ru: "В профиле виден блок с исполнителями, которых ты слушал чаще всего за месяц", en: "Your profile shows a block with the artists you played most this month" } },
    { t: "switch", key: "profile_playlists", icon: "music", title: { ru: "Плейлисты в профиле", en: "Playlists on profile" }, desc: { ru: "В профиле виден блок с твоими открытыми плейлистами", en: "Your profile shows a block with your public playlists" } },
    { t: "button", icon: "trash", danger: true, title: { ru: "Очистить историю", en: "Clear history" }, label: { ru: "Очистить", en: "Clear" }, run: () => vlClearHistory() }
  ],
  notifications: [
    { t: "switch", key: "toasts", icon: "bell", title: { ru: "Сообщения о действиях", en: "Action messages" }, desc: { ru: "Короткие подсказки вроде «Добавлено в плейлист» или «Скопировано», ошибки показываются всегда", en: "Short hints like Added to playlist or Copied, errors are always shown" } },
    { t: "switch", key: "track_toast", icon: "music", title: { ru: "Сообщение о новом треке", en: "New track message" }, desc: { ru: "Когда начинается следующий трек, на пару секунд появляется его название", en: "When the next track starts, its title appears for a couple of seconds" } }
  ],
  integrations: [
    { t: "choice", key: "taste_source", icon: "plug", title: { ru: "Источник «Моего вкуса»", en: "My taste source" }, desc: { ru: "Из какого сервиса берутся рекомендации для волны", en: "Which service recommendations build the wave" }, opts: [["taste", { ru: "Рекомендации", en: "Recommendations" }], ["soundcloud", { ru: "SoundCloud", en: "SoundCloud" }]] },
    { t: "switch", key: "discord", icon: "plug", title: { ru: "Discord", en: "Discord" }, desc: { ru: "В твоём профиле Discord показывается, какой трек ты слушаешь, работает в приложении для Windows", en: "Your Discord profile shows which track you are listening to, works in the Windows app" } }
  ],
  hotkeys: [{ t: "hotkeys" }],
  stats: [{ t: "stats" }],
  workshop: [{ t: "workshop" }]
};

function vlMakeRow(def) {
  const copy = () => '<span class="settings-row-copy"><span class="settings-row-title">' + vlIcon(def.icon) + "<strong>" + esc(L(def.title)) + "</strong></span>" +
    (def.desc ? "<small>" + esc(L(def.desc)) + "</small>" : "") + "</span>";
  let el;
  switch (def.t) {
    case "switch": {
      el = document.createElement("label");
      el.className = "settings-row";
      el.innerHTML = copy() + '<input type="checkbox" class="settings-switch">';
      const box = el.querySelector("input");
      box.checked = vlGet(def.key) === "on";
      box.addEventListener("change", () => vlPut(def.key, box.checked ? "on" : "off"));
      break;
    }
    case "color": {
      el = document.createElement("div");
      el.className = "settings-row";
      el.innerHTML = copy() + '<input type="color" class="settings-color">';
      const input = el.querySelector("input");
      input.value = vlGet(def.key);
      input.addEventListener("input", () => {
        if (def.key === "accent_custom") {
          localStorage.setItem("accent", "custom");
          document.querySelectorAll("[data-theme-accent-choice]").forEach(btn => {
            btn.classList.remove("selected");
            btn.setAttribute("aria-pressed", "false");
          });
        }
        if (def.key === "hdr_color") vlPut("hdr_mode", "custom");
        vlPut(def.key, input.value);
      });
      break;
    }
    case "stepper": {
      el = document.createElement("div");
      el.className = "settings-row";
      el.innerHTML = copy() + '<span class="settings-stepper"><button type="button" data-d="-1" aria-label="-">&minus;</button><output></output><button type="button" data-d="1" aria-label="+">+</button></span>';
      const out = el.querySelector("output");
      const dec = el.querySelector('[data-d="-1"]');
      const inc = el.querySelector('[data-d="1"]');
      const paint = () => {
        const v = Number(vlGet(def.key));
        out.textContent = v + (def.unit || "");
        dec.disabled = v <= def.min;
        inc.disabled = v >= def.max;
      };
      paint();
      el.querySelector(".settings-stepper").addEventListener("click", event => {
        const b = event.target.closest("button");
        if (!b || b.disabled) return;
        const next = Math.min(def.max, Math.max(def.min, Number(vlGet(def.key)) + Number(b.dataset.d) * def.step));
        vlPut(def.key, next);
        paint();
      });
      break;
    }
    case "range": {
      el = document.createElement("label");
      el.className = "settings-row settings-range-row";
      el.innerHTML = copy() + '<span class="settings-range-control"><input type="range" class="slider settings-volume" min="' + def.min + '" max="' + def.max + '" step="' + def.step + '"><output></output></span>';
      const input = el.querySelector("input");
      const out = el.querySelector("output");
      const paint = () => {
        out.textContent = input.value + def.unit;
        input.style.setProperty("--value", Math.round((input.value - def.min) / (def.max - def.min) * 100) + "%");
      };
      input.value = vlGet(def.key);
      paint();
      input.addEventListener("input", () => { paint(); vlPut(def.key, input.value); });
      break;
    }
    case "choice": {
      el = document.createElement("div");
      el.className = "settings-block";
      el.innerHTML = '<h3 class="settings-block-title">' + esc(L(def.title)) + "</h3>" +
        (def.desc ? '<p class="settings-hint">' + esc(L(def.desc)) + "</p>" : "") +
        '<div class="settings-choice-row">' + def.opts.map(option => '<button type="button" class="settings-choice" data-value="' + option[0] + '">' + esc(L(option[1])) + "</button>").join("") + "</div>";
      const paint = () => el.querySelectorAll(".settings-choice").forEach(button => button.classList.toggle("selected", button.dataset.value === vlGet(def.key)));
      paint();
      el.addEventListener("click", event => {
        const button = event.target.closest(".settings-choice");
        if (!button) return;
        vlPut(def.key, button.dataset.value);
        paint();
      });
      break;
    }
    case "button": {
      el = document.createElement("div");
      el.className = "settings-row";
      el.innerHTML = copy() + '<button type="button" class="btn btn-outline' + (def.danger ? " btn-danger" : "") + '">' + esc(L(def.label)) + "</button>";
      el.querySelector("button").addEventListener("click", () => def.run(el));
      break;
    }
    case "output": el = vlOutputRow(); break;
    case "css": el = vlCssBlock(); break;
    case "hotkeys": el = vlHotkeysBlock(); break;
    case "stats": el = document.createElement("div"); el.className = "settings-block vl-stats"; el.dataset.vlStats = "1"; break;
    case "workshop": el = document.createElement("div"); el.className = "workshop"; el.id = "workshop-root"; break;
  }
  el.dataset.vlGen = "1";
  return el;
}

function buildSettingsNav() {
  const host = $("settings-nav-groups");
  const current = document.querySelector(".settings-nav-item.active");
  const active = current ? current.dataset.settingsTab : (document.querySelector(".settings-section.active") || {}).dataset?.settingsPanel || "look";
  host.innerHTML = '<div class="settings-nav-list">' + VL_NAV.map(group =>
    group.tabs.map(id => '<button class="settings-nav-item' + (id === active ? " active" : "") + '" type="button" data-settings-tab="' + id + '">' +
      '<svg class="sl" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + (VL_NAV_ICONS[id] || "") + "</svg><span>" + esc(L(VL_TABS[id].title)) + "</span></button>").join("")).join("") + "</div>";
}

function buildSettingsExtras() {
  const panel = document.querySelector(".settings-panel");
  panel.querySelectorAll("[data-vl-gen]").forEach(node => node.remove());
  Object.keys(VL_TABS).forEach(id => {
    let section = panel.querySelector('[data-settings-panel="' + id + '"]');
    if (!section) {
      section = document.createElement("section");
      section.className = "settings-section";
      section.dataset.settingsPanel = id;
      section.innerHTML = '<h2><svg class="sl" viewBox="0 0 24 24" aria-hidden="true">' + (VL_ICONS[VL_TABS[id].icon] || "") + '</svg><span data-vl-title="' + id + '"></span></h2>' +
        '<p class="settings-description" data-vl-desc="' + id + '"></p>';
      panel.appendChild(section);
    }
    const title = section.querySelector("[data-vl-title]");
    if (title) title.textContent = L(VL_TABS[id].title);
    const desc = section.querySelector("[data-vl-desc]");
    if (desc) desc.textContent = L(VL_TABS[id].desc || "");
    (VL_ROWS[id] || []).forEach(def => section.appendChild(vlMakeRow(def)));
  });
  const lookSection = panel.querySelector('[data-settings-panel="look"]');
  const themeSection = panel.querySelector('[data-settings-panel="theme"]');
  if (lookSection && themeSection && !themeSection.querySelector(".theme-mode-grid")) {
    ["theme-mode-grid", "theme-accent-section"].forEach(cls => {
      const node = lookSection.querySelector("." + cls);
      if (node) themeSection.appendChild(node);
    });
    const oldTint = lookSection.querySelector(".header-tint-row");
    if (oldTint) oldTint.remove();
    lookSection.querySelectorAll('[data-pref="corners"], [data-pref="text"], [data-pref="dock"]').forEach(btn => {
      const block = btn.closest(".settings-block");
      if (block) block.remove();
    });
  }
  const accountHeading = document.querySelector('[data-settings-panel="account"] h2 span');
  if (accountHeading) accountHeading.textContent = L(VL_TABS.account.title);
  buildSettingsNav();
}

function vlOnTab(tab) {
  if (tab === "stats") renderStats();
  else if (tab === "audio") fillOutputDevices();
  else if (tab === "workshop" && typeof workshopOpen === "function") workshopOpen();
  else if (tab === "hotkeys") renderHotkeys();
}

function vlApply(key) {
  const root = document.documentElement;
  const value = vlGet(key);
  switch (key) {
    case "normalize": applyFxNodes(); if (value === "on") applyFx(); break;
    case "mono": applyFxNodes(); break;
    case "muffle": applyFx(); break;
    case "output": applyAudioOutput(); break;
    case "power_save": updatePowerSave(); break;
    case "global_keys": vlSyncGlobalKeys(); break;
    case "font": root.dataset.font = value; break;
    case "accent_custom": if ((localStorage.getItem("accent") || "") === "custom") applyAccentNow(); break;
    case "hdr_mode": case "hdr_color": case "hdr_amount": applyHeaderTint(); break;
    case "grad_amount": root.style.setProperty("--detail-grad", String(Number(value) / 100)); break;
    case "fav_follow": applyFavAccent(); break;
    case "glass": root.dataset.glass = value; break;
    case "compact": root.dataset.compact = value; break;
    case "track_art": case "track_art_shape": case "track_dur": case "track_hover": case "track_playing_accent": case "track_dividers": case "home_hero": case "app_bg": case "vignette": case "motion": case "toast_pos":
      root.dataset[key.replace(/_([a-z])/g, (m, c) => c.toUpperCase())] = value; if (key === "motion") applyMotion(value); break;
    case "track_art_size": root.style.setProperty("--row-art-size", value + "px"); break;
    case "track_title_size": root.style.setProperty("--row-title-size", value + "px"); break;
    case "track_gap": root.style.setProperty("--row-gap", value + "px"); break;
    case "det_op": root.style.setProperty("--det-op", String(Number(value) / 100)); break;
    case "det_blur": root.style.setProperty("--det-blur", value + "px"); break;
    case "det_h": root.style.setProperty("--det-h", value + "px"); break;
    case "det_cover": root.style.setProperty("--det-cover", value + "px"); break;
    case "det_radius": root.style.setProperty("--det-radius", value + "px"); break;
    case "tile_w": root.style.setProperty("--tile-w", value + "px"); break;
    case "pl_art_radius": root.style.setProperty("--pl-art-radius", value + "px"); break;
    case "ui_scale": root.style.fontSize = (16 * Number(value) / 100) + "px"; break;
    case "ui_weight": root.style.setProperty("--ui-weight", value); break;
    case "ui_radius": root.style.setProperty("--radius", (Number(value) / 16) + "rem"); break;
    case "popup_blur": root.style.setProperty("--popup-blur", value + "px"); break;
    case "scrollbars": root.dataset.scrollbars = value; break;
    case "fs_bg": root.dataset.fsBg = value; break;
    case "fs_bg_blur": root.style.setProperty("--np-bg-blur", value + "px"); break;
    case "fs_bg_bright": root.style.setProperty("--np-bg-bright", String(Number(value) / 100)); break;
    case "fs_bg_speed": root.style.setProperty("--np-speed", value + "s"); break;
    case "pl_bar": root.dataset.bar = value; break;
    case "pl_time": root.dataset.plTime = value; break;
    case "pl_cover": root.dataset.plCover = value; break;
    case "mini_opacity": root.style.setProperty("--mini-opacity", String(Number(value) / 100)); break;
    case "mini_size": root.dataset.miniSize = value; break;
    case "mini_nav": root.dataset.miniNav = value; break;
    case "profile_top": root.dataset.profileTop = value; break;
    case "profile_playlists": root.dataset.profilePlaylists = value; break;
    case "custom_css": applyCustomCss(); break;
    case "discord": updateDiscordPresence(); break;
    case "title_track": updateWindowTitle(); break;
    case "restore": saveSession(); break;
  }
}
function applyMotion(value) {
  const root = document.documentElement;
  root.style.setProperty("--t-fast", value === "fast" ? "70ms" : "140ms");
  root.style.setProperty("--t-base", value === "fast" ? "110ms" : "");
  root.style.setProperty("--t-slow", value === "fast" ? "160ms" : "320ms");
  if (value !== "fast") root.style.removeProperty("--t-base");
}
function vlApplyAll() {
  ["track_art", "track_art_shape", "track_art_size", "track_title_size", "track_dur", "track_hover", "track_playing_accent", "track_dividers", "track_gap", "home_hero", "det_op", "det_blur", "det_h", "det_cover", "det_radius", "app_bg", "vignette", "motion", "toast_pos", "tile_w", "pl_art_radius"].forEach(vlApply);
  ["accent_custom", "hdr_mode", "hdr_color", "hdr_amount", "grad_amount", "fav_follow", "glass", "compact", "ui_scale", "ui_weight", "ui_radius", "popup_blur", "scrollbars", "fs_bg", "fs_bg_blur", "fs_bg_bright", "fs_bg_speed", "font", "pl_bar", "pl_time", "pl_cover", "mini_opacity", "mini_size", "mini_nav", "profile_top", "profile_playlists", "custom_css", "power_save", "title_track"].forEach(vlApply);
}

function updatePowerSave() {
  const mode = vlGet("power_save");
  const on = (mode === "minimized" && document.hidden) || (mode === "background" && (document.hidden || !document.hasFocus()));
  document.documentElement.classList.toggle("power-save", on);
}
document.addEventListener("visibilitychange", updatePowerSave);
window.addEventListener("blur", updatePowerSave);
window.addEventListener("focus", updatePowerSave);

function updateWindowTitle() {
  const track = qIndex >= 0 ? queue[qIndex] : null;
  document.title = vlGet("title_track") === "on" && track ? (track.title || "Villife") + (track.artist ? " — " + track.artist : "") : "Villife";
}

function vlSanitizeCss(css) {
  return String(css || "").slice(0, 20000)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/@import[^;]*;?/gi, "")
    .replace(/expression\s*\(/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/behavior\s*:/gi, "")
    .replace(/-moz-binding\s*:/gi, "")
    .replace(/url\(\s*(['"]?)\s*(?!data:image\/)[^)]*\)/gi, "none");
}
function applyCustomCss() {
  let style = document.getElementById("vl-user-css");
  if (!style) {
    style = document.createElement("style");
    style.id = "vl-user-css";
    document.head.appendChild(style);
  }
  style.textContent = vlSanitizeCss(vlGet("custom_css"));
}
function vlCssBlock() {
  const el = document.createElement("div");
  el.className = "settings-block vl-css";
  el.innerHTML = '<h3 class="settings-block-title">' + (lang === "en" ? "Custom CSS" : "Свой CSS") + '</h3><p class="settings-hint">' +
    (lang === "en" ? "Tweak any part of the interface. Links to outside files are removed for safety." : "Свои стили для любых частей интерфейса, ссылки на внешние файлы удаляются из соображений безопасности") +
    '</p><textarea class="vl-css-input" spellcheck="false" placeholder=":root { --radius: 1rem; }"></textarea><div class="settings-choice-row"><button type="button" class="settings-choice" data-act="apply">' +
    (lang === "en" ? "Apply" : "Применить") + '</button><button type="button" class="settings-choice" data-act="clear">' + (lang === "en" ? "Clear" : "Очистить") + "</button></div>";
  const area = el.querySelector("textarea");
  area.value = vlGet("custom_css");
  el.addEventListener("click", event => {
    const button = event.target.closest("[data-act]");
    if (!button) return;
    if (button.dataset.act === "clear") area.value = "";
    vlPut("custom_css", area.value);
    toast(lang === "en" ? "Saved" : "Сохранено");
  });
  return el;
}

function vlOutputRow() {
  const el = document.createElement("label");
  el.className = "settings-row";
  el.innerHTML = '<span class="settings-row-copy"><span class="settings-row-title">' + vlIcon("audio") + "<strong>" + (lang === "en" ? "Output device selection" : "Устройство вывода") +
    "</strong></span><small>" + (lang === "en" ? "Speakers or headphones for Villife only" : "Выбор устройства вывода") + '</small></span><select class="settings-select vl-output"></select>';
  const select = el.querySelector("select");
  select.addEventListener("change", () => vlPut("output", select.value));
  if (!(HTMLMediaElement.prototype.setSinkId) || !navigator.mediaDevices) el.hidden = true;
  return el;
}
async function fillOutputDevices() {
  const select = document.querySelector(".vl-output");
  if (!select || !navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  try {
    const devices = (await navigator.mediaDevices.enumerateDevices()).filter(device => device.kind === "audiooutput");
    const saved = vlGet("output");
    select.innerHTML = '<option value="">' + (lang === "en" ? "System default" : "По умолчанию") + "</option>" +
      devices.filter(device => device.deviceId && device.deviceId !== "default").map((device, index) =>
        '<option value="' + esc(device.deviceId) + '">' + esc(device.label || (lang === "en" ? "Device " : "Устройство ") + (index + 1)) + "</option>").join("");
    select.value = devices.some(device => device.deviceId === saved) ? saved : "";
  } catch (error) {}
}
async function applyAudioOutput() {
  const id = vlGet("output") || "";
  [audio, standbyAudio].forEach(element => {
    if (typeof element.setSinkId === "function") element.setSinkId(id).catch(() => {});
  });
  if (audioContext && typeof audioContext.setSinkId === "function") {
    try { await audioContext.setSinkId(id); } catch (error) {}
  }
}

async function vlSyncNow() {
  const user = await vlSyncSession();
  if (!user) {
    toast(lang === "en" ? "Sign in to sync" : "Войди в аккаунт, чтобы синхронизировать", "info");
    return;
  }
  try {
    if (await vlSyncPull()) { location.reload(); return; }
    await vlSyncPush();
    toast(lang === "en" ? "Everything is up to date" : "Всё синхронизировано");
  } catch (error) {
    toast(lang === "en" ? "Sync is unavailable" : "Синхронизация недоступна", "info");
  }
}
async function vlClearHistory() {
  if (!(await openAppConfirm(lang === "en" ? "Clear listening history and statistics?" : "Очистить историю прослушивания и статистику?"))) return;
  historyTracks = [];
  localStorage.removeItem("history");
  localStorage.removeItem("vl_stats");
  if (view === "history") renderHistory();
  if (view === "search" && !lastQuery.trim()) renderRecentHome();
  renderStats();
  vlSyncSchedule();
}
async function vlResetAll() {
  if (!(await openAppConfirm(lang === "en" ? "Reset all settings? Your library stays" : "Сбросить все настройки? Библиотека останется"))) return;
  const drop = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && (/^(vl_s_|pref_|bg_|vl_fx|vl_eq|vl_track_fx|vl_hotkeys|vl_ws_)/.test(key) || key === "theme" || key === "accent" || key === "header_tint")) drop.push(key);
  }
  drop.forEach(key => localStorage.removeItem(key));
  location.reload();
}

function vlStatsLoad() {
  const value = fxRead("vl_stats", null);
  return value && typeof value === "object" ? value : { plays: 0, seconds: 0, since: Date.now(), tracks: {}, artists: {} };
}
function vlStatsRecord(track) {
  if (!track || vlGet("history") === "off") return;
  const stats = vlStatsLoad();
  stats.plays = (stats.plays || 0) + 1;
  stats.seconds = (stats.seconds || 0) + Math.max(0, Number(track.duration) || 0);
  const key = fxTrackKey(track);
  const entry = stats.tracks[key] || { n: 0, title: track.title || "", artist: track.artist || "" };
  entry.n += 1;
  stats.tracks[key] = entry;
  String(track.artist || "").split(",").map(name => name.trim()).filter(Boolean).forEach(name => {
    stats.artists[name] = (stats.artists[name] || 0) + 1;
  });
  const keys = Object.keys(stats.tracks);
  if (keys.length > 400) {
    keys.sort((a, b) => stats.tracks[a].n - stats.tracks[b].n).slice(0, keys.length - 300).forEach(old => delete stats.tracks[old]);
  }
  fxWrite("vl_stats", stats);
}
function renderStats() {
  const host = document.querySelector("[data-vl-stats]");
  if (!host) return;
  const stats = vlStatsLoad();
  const en = lang === "en";
  const hours = stats.seconds / 3600;
  const time = hours >= 1 ? hours.toFixed(1).replace(/\.0$/, "") + (en ? " h" : " ч") : Math.round(stats.seconds / 60) + (en ? " min" : " мин");
  const top = Object.keys(stats.tracks).map(key => stats.tracks[key]).sort((a, b) => b.n - a.n).slice(0, 5);
  const artists = Object.keys(stats.artists).map(name => ({ name, n: stats.artists[name] })).sort((a, b) => b.n - a.n).slice(0, 5);
  const card = (value, label) => '<div class="settings-stat vl-stat"><strong>' + esc(String(value)) + "</strong><span>" + esc(label) + "</span></div>";
  const list = (items, title, line) => '<h3 class="settings-block-title">' + title + "</h3>" + (items.length
    ? '<ol class="vl-top">' + items.map((item, index) => "<li><i>" + (index + 1) + "</i>" + line(item) + "</li>").join("") + "</ol>"
    : '<p class="settings-hint">' + (en ? "Nothing yet — play a few tracks" : "Пока пусто — послушай несколько треков") + "</p>");
  host.innerHTML =
    '<div class="vl-stat-grid">' + card(stats.plays, en ? "plays" : "прослушиваний") + card(time, en ? "listened" : "музыки") + card(lib.length, en ? "in library" : "в библиотеке") +
    card(favorites.length, en ? "favourites" : "в избранном") + card(savedPlaylists.length, en ? "playlists" : "плейлистов") + card(Object.keys(stats.artists).length, en ? "artists" : "исполнителей") + "</div>" +
    list(top, en ? "Top tracks" : "Топ треков", item => "<span>" + esc(item.title) + "<small>" + esc(item.artist) + "</small></span><b>" + item.n + "×</b>") +
    list(artists, en ? "Top artists" : "Топ исполнителей", item => "<span>" + esc(item.name) + "</span><b>" + item.n + "×</b>") +
    '<p class="settings-hint">' + (en ? "Counted from the day this feature appeared; time is estimated from track lengths" : "Считается с момента появления этой функции, время оценивается по длине треков") + "</p>";
}

const VL_HOTKEYS = [
  ["play", { ru: "Пауза / воспроизведение", en: "Play / pause" }, "Space"],
  ["next", { ru: "Следующий трек", en: "Next track" }, "KeyN"],
  ["prev", { ru: "Предыдущий трек", en: "Previous track" }, "KeyP"],
  ["back", { ru: "Назад на 5 секунд", en: "Back 5 seconds" }, "ArrowLeft"],
  ["fwd", { ru: "Вперёд на 5 секунд", en: "Forward 5 seconds" }, "ArrowRight"],
  ["volup", { ru: "Громче", en: "Volume up" }, "Ctrl+ArrowUp"],
  ["voldown", { ru: "Тише", en: "Volume down" }, "Ctrl+ArrowDown"],
  ["mute", { ru: "Выключить звук", en: "Mute" }, "KeyM"],
  ["like", { ru: "В избранное", en: "Like" }, "KeyL"],
  ["shuffle", { ru: "Перемешать", en: "Shuffle" }, "KeyS"],
  ["repeat", { ru: "Повтор", en: "Repeat" }, "KeyR"],
  ["fx", { ru: "Эквалайзер", en: "Equalizer" }, "KeyT"],
  ["mini", { ru: "Мини-плеер", en: "Mini player" }, "KeyI"],
  ["lyrics", { ru: "Текст песни", en: "Lyrics" }, "KeyE"]
];
const VL_GLOBAL_DEFAULTS = { play: "Ctrl+Alt+Space", next: "Ctrl+Alt+ArrowRight", prev: "Ctrl+Alt+ArrowLeft", volup: "Ctrl+Alt+ArrowUp", voldown: "Ctrl+Alt+ArrowDown", mute: "Ctrl+Alt+KeyM", like: "Ctrl+Alt+KeyL" };
let vlGlobal = Object.assign({}, VL_GLOBAL_DEFAULTS, fxRead("vl_hotkeys_g", {}));
function vlSyncGlobalKeys() {
  try {
    const map = vlGet("global_keys") === "on" ? vlGlobal : {};
    const clean = {};
    Object.keys(map).forEach(name => { if (map[name] && /(^|\+)(Ctrl|Alt)\+/.test(map[name])) clean[name] = map[name]; });
    sendWindowCommand("hotkeys:" + JSON.stringify(clean));
  } catch (error) {}
}
if (window.chrome && window.chrome.webview) {
  window.chrome.webview.addEventListener("message", event => {
    const data = typeof event.data === "string" ? event.data : "";
    if (data.indexOf("villife-hotkey:") === 0) vlRunAction(data.slice(15));
    else if (data.indexOf("villife-update:") === 0) vlUpdateMessage(data.slice(15));
  });
}
let vlKeys = Object.assign({}, ...VL_HOTKEYS.map(item => ({ [item[0]]: item[2] })), fxRead("vl_hotkeys", {}));
let vlCapture = null;

function vlCombo(event) {
  if (["Control", "Shift", "Alt", "Meta"].includes(event.key)) return "";
  return (event.ctrlKey ? "Ctrl+" : "") + (event.altKey ? "Alt+" : "") + (event.shiftKey ? "Shift+" : "") + event.code;
}
function vlComboLabel(combo) {
  if (!combo) return lang === "en" ? "—" : "—";
  return combo.split("+").map(part => part === "Space" ? (lang === "en" ? "Space" : "Пробел") :
    part.replace(/^Key/, "").replace(/^Digit/, "").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓")).join(" + ");
}
function vlHotkeysBlock() {
  const el = document.createElement("div");
  el.className = "settings-block vl-hotkeys";
  el.dataset.vlHotkeys = "1";
  el.addEventListener("click", event => {
    const reset = event.target.closest("[data-hk-reset]");
    if (reset) {
      vlKeys = Object.assign({}, ...VL_HOTKEYS.map(item => ({ [item[0]]: item[2] })));
      vlGlobal = Object.assign({}, VL_GLOBAL_DEFAULTS);
      fxWrite("vl_hotkeys", vlKeys);
      fxWrite("vl_hotkeys_g", vlGlobal);
      vlSyncGlobalKeys();
      vlCapture = null;
      renderHotkeys();
      return;
    }
    const button = event.target.closest("[data-hk]");
    if (!button) return;
    vlCapture = button.dataset.hk;
    renderHotkeys();
  });
  return el;
}
function renderHotkeys() {
  const host = document.querySelector("[data-vl-hotkeys]");
  if (!host) return;
  const en = lang === "en";
  const cell = (id, combo) => '<button type="button" class="vl-hk-btn' + (vlCapture === id ? " is-capturing" : "") + '" data-hk="' + id + '">' +
    (vlCapture === id ? (en ? "Press keys…" : "Нажми клавиши…") : esc(vlComboLabel(combo))) + "</button>";
  host.innerHTML = '<div class="vl-hk vl-hk-head"><span></span><b>' + (en ? "In window" : "В окне") + "</b><b>" + (en ? "Anywhere" : "Везде") + "</b></div>" +
    VL_HOTKEYS.map(item => {
      const name = item[0];
      const globalCell = name in VL_GLOBAL_DEFAULTS ? cell("g:" + name, vlGlobal[name]) : '<span class="vl-hk-none">—</span>';
      return '<div class="vl-hk"><span>' + esc(L(item[1])) + "</span>" + cell(name, vlKeys[name]) + globalCell + "</div>";
    }).join("") +
    '<p class="settings-hint">' + (en ? "“Anywhere” shortcuts need Ctrl or Alt so they do not break typing in other apps" : "Сочетания «Везде» должны содержать Ctrl или Alt, чтобы не мешать печатать в других программах") + "</p>" +
    '<div class="settings-choice-row"><button type="button" class="settings-choice" data-hk-reset="1">' + (en ? "Reset to default" : "Сбросить по умолчанию") + "</button></div>";
}
window.addEventListener("keydown", event => {
  if (!vlCapture) return;
  event.preventDefault();
  event.stopPropagation();
  const isGlobal = vlCapture.indexOf("g:") === 0;
  const name = isGlobal ? vlCapture.slice(2) : vlCapture;
  const store = isGlobal ? vlGlobal : vlKeys;
  const save = () => { fxWrite(isGlobal ? "vl_hotkeys_g" : "vl_hotkeys", store); if (isGlobal) vlSyncGlobalKeys(); };
  if (event.key === "Escape") {
    vlCapture = null;
  } else if (event.key === "Backspace" || event.key === "Delete") {
    store[name] = "";
    save();
    vlCapture = null;
  } else {
    const combo = vlCombo(event);
    if (!combo) return;
    if (isGlobal && !(event.ctrlKey || event.altKey)) {
      toast(lang === "en" ? "Add Ctrl or Alt for a shortcut that works anywhere" : "Для «Везде» добавь Ctrl или Alt", "info", 2200);
      return;
    }
    Object.keys(store).forEach(key => { if (store[key] === combo) store[key] = ""; });
    store[name] = combo;
    save();
    vlCapture = null;
  }
  renderHotkeys();
}, true);

function vlHandleHotkey(event) {
  const combo = vlCombo(event);
  if (!combo) return;
  const action = Object.keys(vlKeys).find(name => vlKeys[name] === combo) || Object.keys(vlGlobal).find(name => vlGlobal[name] === combo && vlGet("global_keys") === "on");
  if (!action) return;
  event.preventDefault();
  vlRunAction(action);
}
function vlRunAction(action) {
  const hasTrack = qIndex >= 0 && queue[qIndex];
  switch (action) {
    case "play": togglePlay(); break;
    case "next": step(1); break;
    case "prev": previousTrack(); break;
    case "back": if (hasTrack) seekAudio(Math.max(0, audio.currentTime - 5)); break;
    case "fwd": if (hasTrack && Number.isFinite(audio.duration)) seekAudio(Math.min(audio.duration, audio.currentTime + 5)); break;
    case "volup": case "voldown":
      setPlaybackMuted(false);
      setPlaybackVolume(audio.volume + (action === "volup" ? 0.05 : -0.05));
      updateMuteIcon();
      break;
    case "mute": togglePlaybackMute(); break;
    case "like": if (hasTrack) toggleFavorite(queue[qIndex]); break;
    case "shuffle": toggleShuffle(); break;
    case "repeat": cycleRepeatMode(); break;
    case "fx": if (!$("player").classList.contains("off")) setFxPopover(!fxPopoverOpen()); break;
    case "mini": if (hasTrack) toggleMiniPlayer(); break;
    case "lyrics": $("pl-open-now-playing").click(); break;
  }
}

function saveSession() {
  const mode = vlGet("restore");
  if (mode === "none" || qIndex < 0 || !queue[qIndex]) return;
  try {
    const from = mode === "queue" ? Math.max(0, qIndex - 5) : qIndex;
    const to = mode === "queue" ? qIndex + 50 : qIndex + 1;
    fxWrite("vl_session", { queue: queue.slice(from, to), index: qIndex - from, time: Math.floor(audio.currentTime || 0) });
  } catch (error) {}
}
function restoreSession() {
  const mode = vlGet("restore");
  if (mode === "none" || qIndex >= 0) return;
  const data = fxRead("vl_session", null);
  if (!data || !Array.isArray(data.queue) || !data.queue.length) return;
  const list = data.queue.filter(track => track && typeof track === "object");
  const index = Math.min(list.length - 1, Math.max(0, Number(data.index) || 0));
  const track = list[index];
  if (!track || !trackSrc(track)) return;
  queue = list;
  qIndex = index;
  loadTrack(track);
  const time = Number(data.time) || 0;
  if (time > 1) audio.addEventListener("loadedmetadata", () => { try { audio.currentTime = time; } catch (error) {} }, { once: true });
  renderPlayer();
  refreshViews();
}
setInterval(saveSession, 5000);
window.addEventListener("pagehide", saveSession);

function initSettingsExtras() {
  buildSettingsExtras();
  $("settings-nav-groups").addEventListener("click", event => {
    const item = event.target.closest(".settings-nav-item");
    if (!item) return;
    activateSettingsTab(item.dataset.settingsTab);
    updateSettingsSearch();
  });
  vlApplyAll();
  fillOutputDevices();
  vlSyncGlobalKeys();
}

bindAudioEvents(audio);
bindAudioEvents(standbyAudio);

setupSidebarResize();
setupMediaSession();
initFxUi();

const VL_REPO = "whatawhere/villife";
let vlUpd = null;
function vlVerNum(text) {
  const m = /(\d+)\.(\d+)\.(\d+)/.exec(String(text || ""));
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}
function vlVerNewer(a, b) {
  for (let i = 0; i < 3; i++) { if (a[i] !== b[i]) return a[i] > b[i]; }
  return false;
}
function vlUpdateText(key) {
  const en = lang === "en";
  const map = {
    title: en ? "Version " + (vlUpd && vlUpd.version) + " is out" : "Вышла версия " + (vlUpd && vlUpd.version),
    update: en ? "Update" : "Обновить", later: en ? "Later" : "Позже", open: en ? "Open release" : "Открыть релиз",
    loading: en ? "Downloading…" : "Загрузка…", installing: en ? "Installing, Villife will restart…" : "Установка, Villife перезапустится…",
    error: en ? "Update failed" : "Не удалось обновиться", retry: en ? "Try again" : "Повторить",
    none: en ? "You have the latest version" : "У тебя последняя версия", fail: en ? "Could not check for updates" : "Не удалось проверить обновления"
  };
  return map[key];
}
function vlUpdateRender() {
  let el = document.getElementById("vl-update");
  if (!vlUpd || vlUpd.hidden) { if (el) el.remove(); return; }
  if (!el) {
    el = document.createElement("div");
    el.id = "vl-update";
    el.setAttribute("role", "status");
    el.addEventListener("click", event => {
      const act = event.target.closest("[data-upd]");
      if (!act) return;
      if (act.dataset.upd === "later") { vlUpd.hidden = true; vlUpdateRender(); }
      else if (act.dataset.upd === "go") vlUpdateStart();
      else if (act.dataset.upd === "open") window.open(vlUpd.page, "_blank");
    });
    document.body.appendChild(el);
  }
  const canInstall = !!(window.VL_APP && window.VL_APP.installed && vlUpd.url);
  let body;
  if (vlUpd.state === "loading") {
    body = '<span class="vl-upd-spin" aria-hidden="true"></span><div class="vl-upd-copy"><strong>' + esc(vlUpdateText(vlUpd.percent >= 100 ? "installing" : "loading")) + '</strong><div class="vl-upd-bar"><i style="width:' + Math.max(3, vlUpd.percent || 0) + '%"></i></div></div>';
  } else {
    body = '<div class="vl-upd-copy"><strong>' + esc(vlUpd.state === "error" ? vlUpdateText("error") : vlUpdateText("title")) + "</strong>" +
      (vlUpd.error ? "<small>" + esc(vlUpd.error) + "</small>" : "<small>" + esc(vlUpd.tag) + "</small>") + "</div>" +
      '<div class="vl-upd-actions"><button type="button" class="btn btn-ghost" data-upd="later">' + esc(vlUpdateText("later")) + "</button>" +
      '<button type="button" class="btn vl-upd-main" data-upd="' + (canInstall ? "go" : "open") + '">' + esc(vlUpdateText(vlUpd.state === "error" ? "retry" : canInstall ? "update" : "open")) + "</button></div>";
  }
  el.innerHTML = body;
}
async function vlUpdateCheck(manual) {
  const current = window.VL_APP && vlVerNum(window.VL_APP.version);
  if (!current || (current[0] === 0 && current[1] === 0 && current[2] === 0)) {
    if (manual) toast(lang === "en" ? "Updates are available in the Windows app" : "Обновления доступны в приложении для Windows", "info", 2400);
    return;
  }
  try {
    const response = await fetch("https://api.github.com/repos/" + VL_REPO + "/releases?per_page=8", { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) throw new Error("http " + response.status);
    const list = await response.json();
    const release = (Array.isArray(list) ? list : []).find(item => item && !item.draft && !item.prerelease && vlVerNum(item.tag_name));
    const latest = release && vlVerNum(release.tag_name);
    if (!latest || !vlVerNewer(latest, current)) {
      if (manual) toast(vlUpdateText("none"), "success", 2200);
      return;
    }
    const asset = (release.assets || []).find(item => item && item.name === "VillifeSetup.exe");
    vlUpd = { tag: release.tag_name, version: latest.join("."), url: asset ? asset.browser_download_url : "", page: release.html_url, state: "ready", percent: 0, hidden: false };
    vlUpdateRender();
  } catch (error) {
    if (manual) toast(vlUpdateText("fail"), "error", 2400);
  }
}
function vlUpdateStart() {
  if (!vlUpd || !vlUpd.url) return;
  vlUpd.state = "loading";
  vlUpd.percent = 0;
  vlUpd.error = "";
  vlUpdateRender();
  sendWindowCommand("update-install:" + vlUpd.url);
}
function vlUpdateMessage(data) {
  if (!vlUpd) return;
  if (data.indexOf("progress:") === 0) {
    vlUpd.state = "loading";
    vlUpd.percent = Number(data.slice(9)) || 0;
  } else if (data.indexOf("error:") === 0) {
    vlUpd.state = "error";
    vlUpd.error = data.slice(6);
    vlUpd.hidden = false;
  }
  vlUpdateRender();
}
function vlUpdateInit() {
  if (vlGet("auto_update") !== "on") return;
  setTimeout(() => vlUpdateCheck(false), 6000);
}

initSettingsExtras();
vlUpdateInit();
window.__settingsReady = true;

const VL_SYNC_API = window.VL_API || "https://api.villife.org";
let vlSyncUser = null;
let vlCsrfTokenValue = null;
let vlSyncUnavailable = false;
var vlSyncTimer = null;

async function vlSyncSession(force) {
  if (!VL_SYNC_API || vlSyncUser || vlSyncUnavailable) return vlSyncUser;
  if (!force && localStorage.getItem("session") !== "active") return null;
  try {
    const response = await fetch(VL_SYNC_API + "/auth/me", { credentials: "include" });
    if (response.status === 401 || response.status === 403) {
      vlSyncUnavailable = true;
      localStorage.setItem("session", "inactive");
      return null;
    }
    if (!response.ok) return null;
    vlSyncUser = await response.json();
  } catch (error) {
    vlSyncUnavailable = true;
    return null;
  }
  vlAdoptAccount(vlSyncUser);
  return vlSyncUser;
}

function vlAdoptAccount(user) {
  try {
    if (!user) return;
    const account = loadAccount() || {};
    if (account.name || account.username) return;
    const nick = String(user.displayName || "").trim() || String(user.email || "").split("@")[0];
    if (!nick) return;
    account.name = nick;
    account.username = String(user.displayName || "").trim();
    account.email = user.email || "";
    localStorage.setItem("account", JSON.stringify(account));
    if (typeof renderAccount === "function") renderAccount();
  } catch (error) {}
}

async function vlSyncCsrf() {
  if (vlCsrfTokenValue) return vlCsrfTokenValue;
  if (vlSyncUnavailable || localStorage.getItem("session") !== "active") return null;
  const response = await fetch(VL_SYNC_API + "/auth/csrf", { credentials: "include" });
  const result = await response.json();
  vlCsrfTokenValue = result.token;
  return vlCsrfTokenValue;
}

async function villifeSignOut() {
  if (vlSyncTimer) {
    clearInterval(vlSyncTimer);
    vlSyncTimer = null;
  }
  try {
    await fetch(VL_SYNC_API + "/auth/logout", {
      method: "POST",
      credentials: "include",
      headers: { "X-CSRF-Token": await vlSyncCsrf() }
    });
  } catch (error) {
  }
  vlSyncUser = null;
  vlCsrfTokenValue = "";
  localStorage.removeItem("account");
  localStorage.setItem("session", "inactive");
  localStorage.removeItem("social");
  localStorage.removeItem("sync");
  localStorage.removeItem("welcome");
  if (typeof renderAccount === "function") renderAccount();
  location.reload();
}
window.villifeSignOut = villifeSignOut;

function vlSyncData() {
  return {
    favorites: favorites,
    playlists: savedPlaylists,
    history: historyTracks,
    account: JSON.parse(localStorage.getItem("account") || "null")
  };
}

function vlApplyData(data) {
  if (data.favorites) localStorage.setItem("favorites", JSON.stringify(data.favorites));
  if (data.playlists) localStorage.setItem("playlists", JSON.stringify(data.playlists));
  if (data.history) localStorage.setItem("history", JSON.stringify(data.history));
  if (data.account) localStorage.setItem("account", JSON.stringify(data.account));
}

async function vlSyncPull() {
  if (vlGet("sync") === "off") return false;
  const user = await vlSyncSession();
  if (!user) return false;
  const response = await fetch(VL_SYNC_API + "/sync/" + encodeURIComponent(user.id), { credentials: "include" });
  if (!response.ok) return false;
  const result = await response.json();
  if (!result || !result.data) return false;
  if (result.updatedAt === (localStorage.getItem("sync") || "")) return false;
  vlApplyData(result.data);
  localStorage.setItem("sync", result.updatedAt);
  return true;
}

let vlSyncFailures = 0;
function vlSyncError(error) {
  vlSyncFailures += 1;
  console.error("Villife sync failed", error);
  if (vlSyncFailures === 3) toast("Синхронизация недоступна — данные остались на устройстве");
}

async function vlSyncPush() {
  if (vlGet("sync") === "off") return;
  const user = await vlSyncSession();
  if (!user) return;
  const token = await vlSyncCsrf();
  if (!token) return;
  const response = await fetch(VL_SYNC_API + "/sync/" + encodeURIComponent(user.id), {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": token },
    body: JSON.stringify({ data: vlSyncData() })
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  vlSyncFailures = 0;
}

function vlSyncSchedule() {
  clearTimeout(vlSyncTimer);
  vlSyncTimer = setTimeout(() => vlSyncPush().catch(vlSyncError), 1200);
}

(async () => {
  if (await vlSyncPull()) {
    location.reload();
    return;
  }
  const user = await vlSyncSession();
  if (user) vlSyncPush().catch(vlSyncError);
})();

boot();


(function () {
  const IDLE_MS = 3000;
  let idleTimer = 0;
  const active = () => document.body.classList.contains("fullscreen-on") && document.body.classList.contains("np-open");
  function setIdle(on) { document.body.classList.toggle("np-idle", on && active()); }
  function wake() {
    setIdle(false);
    clearTimeout(idleTimer);
    if (active() && document.hasFocus()) idleTimer = setTimeout(() => setIdle(true), IDLE_MS);
  }
  ["mousemove", "mousedown", "keydown", "wheel", "touchstart"].forEach(name =>
    window.addEventListener(name, wake, { passive: true }));
  window.addEventListener("blur", () => { clearTimeout(idleTimer); setIdle(true); });
  window.addEventListener("focus", wake);
  document.addEventListener("visibilitychange", () => { if (document.hidden) setIdle(true); else wake(); });
  let wasActive = false;
  new MutationObserver(() => {
    const now = active();
    if (now === wasActive) return;
    wasActive = now;
    if (now) wake(); else { clearTimeout(idleTimer); document.body.classList.remove("np-idle"); }
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
})();

const WS_KINDS = [["all", { ru: "Все", en: "All" }], ["preset", { ru: "Пресеты", en: "Presets" }], ["background", { ru: "Фоны", en: "Backgrounds" }], ["eq", { ru: "Эквалайзер", en: "Equalizer" }]];
const WS_SORTS = [["popular", { ru: "Популярные", en: "Popular" }], ["new", { ru: "Новые", en: "New" }], ["downloads", { ru: "Скачиваемые", en: "Most installed" }]];
const WS_PAGE = 24;
let wsState = { kind: "all", sort: "popular", q: "", items: [], loading: false, error: "", more: false, mine: false, trial: null, publishing: false, pubKind: "preset", built: false };
let wsSearchTimer = null;

function wsInstalled() { return fxRead("vl_ws_installed", {}); }
function wsSetInstalled(map) {
  try { localStorage.setItem("vl_ws_installed", JSON.stringify(map)); }
  catch (error) { toast(lang === "en" ? "Not enough space to install" : "Не хватает места для установки"); return false; }
  return true;
}
function wsT(ru, en) { return lang === "en" ? en : ru; }
function wsCount(n) {
  n = Number(n) || 0;
  const short = n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "").replace(".", lang === "en" ? "." : ",") + (lang === "en" ? "K" : " тыс.") : String(n);
  return short + (lang === "en" ? " installs" : " скачиваний");
}
function wsSafeImage(value) {
  return typeof value === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value) ? value : "";
}
function wsRequireApi() {
  if (VL_SYNC_API) return true;
  toast(wsT("Мастерская недоступна без подключения к серверу", "Workshop needs a server connection"), "info");
  return false;
}

function wsCapturePreset(withCss) {
  const prefs = {};
  Object.keys(PREF_DEFAULTS).forEach(name => { if (name !== "dock" && name !== "search") prefs[name] = readPref(name); });
  const payload = {
    theme: localStorage.getItem("theme") || "dark",
    accent: localStorage.getItem("accent") || "default",
    tint: localStorage.getItem("header_tint") || "",
    panels: Number(localStorage.getItem("bg_panels")) || null,
    prefs, font: vlGet("font")
  };
  if (withCss) payload.css = vlSanitizeCss(vlGet("custom_css"));
  return payload;
}
function wsApplyPreset(p) {
  if (!p || typeof p !== "object") return;
  if (["dark", "light", "system"].includes(p.theme)) localStorage.setItem("theme", p.theme);
  if (Object.prototype.hasOwnProperty.call(themeAccentColors, p.accent)) localStorage.setItem("accent", p.accent);
  if (typeof p.tint === "string") {
    if (/^#[0-9a-fA-F]{6}$/.test(p.tint)) localStorage.setItem("header_tint", p.tint);
    else localStorage.removeItem("header_tint");
  }
  if (Number.isFinite(p.panels)) localStorage.setItem("bg_panels", String(Math.min(100, Math.max(0, p.panels))));
  if (p.prefs && typeof p.prefs === "object") {
    Object.keys(p.prefs).forEach(name => {
      if (!(name in PREF_DEFAULTS) || name === "dock" || name === "search") return;
      const allowed = Array.from(document.querySelectorAll('[data-pref="' + name + '"]')).map(button => button.dataset.value);
      if (allowed.includes(p.prefs[name])) localStorage.setItem("pref_" + name, p.prefs[name]);
    });
  }
  if (["brand", "system", "serif", "mono"].includes(p.font)) localStorage.setItem("vl_s_font", p.font);
  if (typeof p.css === "string") localStorage.setItem("vl_s_custom_css", vlSanitizeCss(p.css));
  applyTheme();
  initPrefs();
  vlApplyAll();
  buildSettingsExtras();
}
function wsCaptureBackground() {
  const read = key => Number(localStorage.getItem("bg_" + key));
  return {
    image: localStorage.getItem("bg_image") || "",
    dim: Number.isFinite(read("dim")) && localStorage.getItem("bg_dim") !== null ? read("dim") : BG_DEFAULTS.dim,
    blur: Number.isFinite(read("blur")) && localStorage.getItem("bg_blur") !== null ? read("blur") : BG_DEFAULTS.blur,
    panels: Number.isFinite(read("panels")) && localStorage.getItem("bg_panels") !== null ? read("panels") : BG_DEFAULTS.panels
  };
}
function wsApplyBackground(b) {
  if (!b || typeof b !== "object") return;
  const image = wsSafeImage(b.image);
  try {
    if (image) localStorage.setItem("bg_image", image);
    else localStorage.removeItem("bg_image");
  } catch (error) {
    toast(wsT("Фон слишком большой для сохранения", "The background is too large to save"));
    return;
  }
  ["dim", "blur", "panels"].forEach(key => {
    if (Number.isFinite(b[key])) localStorage.setItem("bg_" + key, String(Math.min(100, Math.max(0, b[key]))));
  });
  applyBackground();
}
function wsApplyEq(item, payload) {
  const gains = Array.isArray(payload.gains) && payload.gains.length === 6 ? payload.gains.map(value => Math.min(12, Math.max(-12, Number(value) || 0))) : null;
  if (!gains) return;
  const id = "ws-" + item.id;
  fxUserPresets = fxUserPresets.filter(entry => entry.id !== id);
  fxUserPresets.push({ id, name: String(item.title || "EQ").slice(0, 24), gains, pre: Math.min(12, Math.max(-12, Number(payload.pre) || 0)) });
  fxWrite("vl_eq_presets", fxUserPresets);
  fxSelectPreset(id);
}
function wsApply(item) {
  const payload = item.payload;
  if (item.kind === "preset") wsApplyPreset(payload);
  else if (item.kind === "background") wsApplyBackground(payload);
  else if (item.kind === "eq") wsApplyEq(item, payload);
}

function wsMakePreview(kind, payload) {
  const canvas = document.createElement("canvas");
  canvas.width = 320; canvas.height = 180;
  const ctx = canvas.getContext("2d");
  if (kind === "eq") {
    ctx.fillStyle = "#111"; ctx.fillRect(0, 0, 320, 180);
    const grad = ctx.createLinearGradient(0, 0, 320, 0);
    grad.addColorStop(0, "#6aa5ff"); grad.addColorStop(1, "#c88050");
    ctx.strokeStyle = grad; ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.beginPath();
    payload.gains.forEach((gain, index) => {
      const x = 30 + index * 52, y = 90 - gain * 5.5;
      if (index) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    });
    ctx.stroke();
    return canvas.toDataURL("image/jpeg", 0.7);
  }
  if (kind === "preset") {
    const light = payload.theme === "light";
    ctx.fillStyle = light ? "#f4f4f5" : "#0e0e10"; ctx.fillRect(0, 0, 320, 180);
    ctx.fillStyle = light ? "#e4e4e7" : "#1d1d21"; ctx.fillRect(14, 14, 70, 152);
    ctx.fillStyle = payload.tint && /^#[0-9a-f]{6}$/i.test(payload.tint) ? payload.tint : (light ? "#d4d4d8" : "#2a2a30"); ctx.fillRect(96, 14, 210, 30);
    ctx.fillStyle = light ? "#e4e4e7" : "#1d1d21";
    for (let i = 0; i < 3; i++) ctx.fillRect(96, 56 + i * 38, 210, 30);
    const color = themeAccentColors[payload.accent];
    ctx.fillStyle = color ? "hsl(" + color + ")" : (light ? "#18181b" : "#fafafa");
    ctx.fillRect(24, 28, 50, 8); ctx.fillRect(24, 48, 40, 6);
    return canvas.toDataURL("image/jpeg", 0.7);
  }
  return null;
}
function wsDownscale(dataUrl, maxSide, quality) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => resolve("");
    img.src = dataUrl;
  });
}

async function wsFetch(path, options) {
  const init = Object.assign({ credentials: "include" }, options || {});
  if (init.method && init.method !== "GET") {
    init.headers = Object.assign({ "Content-Type": "application/json", "X-CSRF-Token": await vlSyncCsrf() }, init.headers || {});
  }
  const response = await fetch(VL_SYNC_API + path, init);
  let data = null;
  try { data = await response.json(); } catch (error) {}
  if (!response.ok) {
    const failure = new Error((data && data.error) || String(response.status));
    failure.status = response.status;
    throw failure;
  }
  return data;
}
async function wsLoad(append) {
  if (wsState.loading) return;
  wsState.loading = true;
  wsState.error = "";
  if (!append) wsState.items = [];
  wsRender();
  try {
    let rows;
    if (wsState.mine) {
      rows = await wsFetch("/workshop/mine");
    } else {
      const params = new URLSearchParams({ sort: wsState.sort, limit: String(WS_PAGE), offset: String(append ? wsState.items.length : 0) });
      if (wsState.kind !== "all") params.set("kind", wsState.kind);
      if (wsState.q.trim()) params.set("q", wsState.q.trim());
      rows = await wsFetch("/workshop?" + params.toString());
    }
    rows = Array.isArray(rows) ? rows : [];
    wsState.items = append ? wsState.items.concat(rows) : rows;
    wsState.more = !wsState.mine && rows.length === WS_PAGE;
  } catch (error) {
    wsState.error = error.status === 401 ? wsT("Войди в аккаунт, чтобы увидеть свои работы.", "Sign in to see your items.") : wsT("Не удалось загрузить мастерскую.", "Could not load the Workshop.");
    if (!append) wsState.items = [];
  }
  wsState.loading = false;
  wsRender();
}

function wsTakeSnapshot() {
  return { preset: wsCapturePreset(true), bg: wsCaptureBackground(), fx: fxClean(fxState), presets: JSON.parse(JSON.stringify(fxUserPresets)) };
}
function wsRestoreSnapshot(snap) {
  if (!snap) return;
  wsApplyPreset(snap.preset);
  wsApplyBackground(snap.bg);
  fxUserPresets = snap.presets;
  fxWrite("vl_eq_presets", fxUserPresets);
  fxState = fxClean(snap.fx);
  fxCommit();
}
async function wsGetItem(id) {
  const installed = wsInstalled()[id];
  if (installed && installed.payload) return installed;
  return wsFetch("/workshop/" + encodeURIComponent(id));
}
async function wsTry(id) {
  if (!wsRequireApi()) return;
  try {
    const item = await wsGetItem(id);
    if (!wsState.trial) wsState.trial = { snapshot: wsTakeSnapshot(), item };
    else wsState.trial.item = item;
    wsApply(item);
    wsRender();
  } catch (error) {
    toast(wsT("Не удалось открыть работу", "Could not open this item"));
  }
}
function wsCancelTrial() {
  if (!wsState.trial) return;
  wsRestoreSnapshot(wsState.trial.snapshot);
  wsState.trial = null;
  wsRender();
}
async function wsInstall(id, fromTrial) {
  if (!wsRequireApi()) return;
  try {
    const item = await wsGetItem(id);
    const map = wsInstalled();
    const previous = fromTrial && wsState.trial ? wsState.trial.snapshot : wsTakeSnapshot();
    if (item.kind !== "eq") {
      Object.keys(map).forEach(key => { if (map[key].kind === item.kind) delete map[key]; });
    }
    map[id] = { id, kind: item.kind, title: item.title, author: item.author, downloads: item.downloads, preview: item.preview, payload: item.payload, previous: item.kind === "preset" ? previous.preset : null };
    if (!wsSetInstalled(map)) return;
    if (!fromTrial) wsApply(item);
    wsState.trial = null;
    wsFetch("/workshop/" + encodeURIComponent(id) + "/install", { method: "POST", body: "{}" }).catch(() => {});
    toast(wsT("Установлено", "Installed"));
  } catch (error) {
    toast(wsT("Не удалось установить", "Could not install"));
  }
  wsRender();
}
function wsRemove(id) {
  const map = wsInstalled();
  const item = map[id];
  if (!item) return;
  delete map[id];
  wsSetInstalled(map);
  if (item.kind === "eq") {
    fxUserPresets = fxUserPresets.filter(entry => entry.id !== "ws-" + id);
    fxWrite("vl_eq_presets", fxUserPresets);
    if (fxState.preset === "ws-" + id) { fxState.preset = "flat"; fxState.gains = [0, 0, 0, 0, 0, 0]; fxState.pre = 0; fxCommit(); }
  } else if (item.kind === "background") {
    localStorage.removeItem("bg_image");
    applyBackground();
  } else if (item.kind === "preset" && item.previous) {
    wsApplyPreset(item.previous);
  }
  wsRender();
}
async function wsDelete(id) {
  if (!(await openAppConfirm(wsT("Удалить работу из мастерской?", "Delete this item from the Workshop?")))) return;
  try {
    await wsFetch("/workshop/" + encodeURIComponent(id), { method: "DELETE" });
    wsState.items = wsState.items.filter(item => item.id !== id);
    toast(wsT("Удалено", "Deleted"));
  } catch (error) {
    toast(wsT("Не удалось удалить", "Could not delete"));
  }
  wsRender();
}
async function wsPublish(form) {
  if (!wsRequireApi()) return;
  const user = await vlSyncSession();
  if (!user) { toast(wsT("Войди в аккаунт, чтобы публиковать", "Sign in to publish"), "info"); return; }
  const kind = wsState.pubKind;
  const title = form.querySelector("[name=title]").value.trim();
  if (!title) { form.querySelector("[name=title]").focus(); return; }
  const tags = form.querySelector("[name=tags]").value;
  let payload, preview;
  if (kind === "preset") {
    payload = wsCapturePreset(form.querySelector("[name=css]").checked);
    preview = wsMakePreview("preset", payload);
  } else if (kind === "eq") {
    payload = { gains: fxState.gains.slice(), pre: fxState.pre };
    preview = wsMakePreview("eq", payload);
  } else {
    const bg = wsCaptureBackground();
    if (!bg.image) { toast(wsT("Сначала выбери фон в разделе «Кастом»", "Pick a background in “Custom” first"), "info"); return; }
    let image = await wsDownscale(bg.image, 1600, 0.72);
    if (image.length > 700000) image = await wsDownscale(bg.image, 1280, 0.62);
    if (!image) { toast(wsT("Не удалось подготовить фон", "Could not prepare the background")); return; }
    payload = { image, dim: bg.dim, blur: bg.blur, panels: bg.panels };
    preview = await wsDownscale(bg.image, 320, 0.6);
  }
  const submit = form.querySelector("[type=submit]");
  submit.disabled = true;
  try {
    await wsFetch("/workshop", { method: "POST", body: JSON.stringify({ kind, title, tags, payload, preview }) });
    toast(wsT("Опубликовано в мастерской", "Published to the Workshop"));
    wsState.publishing = false;
    wsState.mine = false;
    wsLoad(false);
  } catch (error) {
    const messages = { 401: wsT("Войди в аккаунт", "Sign in first"), 413: wsT("Работа слишком большая", "That is too large"), 429: wsT("Достигнут лимит публикаций", "Publishing limit reached") };
    toast(messages[error.status] || (error.message === "unsafe content" ? wsT("В CSS есть внешние ссылки — убери их", "Remove external links from the CSS") : wsT("Не удалось опубликовать", "Could not publish")), "info", 2800);
    submit.disabled = false;
  }
}

function workshopOpen() {
  const root = $("workshop-root");
  if (!root) return;
  if (!wsState.built) {
    wsState.built = true;
    wsBindRoot(root);
    wsRender();
    if (VL_SYNC_API) wsLoad(false);
  } else {
    wsRender();
  }
}
function wsChips(list, current, attr) {
  return list.map(item => '<button type="button" class="settings-choice' + (item[0] === current ? " selected" : "") + '" data-' + attr + '="' + item[0] + '">' + esc(L(item[1])) + "</button>").join("");
}
function wsThumb(item) {
  const preview = wsSafeImage(item.preview);
  if (preview) return '<div class="ws-thumb" style="background-image:url(' + preview + ')"></div>';
  const label = { preset: wsT("Пресет", "Preset"), background: wsT("Фон", "Background"), eq: "EQ" }[item.kind] || "";
  return '<div class="ws-thumb ws-thumb-empty"><span>' + esc(label) + "</span></div>";
}
function wsCard(item) {
  const installed = !!wsInstalled()[item.id];
  const trying = wsState.trial && wsState.trial.item && wsState.trial.item.id === item.id;
  const actions = wsState.mine
    ? '<button type="button" class="btn btn-outline ws-btn" data-ws-delete="' + esc(item.id) + '">' + wsT("Удалить", "Delete") + "</button>"
    : installed
      ? '<button type="button" class="btn ws-btn is-installed" disabled>' + wsT("Установлено", "Installed") + '</button><button type="button" class="btn btn-outline ws-btn" data-ws-remove="' + esc(item.id) + '">' + wsT("Убрать", "Remove") + "</button>"
      : '<button type="button" class="btn btn-outline ws-btn" data-ws-try="' + esc(item.id) + '"' + (trying ? " disabled" : "") + ">" + wsT("Примерить", "Try") + '</button><button type="button" class="btn btn-primary ws-btn" data-ws-install="' + esc(item.id) + '">' + wsT("Установить", "Install") + "</button>";
  return '<article class="ws-card">' + wsThumb(item) + '<strong title="' + esc(item.title) + '">' + esc(item.title) + "</strong><small>@" + esc(item.author || "user") + " · " + esc(wsCount(item.downloads)) + '</small><div class="ws-actions">' + actions + "</div></article>";
}
function wsRender() {
  const root = $("workshop-root");
  if (!root || !wsState.built) return;
  const focused = document.activeElement && document.activeElement.classList.contains("ws-search-input");
  const caret = focused ? document.activeElement.selectionStart : 0;
  let items = wsState.items;
  let offlineNote = "";
  if (wsState.error && !wsState.mine) {
    const local = Object.keys(wsInstalled()).map(key => wsInstalled()[key]);
    items = local.filter(item => wsState.kind === "all" || item.kind === wsState.kind);
    offlineNote = items.length ? wsT("Нет связи — показаны установленные работы.", "Offline — showing installed items.") : "";
  }
  const trial = wsState.trial && wsState.trial.item;
  root.innerHTML =
    '<div class="ws-bar"><label class="ws-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="ws-search-input" type="search" placeholder="' + wsT("Название, автор или #тег", "Title, author or #tag") + '" value="' + esc(wsState.q) + '"></label>' +
      '<button type="button" class="btn btn-outline ws-mine' + (wsState.mine ? " is-on" : "") + '" data-ws-mine="1">' + wsT("Мои", "Mine") + '</button><button type="button" class="btn btn-outline ws-pub-toggle" data-ws-publish="1">+ ' + wsT("Опубликовать", "Publish") + "</button></div>" +
    (trial ? '<div class="ws-trial"><span>' + wsT("Пробуешь", "Trying") + " «" + esc(trial.title) + '»</span><button type="button" class="btn btn-primary ws-btn" data-ws-keep="' + esc(trial.id) + '">' + wsT("Оставить", "Keep") + '</button><button type="button" class="btn btn-outline ws-btn" data-ws-cancel="1">' + wsT("Отменить", "Undo") + "</button></div>" : "") +
    (wsState.publishing ? wsPublishForm() : "") +
    (wsState.mine ? "" : '<div class="ws-filters"><h3 class="settings-block-title">' + wsT("Показать", "Show") + '</h3><div class="settings-choice-row">' + wsChips(WS_KINDS, wsState.kind, "ws-kind") + '</div><h3 class="settings-block-title">' + wsT("Сначала", "Sort by") + '</h3><div class="settings-choice-row">' + wsChips(WS_SORTS, wsState.sort, "ws-sort") + "</div></div>") +
    (offlineNote ? '<p class="settings-hint">' + esc(offlineNote) + "</p>" : "") +
    (wsState.error && !items.length ? '<p class="settings-hint ws-error">' + esc(wsState.error) + '</p>' : "") +
    '<div class="ws-grid">' + items.map(wsCard).join("") + "</div>" +
    (wsState.loading ? '<p class="settings-hint">' + wsT("Загрузка…", "Loading…") + "</p>" : "") +
    (!wsState.loading && !wsState.error && !items.length ? '<p class="settings-hint">' + (wsState.mine ? wsT("Ты пока ничего не публиковал", "You have not published anything yet") : wsT("Здесь пока пусто — опубликуй первым!", "Nothing here yet — be the first to publish!")) + "</p>" : "") +
    (wsState.more && !wsState.loading ? '<button type="button" class="btn btn-outline ws-more" data-ws-more="1">' + wsT("Показать ещё", "Show more") + "</button>" : "");
  if (focused) {
    const input = root.querySelector(".ws-search-input");
    input.focus();
    try { input.setSelectionRange(caret, caret); } catch (error) {}
  }
}
function wsPublishForm() {
  const kinds = [["preset", { ru: "Пресет вида", en: "Look preset" }], ["background", { ru: "Фон", en: "Background" }], ["eq", { ru: "Эквалайзер", en: "Equalizer" }]];
  const hints = {
    preset: wsT("Опубликуются тема, акцент, цвет заголовка, скругления, размер текста и шрифт.", "Publishes theme, accent, header tint, corners, text size and font."),
    background: wsT("Опубликуется твой текущий фон из раздела «Кастом» вместе с размытием и затемнением.", "Publishes your current background from “Custom” with blur and dim."),
    eq: wsT("Опубликуются текущие 6 полос и усиление.", "Publishes your current 6 bands and gain.")
  };
  return '<form class="ws-pub" data-ws-form="1"><h3 class="settings-block-title">' + wsT("Опубликовать в мастерской", "Publish to the Workshop") + '</h3><div class="settings-choice-row">' + wsChips(kinds, wsState.pubKind, "ws-pubkind") + "</div>" +
    '<input class="ws-input" name="title" maxlength="60" placeholder="' + wsT("Название", "Title") + '" autocomplete="off"><input class="ws-input" name="tags" maxlength="60" placeholder="' + wsT("Теги через пробел", "Tags, space separated") + '" autocomplete="off">' +
    (wsState.pubKind === "preset" ? '<label class="ws-check"><input type="checkbox" name="css"><span>' + wsT("Добавить мой CSS из «Кастом»", "Include my CSS from “Custom”") + "</span></label>" : "") +
    '<p class="settings-hint">' + esc(hints[wsState.pubKind]) + " " + wsT("Публикуя, ты подтверждаешь, что это твоя работа", "By publishing you confirm it is your own work") + '</p><button type="submit" class="btn btn-primary">' + wsT("Опубликовать", "Publish") + "</button></form>";
}
function wsBindRoot(root) {
  root.addEventListener("click", event => {
    const get = attr => { const el = event.target.closest("[" + attr + "]"); return el ? el.getAttribute(attr) : null; };
    let value;
    if ((value = get("data-ws-kind")) !== null) { wsState.kind = value; wsLoad(false); }
    else if ((value = get("data-ws-sort")) !== null) { wsState.sort = value; wsLoad(false); }
    else if ((value = get("data-ws-pubkind")) !== null) { wsState.pubKind = value; wsRender(); }
    else if ((value = get("data-ws-try")) !== null) wsTry(value);
    else if ((value = get("data-ws-install")) !== null) wsInstall(value, false);
    else if ((value = get("data-ws-keep")) !== null) wsInstall(value, true);
    else if (get("data-ws-cancel") !== null) wsCancelTrial();
    else if ((value = get("data-ws-remove")) !== null) wsRemove(value);
    else if ((value = get("data-ws-delete")) !== null) wsDelete(value);
    else if (get("data-ws-more") !== null) wsLoad(true);
    else if (get("data-ws-publish") !== null) { wsState.publishing = !wsState.publishing; wsRender(); }
    else if (get("data-ws-mine") !== null) { wsState.mine = !wsState.mine; wsLoad(false); }
  });
  root.addEventListener("input", event => {
    if (!event.target.classList.contains("ws-search-input")) return;
    wsState.q = event.target.value;
    clearTimeout(wsSearchTimer);
    wsSearchTimer = setTimeout(() => wsLoad(false), 350);
  });
  root.addEventListener("submit", event => {
    const form = event.target.closest("[data-ws-form]");
    if (!form) return;
    event.preventDefault();
    wsPublish(form);
  });
}
