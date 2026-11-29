// Shapes shared between the UI and the Rust backend. Field names match the
// serde output of the Rust structs (camelCase).

export interface DiskInfo {
  mountPoint: string;
  totalBytes: number;
  freeBytes: number;
}

export type AppSource = "win32" | "msi" | "store";

export interface InstalledApp {
  id: string;
  name: string;
  publisher: string;
  sizeBytes: number;
  source: AppSource;
  /** As the app reports it ("12.3.1"); empty when unknown. Shown with the technical details. */
  version: string;
  /** The install folder, when known. Shown with the technical details. */
  location: string | null;
  /** ISO date, or null when Windows does not record it. */
  installedOn: string | null;
  /** Human readable, approximate. null when unknown: Windows has no reliable "last used" value. */
  lastUsed: string | null;
  /** True only when we know the app was never opened. */
  neverUsed: boolean;
  /** Came with Windows or the PC (src-tauri/src/apps/preinstalled.rs). */
  preinstalled: boolean;
  /** Preinstalled and usually not needed. */
  bloatware: boolean;
  /** What the "New PC" cleanup says about it; null when it is not suggested. */
  newPc: NewPcAdvice | null;
  /** Background of the letter tile shown when there is no icon. */
  iconColor: string;
  /** PNG data URL, or null to show the letter tile. */
  icon: string | null;
  /** Id of its cache (see `AppCache`) when we know where the app keeps it, else null. */
  cacheId: string | null;
}

/** The cache of a well-known app, measured on this PC. Mirrors `AppCache` in src-tauri/src/app_cache.rs. */
export interface AppCache {
  /** Matches `InstalledApp.cacheId`. */
  id: string;
  /** What emptying the cache frees. */
  cacheBytes: number;
  fileCount: number;
  /** The app's own data without the cache: chats, settings, profiles. */
  dataBytes: number;
  /** The app is open: the cache can be emptied only once it is closed. */
  running: boolean;
}

/** Mirrors `ClearCacheOutcome` in src-tauri/src/app_cache.rs. */
export interface ClearCacheOutcome {
  /** True when nothing was done because the app is open. */
  running: boolean;
  report: MoveReport;
  /** The cache measured again afterwards. */
  cache: AppCache | null;
}

/** "remove": selected by default in the New PC cleanup; "choose": shown, not selected. */
export type NewPcAdviceKind = "remove" | "choose";
/** Why an app is suggested: the UI shows `newPc.reasons.<reason>`. */
export type NewPcReason =
  | "game" | "trial" | "promo" | "rarely" | "retired" | "xbox"
  | "phone" | "social" | "streaming" | "office" | "video" | "tool";

/** Mirrors `NewPcAdvice` in src-tauri/src/apps/preinstalled.rs. */
export interface NewPcAdvice {
  advice: NewPcAdviceKind;
  reason: NewPcReason;
}

/** How an uninstalled app can be installed again. */
export type ReinstallWay = "store" | "steam" | "website" | "search";

/** An app uninstalled with Easy Uninstaller. Mirrors `UninstalledApp` in src-tauri/src/reinstall.rs. */
export interface UninstalledApp {
  /** The id it had when installed. */
  id: string;
  name: string;
  publisher: string;
  source: AppSource;
  sizeBytes: number;
  /** Seconds since 1970. */
  uninstalledAt: number;
  way: ReinstallWay;
  /** For "website": the address shown on the button, like "videolan.org". */
  site: string;
  link: string;
  iconColor: string;
  icon: string | null;
}

/** How safe it is to remove something. */
export type Safety = "safe" | "check" | "personal";

export interface FileItem {
  path: string;
  sizeBytes: number;
  /** Last time the file was opened or changed, "YYYY-MM-DD"; null for folders. */
  lastUsed: string | null;
  /** For duplicates: the copy that is kept. */
  duplicateOf: string | null;
  /** A folder the app can explain: an id from src-tauri/src/known_folders.json. */
  explainId: string | null;
  /** For Recycle Bin items: where the file was before it was deleted. */
  originalPath: string | null;
}

