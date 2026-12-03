# OpenCode model catalogue readiness and Desktop packaging (2026-12-03)

Two questions behind entrust 0.54.0 and 0.55.0's OpenCode adapter:

1. Does the OpenCode V2 server offer any signal that a location's model catalogue is final, so that `status` and a
   worker's model check could wait for it instead of guessing a delay?
2. Where do OpenCode Desktop builds put the CLI they ship and the model store they keep, on macOS, Windows and Linux?

Both are answered from the public source at pinned tags and from runs of the released CLI binaries. The labels used
below: **observed** (a run on this container), **source** (read from the pinned source, not run), **convention**
(a framework default not stated in the OpenCode source), **unverified** (nothing read or run supports it).

## Method

- Catalogue timings: the released Linux x64 builds of `@opencode/cli` 2.1.2, 2.4.3 and, for one cold run, 2.4.4 were
  started with `serve --hostname 127.0.0.1 --port 0` as the adapter starts them. Each run used an empty home and
  empty XDG directories, a random server password, no provider credentials and an empty project directory, so only
  the built-in free `opencode` models exist (10 or 11 models, not the 16 to 20 a signed-in user has). Each run
  polled `GET /api/model?location[directory]=<project>` and `GET /api/plugin?location[directory]=<project>` every
  100 ms for six seconds from the first read and listened to `GET /api/event`. Times below are milliseconds after the
  process was spawned unless they say "after the first read". Every server was killed afterwards.
- A local plugin whose `setup` waits 3 s (and one that waits 7 s) and a plugin that registers a model transform 3 s
  after `setup` returns were used to separate plugin settlement from other catalogue changes.
- Source: `https://raw.githubusercontent.com/anomalyco/opencode/v2.1.2/` and `.../v2.4.3/` (the same tags are served
  under `sst/opencode`); Desktop packaging: `https://raw.githubusercontent.com/sst/opencode/v2.4.3/packages/desktop/`.
- Each fact was re-checked by a second reader who re-ran the binaries and re-fetched the sources; where the second
  reader disagreed the corrected value is used here.

## Is there a "catalogue is final" signal? No

| Candidate | Finding | Label |
| --- | --- | --- |
| `GET /api/model` waits for plugins (2.1.2 only) | The handler waits up to 5 s for the location's plugins to activate (`packages/server/src/handlers/model.ts`, `packages/server/src/location.ts`), then answers HTTP 503. A 3 s plugin made the first read take 3.6 s; a 7 s plugin made it answer 503 after 5.1 s, and a retry then blocked until activation finished (2.5 s) and answered 200. The wait is gone in 2.4.3 and 2.4.4 (no `awaitPlugins` in either file); the served OpenAPI text says "The snapshot may precede initial plugin settlement." in both. | source + observed |
| `GET /api/info` | No readiness field (`version`, `pid`, `urls`, `paths`, `capabilities`, and `hostname` from 2.4.3). Server-wide, not per location. | observed |
| `POST /api/plugin/await-activation` | Exists only in an older beta build. 404 on 2.1.2 and 2.4.3. | observed |
| `plugin.updated` on `GET /api/event` | Fires after plugin setup ends (3.85 s after spawn on 2.1.2 and 4.2 s on 2.4.3 for the 3 s plugin) and again on any later inventory change. Volatile by contract ("events during disconnection are missed"), so a client must subscribe before the location is first touched. It does not cover a plugin that registers later by itself. | source + observed |
| `GET /api/plugin` inventory | `[]` until the location's first activation ends, then 89 to 90 entries (2.1.2) or 102 to 103 (2.4.3). It is not a catalogue-final signal: in cold 2.4.3 runs models appeared before the inventory in one run, and in two others the list changed again about 145 ms after the inventory filled. | observed |
| `models-dev.refreshed` (global event) | Published only when the fetched body differs from the cache digest, so it fires on a cold cache (1.2 to 1.8 s after spawn on 2.1.2; 2.0 and 2.9 s in two 2.4.3 runs) and never on a warm start. Absence means nothing. | source + observed |
| `model.updated` (location event) | A "changed" signal that fires for the refresh and for a plugin's late transform. It never says "last". | observed |

Consequence: nothing marks the catalogue final. What exists settles plugins only. List changes after that (the
models.dev refresh on a cold cache, a plugin registering later) have no covering signal, so a bounded poll until the
list stops changing is the strongest design the routes allow. `catalogueCompleteness` therefore stays `unknown`.

## Observed timings

Cold runs (no cache). One reference point throughout: the moment the first `/api/model` answer arrived, which is also
where the adapter's wait window opens. Times are milliseconds, recomputed from each run's recorded polls (the
`rows`: send time, duration, model count, per 100 ms poll) rather than copied from earlier summaries. "Models" is the
first poll that listed any; "last change" is the poll that saw the list stop changing, measured from the first answer.

