# Easy Uninstaller

**Uninstall apps and free up space on Windows, simply and safely.**

Easy Uninstaller is a small, free app for everyone, not just for tech people. It speaks
plain language, offers a few big clear choices, and never deletes anything without a way
back: everything it removes waits in a quarantine (7 days by default) and comes back with
one click. The only exceptions are temporary files, caches, thumbnails, crash reports and
old Recycle Bin items, which nobody needs back: those are deleted right away.

![Easy Uninstaller home screen](docs/screenshots/home.png)

> [!NOTE]
> **Version 0.2, first public preview.** Every screen works with real data: one-click
> uninstall with leftover cleanup, Quick clean, the file scan with "What is this?"
> explanations and optional AI help, the space map, the quarantine and restore points.
> It updates itself from Settings. It still needs more testing on real PCs before a
> stable 1.0. See the [roadmap](#roadmap).

## Why another uninstaller?

- **Simple.** The home screen offers four choices: *Apps*, *Files*, *Leftovers* and
  *Space map*, plus a one-click *Quick clean* that only removes what is safe. No jargon,
  no settings you have to understand first.
- **Faster startup.** *Apps > At startup* lists the programs that open with Windows, how
  heavy each one is and which ones are better off. Turning one off never uninstalls it.
- **Safe.** Nothing is deleted right away. See [How your files are protected](#how-your-files-are-protected).
- **Clear about risk.** Every group of files is labelled *Safe*, *Check* or *Personal*,
  so you know what you are removing before you remove it. Unknown folders come with a
  plain *What is this?* explanation, built in: no AI, nothing sent anywhere.
- **Good for a new PC.** *Apps* offers a guided cleanup of the apps that came with
  Windows or the PC, the ones usually not needed already ticked, each with a one-line
  reason. Every app you uninstall stays listed under *Apps > Uninstalled*, with a link to
  get it back from the Microsoft Store, Steam or its maker's website.
- **AI only if you want it.** Off by default. When you turn it on, it explains folders the
  built-in list does not know, from their names and sizes only, and its answer is advice in
  its own purple tag: it never ticks or moves anything. It can also turn a sentence into a
  file search, and propose folders to tidy up Downloads. See [AI help](#ai-help).
- **Light.** Built with [Tauri 2](https://tauri.app): it uses the WebView2 engine that is
  already part of Windows, so the installer is a few MB instead of 100+ MB.
- **Private.** It works entirely on your PC. No account, no ads, no tracking. When it opens,
  it asks GitHub whether a new version exists (you can turn that off in Settings). The
  optional AI help is the only thing that ever sends anything about your PC, and only when
  you ask it to.
- **Shows what it did.** *History* lists every cleanup, uninstall and leftover removal, with
  the space freed in total. Files still in Quarantine count only once they are deleted for good.
- **Updates itself.** *Settings > Check for updates*: one click, and it opens again on the
  new version, with your settings and Quarantine as they were.
- **Reminders, if you want them.** *Settings > Reminders*: a Windows notice when the system
  disk is almost full, or a monthly reminder to clean up. Off by default. Nothing keeps
  running: a small scheduled task checks once a day in under a second, and uninstalling
  the app removes it.
- **English and Italian.** Picked from your system language, changeable in Settings.
- **Light and dark.** Follows the Windows mode by default, changeable in Settings.

## Screenshots

| Apps | Files |
|---|---|
| ![Apps screen: installed programs and Store apps, sorted by size](docs/screenshots/apps.png) | ![Files screen: groups of files labelled Safe or Check](docs/screenshots/files.png) |
| **Quarantine** | **Space map** |
| ![Quarantine screen: removed items with Restore buttons](docs/screenshots/quarantine.png) | ![Space map: what takes up the most space](docs/screenshots/map.png) |
| **Dark mode** | **Space map, dark** |
| ![Home screen in dark mode](docs/screenshots/home-dark.png) | ![Space map in dark mode](docs/screenshots/map-dark.png) |

| **Uninstall: one click** | **Uninstall: done** |
|---|---|
| ![Uninstall confirmation](docs/screenshots/uninstall-confirm.png) | ![Uninstall done, leftovers moved to quarantine](docs/screenshots/uninstall-done.png) |
| **Leftovers** | **What is this?** |
| ![Leftovers screen](docs/screenshots/leftovers.png) | ![Built-in explanation of an unknown folder](docs/screenshots/files-explain.png) |
| **Quick clean** | **Quarantine settings** |
| ![Quick clean: only what is safe, in one click](docs/screenshots/quick-clean.png) | ![Quarantine duration and drive in Settings](docs/screenshots/settings-quarantine.png) |
| **Review files one by one** | **Hidden items** |
| ![Reviewing a group file by file, with previews](docs/screenshots/files-review.png) | ![Hidden files, folders and groups in Settings, with Show again](docs/screenshots/hidden-items.png) |

| **AI help: choose the service** | **See what is sent** |
|---|---|
| ![AI setup: a subscription's program, an API key or a model on this PC](docs/screenshots/ai-setup.png) | ![What is sent to the AI, shown before asking](docs/screenshots/ai-confirm.png) |
| **The AI's answer** | **Every unknown folder** |
| ![The AI's answer, with what the app checked on this PC shown apart](docs/screenshots/ai-answer.png) | ![Asking the AI about every unknown folder at once](docs/screenshots/ai-all-folders.png) |
| **Search by writing a sentence** | **Tidy up Downloads** |
| ![A sentence turned into filters, the search run on this PC](docs/screenshots/ai-search.png) | ![Folders proposed for the files in Downloads, each file can be unticked](docs/screenshots/ai-tidy.png) |

| **Updates from Settings** |
|---|
| ![Settings: a new version is available, Update now](docs/screenshots/settings-updates.png) |

<sub>Screenshots use sample data.</sub>

## Download and install

1. Open the [latest release](../../releases/latest) and download
   `EasyUninstaller-<version>-setup.exe`.
2. Run it. It installs for your user only, so it does not ask for administrator rights.
3. Requirements: Windows 10 or 11 (64-bit). If the WebView2 runtime is missing (rare on
   Windows 10, never on Windows 11), the installer downloads it for you.

> [!IMPORTANT]
> The installer is **not code-signed**, so Windows SmartScreen may say *"Windows
> protected your PC"*. Click **More info**, then **Run anyway**. Each release lists the
> SHA-256 checksum of the installer, so you can check that the file you downloaded is the
> one built here. Updates installed from the app are checked against the project's own
> update signature before they run.

After that, the app keeps itself up to date: it checks for a new version each time it
opens, and *Settings > Updates > Update now* installs it in a few seconds.

To uninstall Easy Uninstaller itself, use *Settings > Apps > Installed apps* in Windows,
like any other program.

## How your files are protected

Safety is the first goal of this project, ahead of features and speed.

- **Scans only read.** Looking for apps and files never changes anything on your PC.
- **Moved, not deleted.** When you remove files, folders, leftover registry keys or
  shortcuts, they are moved into a quarantine folder
  (`%LOCALAPPDATA%\com.rccrd12.easyuninstaller\Quarantine`, or another drive you pick in
  Settings) together with a list of where each one came from. Temporary files, caches,
  thumbnails, crash reports and old Recycle Bin items are the only exception: they are
  deleted right away, because nobody needs them back (Windows and apps recreate the first three).
- **Time to change your mind.** Everything in quarantine can be restored to its original
  place with one click, or deleted earlier if you want the space back now. After 7 days
  (or 3 or 30, as you choose in Settings) it is deleted for good.
- **Undo right away.** After moving files, an *Undo* button puts them back immediately.
- **No surprises.** A file that changed after the scan is left where it is. If a move is
  interrupted (for example, a power cut), the files already moved can still be restored.
- **Restore points for programs.** Before uninstalling programs, the app can create a
  Windows restore point (it asks for permission, since Windows requires administrator
  rights for this). It is off by default; turn it on in Settings.
- **You choose file by file.** Any group can be reviewed one file at a time, with
  previews; every duplicate set always keeps one copy. *Similar photos* (bursts, retakes,
  resized copies) are never removed as a group: you look at each set, and one photo of
  every set always stays. Files, folders, whole groups or
  leftovers you want to keep can be hidden, and shown again from Settings: hiding never
  moves or deletes anything.
- **Space without deleting.** *Files > Free up space without deleting anything* never removes
  a file. Files already saved on OneDrive can become "online only", the same as OneDrive's
  own *Free up space*: OneDrive keeps them in the cloud and downloads them when opened. Big
  videos, archives and disk images can move to another drive, into a folder named
  *Moved from C*; each one can be moved back from the app. Files inside OneDrive, apps
  and games are never moved.
- **Personal files are never pre-selected.** Groups labelled *Check* or *Personal* are
  only removed if you tick them yourself.

## AI help

Off by default; turn it on in Settings or the first time you press *Ask AI* on a folder
the app does not know. You choose where it runs and which model answers:

- **A subscription you already have**, through its own program: Claude Code, Codex or
  Antigravity CLI. The app runs it with no tools, in an empty folder, with a time limit, and
  never reads its login.
- **An API key**: Claude (Anthropic), OpenAI, Google Gemini, OpenRouter or any
  OpenAI-compatible service. The key is kept in Windows Credential Manager.
- **A model on this PC**: Ollama, LM Studio, Unsloth Studio or another local server. When
  Unsloth Studio is installed but not running, the app starts it with no window when a question
  needs it and stops it 5 minutes after the last one (it never stops one you opened yourself).

*Ask for all* sends 4 questions at the same time by default (1, 2, 4 or 8 in Settings).

What is sent: the folder's path with your user folder replaced by `%LOCALAPPDATA%` and the
like, its size, file count, last-modified month and the names of some subfolders and files.
Never file contents, your username, your list of apps or anything from your personal
folders. By default the app shows exactly what will be sent before asking. Answers are kept
on your PC, so the same folder is not asked about twice.

**Search by writing a sentence** (Files screen): "videos over 500 MB I haven't opened in a
year". Only the sentence is sent; the AI turns it into filters (kind, size, dates, folders,
words in the name), shown as chips you can remove or change, and the search runs on your PC,
so your file names never leave it. With the AI off, the box searches by name. Files you pick
go to Quarantine.

**Search by content** (Settings > Search by content): photos and videos found by what they
show ("holidays at the sea"), even when they are called W20251201RM.mp4. The app downloads
EmbeddingGemma 2 and llama.cpp once (about 750 MB, or 1.5 GB for the most precise model,
each file checked by SHA-256), then indexes your photos and video frames in the background,
at low priority, with pause. With a graphics card the model runs on it (llama.cpp's Vulkan
build, about 20 times faster); otherwise on the processor's fast cores (only the P-cores on
hybrid Intel processors). You choose the model size, how many frames of each video
(the preview, 8 frames, or scene by scene: a frame every second, kept only when the picture changed), what to index and where (your folders or
the whole PC). Documents are found by their text through the index Windows already keeps.
Instead of the download you can use your own embedding model: a GGUF file already on the PC
(found in the LM Studio, llama.cpp and Hugging Face folders) or a llama.cpp server running on
it; *Try* checks that it reads both words and pictures before it is used.
The search box opens once files are indexed. Sizes, dates and kinds in the sentence are read
on this PC and the rest is what the files should show; the online AI is asked only when part
of a sentence cannot be read that way.

**Tidy up Downloads** (Files screen): the AI looks at the names of the files lying loose in
Downloads (names, sizes and months only, shown before sending) and proposes a few folders in
Downloads, Documents, Pictures, Videos or Music. Without the AI, files can be grouped by
type. Nothing moves until you press *Tidy up*; every file can be unticked, a file of the same
name is never replaced, and *Put everything back* undoes the whole tidy. Setup files of
programs already installed are offered for Quarantine, unticked.

The built-in explanations always win, Windows folders and the app's own folders are never
sent, and the AI's verdict never shows as *Safe*: if an installed app matches the folder,
a "can be removed" answer is turned into "keep it".

Found a problem that could put someone's files at risk? Please open an issue, or contact the
maintainer privately for anything sensitive.

## MCP server

Other programs can read what Easy Uninstaller finds through the
[Model Context Protocol](https://modelcontextprotocol.io): Claude Desktop, Claude Code, Cursor
or your own scripts. It is **off by default**: turn on *Settings > MCP server > Allow MCP clients*
and copy the configuration shown there into your client, for example `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "easy-uninstaller": {
      "command": "C:\\Users\\you\\AppData\\Local\\Easy Uninstaller\\easy-uninstaller.exe",
      "args": ["--mcp"]
    }
  }
}
```

The client starts the app with `--mcp` and talks to it over stdin and stdout: no window opens
and no network port is used. Every tool is **read only**, nothing is removed, moved or turned off:

| Tool | What it returns |
| --- | --- |
| `get_disk_space` | Free and total space of each fixed drive |
| `list_installed_apps` | Installed programs and Store apps: size, version, install date, bloatware |
| `list_startup_apps` | Programs that start with Windows, their impact and the app's advice |
| `list_app_caches` | Caches of well-known apps and what emptying them would free |
| `scan_files` | The file groups of a scan (temp files, duplicates, large files...) with progress |
| `get_file_group` | The files of one group of the last scan, page by page |
| `list_leftovers` | What uninstalled programs left behind |
| `scan_space_map` | Where the space on the Windows drive goes |
| `scan_offload` | OneDrive files that could be online only, files that could move to another drive |
| `list_quarantine` | What is in Quarantine and when it expires |
| `get_history` | What the app did and how much space it gave back |
| `list_uninstalled_apps` | Apps uninstalled here and how to get them back |
| `search_files` | Files by kind, size, age and name |
| `get_downloads_overview` | Loose files in Downloads and the last tidy-up |
| `explain_folder` | What a Windows or app folder is, from the built-in list |

Long lists come one page at a time (`offset`, `limit`, and `nextOffset` in the answer), with
totals and paging fields before the lists, and times in Unix seconds also come as `YYYY-MM-DD`.
Turning the server off takes effect at the client's next request. Settings shows the last
client that connected.

## Privacy

Easy Uninstaller has no telemetry, no accounts and no ads. Your settings, the quarantine,
hidden items and AI answers stay on your PC. The app goes online only in these cases:

- **Update check.** Each time it opens (unless you turn it off in *Settings > Updates*),
  the app downloads a small file, `latest.json`, from this project's GitHub Releases to see
  whether a newer version exists. Nothing about you or your PC is sent with it; GitHub sees
  the request like any other download, under the
  [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
  A new version is downloaded only when you press *Update now*.
- **AI help**, only if you turn it on, and only to the service you choose. What is sent is
  described in [AI help](#ai-help); that service's own privacy policy applies.
- **MCP server**, only if you turn it on: connected clients receive names, paths and sizes
  of apps and files. If the client uses an online AI service, that data leaves the PC.
- **The installer** downloads the Microsoft WebView2 runtime if Windows does not have it.

## Roadmap

1. ✅ App skeleton: sidebar, screens, sample data, Windows CI build
2. ✅ Installed apps: Win32/MSI programs from the registry and Microsoft Store apps (read only)
3. ✅ File scan: temp files, caches, used installers, old downloads, duplicates, large files (read only)
4. ✅ Quarantine and restore: files are moved, kept 7 days, restorable with one click; Windows restore points
5. ✅ One-click uninstall: quiet when the installer allows it (MSI, Inno Setup, NSIS, Squirrel,
   WiX bundles), else the app's own uninstaller; Store apps via PackageManager. Then its leftover
   folders, registry keys, shortcuts and settings go to quarantine on their own
6. ✅ Leftovers screen with real data, including folders no installed app owns and untouched
   for 6 months (offered unticked)
7. ✅ Space map with real data: apps, profile folders, app data, caches and Recycle Bin (read only)
8. ✅ Dark mode, following Windows or chosen in Settings
9. ✅ "What is this?": built-in explanations (EN/IT) for common folders; new groups for old
   Recycle Bin items, error reports, thumbnail cache and big unknown folders
10. ✅ Quick clean in one click; quarantine duration (3, 7 or 30 days) and drive in Settings
11. ✅ Review files one by one with previews; hide files, folders, groups or leftovers
12. ✅ AI help for unknown folders, off by default: through a subscription's own program (Claude Code,
    Codex, Antigravity CLI), an API key (Claude, OpenAI, Gemini, OpenRouter, any OpenAI-compatible
    service) or a model on this PC (Ollama, LM Studio, Unsloth Studio). Only names and numbers are
    sent; the answer is advice in its own purple tag and never moves or ticks anything
13. ✅ A more formal look: monochrome line icons instead of emoji
14. ✅ In-app updates from Settings, signed and checked before installing
15. ✅ First public release, 0.2.0
16. ✅ AI help, phases 2 and 3: search your files by writing a sentence (only the sentence is
    sent, the search runs on this PC), and tidy up Downloads into proposed folders, with undo
17. ✅ Search by content: a local index of photos and videos (EmbeddingGemma 2 on llama.cpp)
18. ✅ Release 0.3.0: app caches, history and a new Home, uninstalled apps and new-PC setup,
    reminders, similar photos, OneDrive "online only" and moving files to another drive,
    larger text, beta updates, a simpler app-like wording, and the local index on the graphics card
19. ✅ MCP server, off by default: other programs read what the app finds (read only)
20. ✅ Release 0.4.0: tidy up any folder, the MCP server, file search that also reads names,
    Antigravity CLI removed from the AI services (Google's terms), even spacing under every title
21. ✅ Release 0.4.1: Antigravity CLI back in the AI services, now that Google's updated terms allow it
22. ⬜ A stable 1.0

## Development

Requirements: [Node.js 22](https://nodejs.org), [Rust](https://rustup.rs) and, on Windows,
the [Tauri prerequisites](https://tauri.app/start/prerequisites/) (WebView2 and the MSVC build tools).

```sh
npm install
npm run tauri dev     # run the desktop app with hot reload
npm run dev           # UI only, in the browser, with sample data
npm run check         # type-check the UI
cargo test --manifest-path src-tauri/Cargo.toml
npm run tauri build   # build the Windows installer (src-tauri/target/release/bundle/nsis)
```

Every push and pull request is built and tested on Windows by GitHub Actions; the installer
is attached to the run as an artifact. Contributors (and coding agents) should read
[`CLAUDE.md`](CLAUDE.md) for the project rules and the checks to run before pushing.

### Making a release

1. Set the same version in `package.json`, `src-tauri/Cargo.toml` and
   `src-tauri/tauri.conf.json`, and merge that to `main`.
2. Push a tag for it: `git tag v0.2.0 && git push origin v0.2.0`. Or, without git, open
   *Actions > Release > Run workflow* on `main` and type the tag: it is created for you.
3. The [Release workflow](.github/workflows/release.yml) builds the installer on Windows and
   creates a **draft** release with the installer, its checksum and the files the in-app
   updater reads (`latest.json` and a `.sig` signature). Review it on GitHub and press
   *Publish*: from then on, installed copies offer the update. Tags with a suffix (such as
   `v0.2.0-beta.1`) become pre-releases, which the updater skips.

The update signing key and how updates work are described in [`docs/updates.md`](docs/updates.md);
code signing options in [`docs/code-signing.md`](docs/code-signing.md).

## Project layout

```
src/                    UI (Svelte 5 + TypeScript)
  lib/api.ts            the only place the UI talks to the system
  lib/types.ts          data shapes shared with Rust
  lib/mock.ts           sample data, removed piece by piece as scanners land
  lib/i18n/             translations: en.json (reference), it.json
  lib/screens/          one component per screen
  styles/theme.css      design tokens (colors, radii), light and dark
src-tauri/              backend (Rust)
  src/lib.rs            registers the commands
  src/disk.rs           system drive usage
  src/apps.rs           installed apps: registry (Win32/MSI) and Microsoft Store, with icons
  src/files.rs          file scan: temp, installers, old downloads, duplicates, large files
  src/files/extra.rs    Recycle Bin, error reports, thumbnails, big app folders
  src/files/photos.rs   similar photos, compared through File Explorer's own previews
  src/explain.rs        "What is this?": matches paths against known_folders.json
  src/space.rs          space map: what takes up the system drive
  src/startup.rs        programs that start with Windows: list them, turn them off or on
  src/uninstall.rs      runs uninstallers (quietly when possible) and Store app removal
  src/leftovers.rs      finds what an app left behind: folders, registry keys, shortcuts
  src/offload.rs        space without deleting: OneDrive "online only", moving to another drive
  src/cleanup.rs        removes scanned files: some groups deleted, the rest to quarantine
  src/quarantine.rs     moves items to quarantine, restores and expires them
  src/elevated.rs       the few steps that need administrator rights
  src/review.rs         reviewing files one by one, and the items the user hid
  src/restore_point.rs  Windows restore points
  src/ai.rs             AI help: services, prompt, answers kept on this PC (ai/ for the parts)
  src/updater.rs        in-app updates from GitHub Releases
  src/mcp.rs            MCP server (`--mcp`): read-only tools for other programs
docs/                   screenshots, design mockups, code signing and update notes
```

## License

[MIT](LICENSE). You can use, change and share it freely; it comes with no warranty.

The icons come from [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons)
by Microsoft, also MIT licensed; only the ones the app uses are copied into `src/lib/icons.ts`.