export interface FileGroup {
  id: string;
  /** i18n keys, translated by the UI. */
  titleKey: string;
  descriptionKey: string;
  safety: Safety;
  sizeBytes: number;
  /** Number of files in the group. */
  itemCount: number;
  /** Largest first, at most 200. Temp files are listed one folder per item. */
  items: FileItem[];
  /** Only shown and explained: it cannot be selected or moved as a whole. */
  reviewOnly: boolean;
}

export type ScanStep = "caches" | "downloads" | "personal" | "duplicates" | "photos" | "appFolders";

export interface ScanProgress {
  step: ScanStep;
  /** 1-based. */
  stepIndex: number;
  stepCount: number;
  filesChecked: number;
}

export type LeftoverKind = "folder" | "registry" | "shortcut";

/** Something a program left behind. Mirrors `LeftoverItem` in src-tauri/src/leftovers.rs. */
export interface LeftoverItem {
  id: string;
  /** The app it belonged to; for a broken shortcut, the shortcut's name. */
  appName: string | null;
  kind: LeftoverKind;
  /** A path, or a registry key such as HKCU\Software\App. */
  path: string;
  /** 0 for registry keys. */
  sizeBytes: number;
  /** i18n key under `leftovers.reasons`. */
  reason: string;
  /** "check" for the user's own settings of the app: not selected by default. */
  safety: Safety;
  /** Outside the user's folder (Program Files, ProgramData, HKLM): Windows asks for permission. */
  needsAdmin: boolean;
  /** Belongs to no installed app, but no uninstall is known (removed by hand or elsewhere): for the user to check. */
  unowned: boolean;
  /** Last change inside the folder, in seconds since 1970, when known. */
  modifiedAt: number | null;
}

/** How an uninstall ended. Mirrors `UninstallOutcome` in src-tauri/src/uninstall.rs. */
export type UninstallOutcome =
  /** Gone from the app list. */
  | "removed"
  /** The uninstaller closed but the app is still listed: it may still be working, or was stopped. */
  | "stillInstalled"
  /** Cancelled in the app's own uninstaller. */
  | "cancelled"
  /** The Windows permission prompt was answered no. */
  | "declined";

export type MapCategory = "apps" | "games" | "personal" | "system" | "reclaimable" | "free";

/** A block of the space map, built by src/lib/spacemap.ts. */
export interface SpaceBlock {
  id: string;
  /** i18n key, or null to show `label` as is (an app or folder name). */
  labelKey: string | null;
  label: string | null;
  sizeBytes: number;
  category: MapCategory;
  path: string | null;
  /** How many items a grouped "Other ..." block holds; 0 otherwise. */
  groupedCount: number;
}

/** A measured folder. Mirrors `SpaceFolder` in src-tauri/src/space.rs. */
export interface SpaceFolder {
  id: string;
  labelKey: string | null;
  label: string | null;
  path: string | null;
  sizeBytes: number;
  category: "apps" | "personal" | "reclaimable";
}

/** Mirrors `SpaceUsage` in src-tauri/src/space.rs. */
export interface SpaceUsage {
  mountPoint: string;
  totalBytes: number;
  freeBytes: number;
  /** Biggest first. */
  folders: SpaceFolder[];
}

export interface SpaceProgress {
  filesChecked: number;
}

export interface QuarantinedFile {
  /** A path, or a registry key such as HKCU\Software\App. */
  originalPath: string;
  sizeBytes: number;
  kind: "file" | "folder" | "registry";
}

/** One move into quarantine (for example, one file group). */
export interface QuarantineEntry {
  id: string;
  /** i18n key of the title, or a plain title (an app name) when there is no key. */
  titleKey: string | null;
  title: string | null;
  itemCount: number;
  sizeBytes: number;
  /** Unix seconds. */
  removedAt: number;
  expiresAt: number;
  /** Largest first, at most 50. */
  items: QuarantinedFile[];
  /** Made with administrator rights: Windows asks for permission to restore or delete it. */
  needsAdmin: boolean;
}