| Run | Version | Server listening (after spawn) | First answer (after spawn) | Models in the first answer | First models, after the first answer | Last change, after the first answer |
| --- | --- | --- | --- | --- | --- | --- |
| first reader c1 | 2.1.2 | 371 | 879 (read took 470) | 10 | at once | 904 |
| first reader c2 | 2.1.2 | 308 | 806 (456) | 10 | at once | 222 |
| first reader c3 | 2.1.2 | 332 | 818 (444) | 10 | at once | 335 |
| second reader c1 | 2.1.2 | 312 | 785 (439) | 10 | at once | 352 |
| first reader d1 | 2.4.3 | 352 | 503 (104) | 0 | 654 | 919 |
| first reader d2 | 2.4.3 | 410 | 568 (102) | 0 | 738 | 738 |
| first reader d3 | 2.4.3 | 265 | 391 (84) | 0 | 596 | 857 |
| second reader e1 | 2.4.3 | 351 | 1570 (1167: the first read blocked) | 0 | 604 | 604 |
| second reader e2 | 2.4.3 | 312 | 459 (116) | 0 | 642 | 792 |
| second reader e3 | 2.4.3 | 551 | 683 (97) | 0 | 627 | 745 |
| second reader e4 | 2.4.3 | 370 | 497 (82) | 0 | 627 | 627 |
| second reader f1 | 2.4.4 | 328 | 454 (82) | 0 | 376 | 376 |

Read across a column: on 2.1.2 the first answer arrives 0.79 to 0.88 s after spawn and the list stops changing 0.22 to
0.90 s later; on 2.4.3 the first answer is empty and arrives 0.39 to 0.68 s after spawn (1.57 s once, when the first read blocked), the first models
0.60 to 0.74 s after it, and the list stops changing 0.60 to 0.92 s after it; the one 2.4.4 run answers empty 0.45 s after spawn and lists models 0.38 s
after that first answer, so the 2.4.3 range is not a range for all of 2.4.x. The longest time from the first answer to the last change in these twelve runs is 0.92 s.
In runs d1, d3, e2 and e3 the list changed after the first models (the 11th model, `beam-free`, dropped when the
models.dev refresh landed), so "first models" and "last change" differ there. Earlier summaries gave 0.7 to 1.8 s;
that range measured from the first read being sent, or from spawn, and the 1.77 s value was run e1 counted from the
blocked read's start. They are not comparable with the table. The recorded polls behind every row were kept by the researchers but are not
tracked in this repository (they hold local paths), so the table can be re-derived only by repeating the runs; the
warm-start, delayed-plugin and late-registration figures below come from the same untracked runs, and the per-model
lists (the five free models replaced on 2.1.2) were not recomputed here.

Warm start (same data and cache directories): 2.1.2 first read 10 models and no change in 4 s; 2.4.3 first read 0, then
10 at 1.08 s.

Delayed plugin (3 s `setup`): 2.1.2 blocks the first read for 3.3 to 3.6 s (also for a second, cold directory on a warm
server: 3.26 s); 2.4.3 answers 0 models in 39 to 104 ms and the plugin's change is visible at 4.1 to 5.0 s.

Late registration (a plugin adds a model transform 3 s after `setup` returned): the catalogue changed at 3.7 to 3.8 s
and a model that had had no variants for about 3 s gained one, with no `plugin.updated`. A variant can therefore appear
after its model with nothing to announce it.

What the data supports:

- The first read on 2.4.x usually answers an empty list in about 0.1 s but once blocked for 1.2 s; the models arrive
  0.60 to 0.74 s after that first answer on 2.4.3 (0.38 s in the one 2.4.4 run). A single read, which `status` used before this change, shows `MODEL=none` against a Desktop store.
- On 2.1.2 the first read blocks until plugins have activated and returns the bundled snapshot; the cold refresh that
  replaced five of the ten free models landed within about 0.9 s of the first answer (0.22 to 0.90 s in the four runs).
- Every cold list stopped changing within 0.92 s of the first answer (table above). A wait of 1.5 s of unchanged
  lists after the first answer, capped at 5 s, covers the twelve runs with at least 0.58 s to spare. It costs 1.5 s when the list is already
  stable at the first answer and up to about 2.4 s (0.92 s plus 1.5 s) when it changes late. A plugin that needs N seconds adds about N, so a cap of 5 s does not cover plugins
  slower than that, and the output says when the cap ended the wait (`catalogueSettled: false`).
- `GET /api/model/default` follows the same pattern. With a project configuration that sets `model`, a cold 2.4.4
  server answered it `200` with `data: null` until between about 0.3 and 0.6 s after the server listened (and the catalogue as an empty list), then
  with the model; 2.1.2 blocked the first read for 0.5 s and answered the model at once. A run that reads the
  default before any catalogue read would be told that no model is set; and OpenCode's own default falls back to
  another provider's model when the configured one is not yet listed (`packages/core/src/model.ts` at v2.4.4). So
  `MODEL: inherit` now reads the model the configuration sets and waits for that model in the catalogue; it no longer
  asks the server for its default. (observed, one run per version, plus a second probe of 2.4.4)