/** What removing file groups did. Mirrors `MoveReport` in src-tauri/src/quarantine.rs. */
export interface MoveReport {
  /** One entry per group moved; restoring them undoes the move. */
  entryIds: string[];
  /** Moved into quarantine. */
  movedCount: number;
  movedBytes: number;
  /** Deleted right away (temporary files and caches only). */
  deletedCount: number;
  deletedBytes: number;
  /** Space really given back: deleted, plus moved to a quarantine on another drive. */
  freedBytes: number;
  /** Left in place: in use, changed since the scan, or gone. */
  skippedCount: number;
  /** Left in place because the Windows permission prompt was answered no. */
  declinedCount: number;
}

/** What an action in the history was. Mirrors `Kind` in src-tauri/src/history.rs. */
export type HistoryKind = "quickClean" | "files" | "leftovers" | "appFolder" | "uninstall";

/** A name in a history row: an i18n key (a file group) or plain text (an app). Mirrors `Title` in quarantine.rs. */
export type HistoryName = { key: string } | { text: string };

/** One action in the history. Mirrors `HistoryItem` in src-tauri/src/history.rs. */
export interface HistoryItem {
  id: string;
  /** Unix seconds. */
  at: number;
  kind: HistoryKind;
  names: HistoryName[];
  itemCount: number;
  /** Space given back by this action so far. */
  freedBytes: number;
  /** Still in Quarantine on the same drive: freed when deleted for good. */
  pendingBytes: number;
  /** When the last of that is deleted for good (unix seconds). */
  pendingUntil: number | null;
  /** Put back with Restore. */
  restoredBytes: number;
  restoredAt: number | null;
  /** The size is Windows' estimate (uninstalled apps). */
  estimated: boolean;
}

/** Everything Easy Uninstaller did. Mirrors `HistorySummary` in src-tauri/src/history.rs. */
export interface HistorySummary {
  /** Space given back since the first action. */
  freedBytes: number;
  pendingBytes: number;
  /** When the first action was recorded (unix seconds). */
  since: number | null;
  actionCount: number;
  /** Newest first. */
  items: HistoryItem[];
}

/** Mirrors `QuarantineSettings` in src-tauri/src/quarantine.rs. */
export interface QuarantineSettings {
  /** 3, 7 or 30. */
  keepDays: number;
  /** "D:", or null for the app's own folder on the system drive. */
  drive: string | null;
}

/** Mirrors `ReminderSettings` in src-tauri/src/reminders.rs. */
export interface ReminderSettings {
  /** A Windows notification when less than `threshold` percent of the system drive is free. */
  lowSpace: boolean;
  /** One of `REMINDER_THRESHOLDS` in api.ts. */
  threshold: number;
  /** A Windows notification when the app has not been opened for 30 days. */
  monthly: boolean;
}

/** Mirrors `ReminderTexts` in src-tauri/src/reminders.rs: the notifications in the user's language. */
export interface ReminderTexts {
  lowSpaceTitle: string;
  lowSpaceBody: string;
  monthlyTitle: string;
  monthlyBody: string;
  /** The decimal separator for sizes. */
  decimal: string;
}

/** Another fixed drive. Mirrors `DriveInfo` in src-tauri/src/disk.rs. */
export interface DriveInfo {
  mountPoint: string;
  label: string;
  totalBytes: number;
  freeBytes: number;
}

/** Mirrors `QuarantineOptions` in src-tauri/src/quarantine.rs. */
export interface QuarantineOptions {
  settings: QuarantineSettings;
  systemDrive: string;
  drives: DriveInfo[];
}

export interface RestoreReport {
  restoredCount: number;
  /** Came back as "name (restored)" because the original name is taken. */
  renamedCount: number;
  /** Still in quarantine. */
  failedCount: number;
}

export type RestorePointOutcome = "created" | "declined" | "disabled" | "failed";

/** A file as the review lists it. Mirrors `ReviewFile` in src-tauri/src/review.rs. */
export interface ReviewFile {
  path: string;
  sizeBytes: number;
  /** "YYYY-MM-DD": the later of last opened and last changed. */
  lastUsed: string;
  /** "YYYY-MM-DD". */
  modified: string;
  /** A photo, video or document that "Open" may show; never a program. */
  canOpen: boolean;
}

/** Every file of one group, for reviewing them one by one. Mirrors `GroupReview`. */
export interface GroupReview {
  groupId: string;
  /** Files that can be moved: for sets, every file but the one each set keeps. */
  totalCount: number;
  totalBytes: number;
  /** Largest first, at most 2,000. Empty for duplicates and similar photos. */
  files: ReviewFile[];
  /**
   * Duplicates and similar photos only: the sets, most space first, each with the file
   * kept by default first (the oldest copy, or the largest photo).
   */
  duplicateSets: ReviewFile[][];
}

/** Some files of one group, picked by the user. */
export interface FileSelection {
  groupId: string;
  paths: string[];
}

/** What a hidden item is. A folder covers everything inside it. */
export type HiddenKind = "file" | "folder" | "group" | "leftover";

/** Something the user chose to hide. Mirrors `Exclusion` in src-tauri/src/review.rs. */
export interface Exclusion {
  /** A path for files and folders, an id for groups and leftovers. */
  path: string;
  kind: HiddenKind;
  /** Unix seconds; 0 until saved. */
  hiddenAt: number;
  /** An i18n key (groups) or an app name (leftovers), when the path says little. */
  label: string | null;
}

// ── AI help (src-tauri/src/ai.rs) ──────────────────────────────────────────

/** Where the AI runs: off, an online service, or a model server on this PC. */
export type AiMode = "off" | "online" | "local";

/** Which service and model the user picked. Mirrors `AiConfig`. */
export interface AiConfig {
  service: string;
  model: string;
  /** For "other service" and servers on this PC: their address. */
  url: string;
  /** Start Unsloth Studio when it is not running, and stop it after a while. */
  autoStart: boolean;
}

export interface AiModel {
  id: string;
  label: string;
}

export interface AiServiceStatus {
  id: string;
  /** The program is installed, or the server on this PC answers. */
  found: boolean;
  /** How many models a server on this PC has, when it says. */
  models: number | null;
  /** A key is saved in Windows' Credential Manager. */
  hasKey: boolean;
  /** The app can start it when it is not running (Unsloth Studio, installed). */
  canStart: boolean;
}

/** Unsloth Studio being started by the app. Mirrors `ai::unsloth::StartStatus`. */
export interface AiStartStatus {
  state: "starting" | "on" | "off";
  /** How long the start has taken so far. */
  seconds: number;
}

/** What is sent about one folder: names and numbers only. Mirrors `FolderSummary`. */
export interface FolderSummary {
  /** `%LOCALAPPDATA%\Name`: never the user's own folder path. */
  path: string;
  sizeBytes: number;
  fileCount: number;
  /** Newest change inside, seconds since 1970. */
  modified: number | null;
  subfolders: string[];
  names: string[];
}

export interface AiPreview {
  summary: FolderSummary;
  /** The exact text sent. */
  question: string;
}

export type AiVerdict = "removable" | "keep" | "unknown";
export type AiConfidence = "low" | "medium" | "high";

/** What the app checked on this PC, shown apart from the AI's answer. */
export interface AiFacts {
  installedApp: string | null;
  modified: number | null;
}

export interface AiAnswer {
  path: string;
  what: string;
  madeBy: string;
  verdict: AiVerdict;
  confidence: AiConfidence;
  reason: string;
  /** Two to four words, for the tag. */
  label: string;
  /** The AI said "removable" but an installed app matches, so it shows as "keep". */
  overridden: boolean;
  facts: AiFacts;
  service: string;
  model: string;
  askedAt: number;
}