- A model seen early in a catalogue can leave it when a later refresh lands (the 11th model of the cold 2.4.3 runs);
  the worker's check returns on the first match, so it can pass a model a later list drops. Not changed here.
- The model check a worker runs before creating a session now opens its 5 s window when the first response arrives,
  retries HTTP 503 inside the window (2.1.2's plugin-wait timeout), and reports a window that ends mid-read as "did not
  appear", not as a transport failure.

## Desktop packaging (prod channel, app id `ai.opencode.desktop`)

At v2.4.3 Desktop is Electron with electron-builder (`packages/desktop/package.json`, `electron-builder.config.ts`),
not Tauri. No Desktop install was observed on any machine. Labels used below: source-confirmed (macOS bundle and
staged layout, read from the pinned source); unverified (Windows install root: the installer's NSIS macro plus
electron-builder's default; Linux `/opt/OpenCode`: an electron-builder convention).

| Platform | Bundled CLI | Version file | Model store | Label |
| --- | --- | --- | --- | --- |
| macOS | `OpenCode.app/Contents/Resources/opencode-cli`, in `/Applications` or `~/Applications` | `opencode-cli.version` beside it, bare `X.Y.Z` | `~/Library/Application Support/ai.opencode.desktop/drafts.sqlite` | source (bundle layout, store); the install directory is the user's choice |
| Windows | `%LOCALAPPDATA%\Programs\ai.opencode.desktop\resources\opencode-cli.exe` | `opencode-cli.version` (the same name, not `opencode-cli.exe.version`) | `%APPDATA%\ai.opencode.desktop\drafts.sqlite` | the NSIS macro rewrites the install directory to the app id (`resources/windows/installer.nsh`); the `%LOCALAPPDATA%\Programs` root is the electron-builder default: convention |
| Linux deb/rpm | `/opt/OpenCode/resources/opencode-cli` | `opencode-cli.version` beside it | `${XDG_CONFIG_HOME:-~/.config}/ai.opencode.desktop/drafts.sqlite` | `/opt/OpenCode` and the Electron app-data location: convention, unverified |
| Linux AppImage | none fixed (a squashfs mounted at a random path while it runs) | | same as deb | covered only through the staged copy below |

Facts that hold on every platform (source):

- The extra resources `opencode-cli`, `opencode-cli.exe` and `opencode-cli.version` are copied to the resources directory
  (`electron-builder.config.ts` `extraResources`); the release build fails when the version file is empty (`afterPack`).
  The version file holds the CLI package's `version` with no newline (`script/utils.ts`).
- Before spawning, Desktop stages a second copy of the CLI at `<userData>/cli/<version>-<arch>/opencode-cli[.exe]`
  (`src/main/service/desktop-cli.ts`, `cli-version.ts`), with userData = appData + app id (`src/main/lifecycle/configure.ts`).
  That copy, not the bundle path, is what Desktop runs, and it exists for AppImage and non-default installs.
- "Install CLI..." exists on macOS only and copies the CLI to `~/.opencode/bin/opencode`; on Windows and Linux Desktop never
  puts `opencode` on PATH.
- Beta and dev builds are other apps (`OpenCode Beta`, `ai.opencode.desktop.beta`, version `0.0.0-beta-<run>`); a version
  that is not `X.Y.Z` is rejected by the adapter's stable-version check, so they never win a comparison.
- The store is `drafts.sqlite` with table `state(name, key, value)`; the `opencode.global.dat`/`model` row the adapter reads
  is defined in the renderer and was not found in the main-process source.

What the adapter now does with them: it looks for the bundle on each platform, for staged copies on every platform (only
directories ending in `-<arch>`), takes the highest stable version (a tie prefers the bundle, on macOS `/Applications`
first), and reads the store from the platform's location. On macOS two different Desktop apps now resolve to the highest
version instead of being ignored. All platform paths other than macOS are synthetic in the tests: the Windows and Linux
rows are unverified against a real install.

## Limits

- No provider credentials, so catalogue sizes are 10 or 11, not those of a signed-in user; the link between a real user's
  late providers and the models.dev refresh is an inference.
- Linux x64 only; a macOS or Windows server may differ in start time.
- Plugin delays were synthetic; real plugins (package installs, network) can take longer than the 5 s cap.
- The 2.4.4 result is one cold run.
- Desktop facts are source-only and none was observed: the macOS bundle and staged layout are source-confirmed; the
  Windows install root (NSIS macro plus electron-builder default), `/opt/OpenCode` (electron-builder convention) and
  the Windows and Linux app-data locations are unverified.
- Not changed: pre-release Desktop builds (they are other apps and their versions are rejected).