export interface AiStats {
  answers: number;
  askedThisMonth: number;
}

/** The version to install. Mirrors `UpdateInfo` in src-tauri/src/updater.rs. */
export interface UpdateInfo {
  version: string;
  currentVersion: string;
  /** A beta (Settings > Beta versions): changes not released yet. */
  beta: boolean;
  /** Older than the beta running: going back to the release. */
  back: boolean;
  /** What a beta holds, one change per line. */
  notes: string[];
}

/** Sent while an update downloads. Mirrors `UpdateProgress` in src-tauri/src/updater.rs. */
export interface UpdateProgress {
  downloadedBytes: number;
  /** null when the size is not known. */
  totalBytes: number | null;
}

/** How much a startup program slows down the start of Windows. */
export type StartupImpact = "high" | "medium" | "low";
/** What the app suggests for a startup program. "system": part of Windows, not offered. */
export type StartupAdvice = "turnOff" | "keep" | "system" | "none";

/** A program that starts with Windows. Mirrors `StartupApp` in src-tauri/src/startup.rs. */
export interface StartupApp {
  /** Where it lives and its name, e.g. "hkcu-run:Spotify". */
  id: string;
  name: string;
  publisher: string;
  /** i18n key under `startup.notes`, or null to show the file name. */
  note: string | null;
  /** The program's file name, e.g. "Spotify.exe". Empty for Store apps. */
  fileName: string;
  command: string;
  enabled: boolean;
  impact: StartupImpact;
  advice: StartupAdvice;
  /** Starts for every user: Windows asks for permission to change it. */
  allUsers: boolean;
  iconColor: string;
  icon: string | null;
}

export interface StartupChange {
  id: string;
  enabled: boolean;
}

/** Mirrors `StartupReport` in src-tauri/src/startup.rs. */
export interface StartupReport {
  changed: string[];
  failed: string[];
  /** Left as they were: the user said no to the Windows permission prompt. */
  declined: string[];
}

// ── Free up space without deleting (src-tauri/src/offload.rs) ──────────────

/** A file offered to be made online only or moved. Mirrors `OffloadFile`. */
export interface OffloadFile {
  path: string;
  sizeBytes: number;
  /** "YYYY-MM-DD": the later of last opened and last changed. */
  lastUsed: string;
}

/** Mirrors `OneDriveInfo`. */
export interface OneDriveInfo {
  /** OneDrive folders on this PC; empty when OneDrive is not set up. */
  folders: string[];
  /** Files on the PC and on OneDrive that can be made online only. */
  fileCount: number;
  sizeBytes: number;
  /** Largest first, at most 200. */
  files: OffloadFile[];
  /** Marked online only, but OneDrive has not removed the copy on the PC yet. */
  freeingCount: number;
  freeingBytes: number;
}

/** A file moved to another drive. Mirrors `MovedFile`. */
export interface MovedFile {
  id: string;
  /** Where it was. */
  originalPath: string;
  /** Where it is now. */
  path: string;
  sizeBytes: number;
  /** Unix seconds. */
  movedAt: number;
  base: string;
}

/** Mirrors `MoveInfo`. */
export interface MoveInfo {
  /** The drive files are moved from, "C:". */
  systemDrive: string;
  /** The drives files can go to, most free space first; empty when there is none. */
  drives: DriveInfo[];
  fileCount: number;
  sizeBytes: number;
  /** Largest first, at most 200. */
  files: OffloadFile[];
  /** Moved before and still there, newest first. */
  moved: MovedFile[];
}

/** Mirrors `OffloadScan`. */
export interface OffloadScan {
  oneDrive: OneDriveInfo;
  moveFiles: MoveInfo;
}

/** What "Free up space" or its undo did. Mirrors `OnlineReport`. */
export interface OnlineReport {
  doneCount: number;
  doneBytes: number;
  skippedCount: number;
}

/** Mirrors `offload::MoveReport`. */
export interface DriveMoveReport {
  /** The moves, to undo them. */
  ids: string[];
  movedCount: number;
  movedBytes: number;
  /** In use, changed since the scan, or gone. */
  skippedCount: number;
  /** Left in place because the other drive is nearly full. */
  noRoomCount: number;
  /** The folder on the other drive. */
  folder: string;
}

/** Mirrors `MoveBackReport`. */
export interface MoveBackReport {
  restoredCount: number;
  restoredBytes: number;
  renamedCount: number;
  failedCount: number;
}

/** Sent after each file while files are moved. Mirrors `MoveProgress`. */
export interface MoveProgress {
  doneBytes: number;
  totalBytes: number;
  doneCount: number;
  totalCount: number;
}

// ── Finding files by a sentence (src-tauri/src/search.rs) ──────────────────

export type SearchKind = "image" | "video" | "audio" | "document" | "archive" | "program" | "disc";
export type SearchPlace = "desktop" | "documents" | "downloads" | "pictures" | "videos" | "music";
export type SearchSort = "size" | "oldest" | "newest";

/** What to look for. The AI fills it from a sentence; the search runs on this PC. */
export interface SearchFilter {
  /** Any of these kinds; empty for any file. */
  kinds: SearchKind[];
  minBytes: number | null;
  maxBytes: number | null;
  /** Not opened or changed for at least this many days. */
  unusedDays: number | null;
  /** Changed in the last this many days. */
  recentDays: number | null;
  /** Empty for all the user's folders. */
  places: SearchPlace[];
  /** Words that must all be in the file or folder names. */
  words: string[];
  sort: SearchSort;
  /** What the files show or are about ("holidays at the sea"): looked for in the local index. */
  topic: string | null;
  /** With a topic: also the files only a little like it. */
  loose: boolean;
}

export interface FoundFile {
  path: string;
  sizeBytes: number;
  /** YYYY-MM-DD: the later of last opened and last changed. */
  lastUsed: string;
}

export interface SearchResult {
  /** The filter as Rust used it. */
  filter: SearchFilter;
  /** The first 200 in the chosen order. */
  files: FoundFile[];
  totalCount: number;
  totalBytes: number;
  /** Over 5000 matches: only the first ones can be moved. */
  tooMany: boolean;
  /** The search stopped early (a very large profile). */
  partial: boolean;
  /** The topic was looked for in the local index: files in order of likeness. */
  byTopic: boolean;
  /** Photos and videos the index has not looked at yet. */
  notIndexed: number;
  /** Files left out for being only a little like the topic. */
  lessAlike: number;
  /** Why the topic could not be looked for (an `index.error.*` key). */
  topicError: string | null;
}

// ── The local index (src-tauri/src/semantic.rs) ─────────────────────────────

/** Light: 4-bit model. Better: 8-bit. Best: 16-bit, three times the size. */
export type IndexQuality = "light" | "better" | "best";
/** Quick: the video's preview. Partial: 8 frames. Full: a frame every second, kept when the scene changes. */
export type IndexDepth = "quick" | "partial" | "full";

/** Download: EmbeddingGemma 2, fetched by the app. Files: GGUF files already on this PC. Server: a llama.cpp server on this PC. */
export type IndexSource = "download" | "files" | "server";

export interface IndexSettings {
  source: IndexSource;
  quality: IndexQuality;
  /** Files: the model and its picture part (`mmproj…gguf`). */
  ownModel: string;
  ownVision: string;
  /** Server: its address, on this PC only. */
  serverUrl: string;
  depth: IndexDepth;
  photos: boolean;
  videos: boolean;
  /** Through Windows Search, which already reads them. */
  documents: boolean;
  /** Every fixed drive, not only the user's folders. */
  wholePc: boolean;
  paused: boolean;
}

export interface IndexDownload {
  doneBytes: number;
  totalBytes: number;
  /** Checking the files before they are used. */
  verifying: boolean;
}

export interface IndexStatus {
  settings: IndexSettings;
  /** The chosen model and the engine are on this PC. */
  ready: boolean;
  download: IndexDownload | null;
  /** An `index.error.*` key, maybe with `:detail`. */
  error: string | null;
  indexing: boolean;
  /** Photos and videos in the index. */
  indexed: number;
  /** Still to look at in this round. */
  pending: number;
  /** The file being looked at. */
  current: string | null;
  diskBytes: number;
  /** Still to download for the chosen model. */
  downloadBytes: number;
}

/** What "Try" found out about a model. */
export interface IndexCheck {
  text: boolean;
  pictures: boolean;
  dim: number;
  /** An `index.error.*` key, maybe with `:detail`. */
  error: string | null;
}

/** An embedding model another app downloaded (LM Studio, llama.cpp, Hugging Face). */
export interface OwnModel {
  model: string;
  /** The `mmproj` file beside it: without it pictures cannot be read. */
  vision: string | null;
  bytes: number;
}

// ── Tidying a folder (src-tauri/src/tidy.rs) ───────────────────────────────

/** `here` is inside the folder being tidied. */
export type TidyDest = "here" | "documents" | "pictures" | "videos" | "music";

export interface TidyFile {
  path: string;
  sizeBytes: number;
  /** YYYY-MM-DD. */
  modified: string;
}

export interface TidyFolder {
  id: string;
  name: string;
  dest: TidyDest;
  /** What is inside, in a few words (from the AI); "" for folders by type. */
  why: string;
  /** The folder's full path. */
  target: string;
  /** Already there: the files are added to it. */
  exists: boolean;
  files: TidyFile[];
  sizeBytes: number;
}

export interface TidyPlan {
  folders: TidyFolder[];
  /** Setup files of programs already installed: offered for the quarantine. */
  installers: TidyFile[];
  /** Loose files no folder took: they stay where they are. */
  leftCount: number;
  /** Files not sent this time (over 300). */
  notSentCount: number;
  byAi: boolean;
}

export interface TidyRunInfo {
  id: string;
  /** Unix seconds. */
  at: number;
  /** The folder that was tidied. */
  folder: string;
  movedCount: number;
  folderCount: number;
}

/** A folder offered with one click. */
export interface TidyPlace {
  id: "downloads" | "desktop" | "documents";
  path: string;
}

export interface TidyOverview {
  /** The folder to tidy; null when Downloads was asked for and there is none. */
  folder: string | null;
  places: TidyPlace[];
  /** Files may also go to Documents, Pictures, Videos and Music (Downloads and the Desktop), unless tidied inside. */
  canGoOut: boolean;
  fileCount: number;
  sizeBytes: number;
  /** The last tidy, which can still be undone. */
  lastRun: TidyRunInfo | null;
}

/** What would be sent to the AI. */
export interface TidyPreview {
  lines: string[];
  question: string;
  notSentCount: number;
}

export interface TidyChoice {
  folderId: string;
  paths: string[];
}

export interface TidyReport {
  movedCount: number;
  movedBytes: number;
  skippedCount: number;
  folderCount: number;
  runId: string | null;
  quarantine: MoveReport;
}

export interface TidyUndoReport {
  restoredCount: number;
  failedCount: number;
}

/** The MCP server (src-tauri/src/mcp.rs): other programs read what the app finds. */
export interface McpStatus {
  /** Off until the user turns it on; `--mcp` refuses to start while off. */
  enabled: boolean;
  /** This app's full path, for the client's configuration. */
  command: string;
  /** The last program that connected, if any. */
  lastClient: McpClient | null;
}

export interface McpClient {
  /** The name the client gave itself ("Claude Desktop", "my-tool"). */
  name: string;
  /** Unix seconds of its last request. */
  lastSeen: number;
  /** Tool calls in that session. */
  calls: number;
}
