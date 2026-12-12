# Chordbook

A pocket music stand for guitar. Mobile chord-and-lyrics editing, semitone transposition (including slash basses), capo and sounding key, guitar chord diagrams, favorites and ordered setlists, autoscroll, screen wake lock where supported, fullscreen, text sizing, metronome, and ChordPro import/export.

Built with React, TypeScript and the FreeAppStore SDK. Library persistence uses `@freeappstore/sdk/persist`; account/profile, theme and text preferences use the SDK Shell; the offline app shell uses the SDK PWA controller. No account is needed. Songs are stored only in this browser on this device; clearing site data removes them. Export your important songs as ChordPro files.

Live: https://chordbook.freeappstore.online

The song toolbar's **⋯** menu holds **Copy song**, which copies the displayed chords, lyrics and tempo as ChordPro text, with timing directives and concise song/view context for sharing or diagnosing differences. Copying does not change the saved song.

On a song page, tap the key or BPM beside Play to open transpose, tempo and the displayed song's chord fingerings. Changes apply immediately and are remembered for each song on this device, including Discover previews, without editing or saving the song. Reset restores the song's saved defaults. Bass follows the transposed chord and capo immediately, including while a chord is held, without restarting the beat clock.

Tap a chord or its dots on the song to play from that exact occurrence. Chord-shape browsing is in the playbar settings. The **ⓘ Song information** button holds chart guidance, explanatory comments and arrangement/source notes; the sheet keeps its playable section headings. Copy/export retains the underlying notes and timing directives.

Tap the key/BPM in the playbar and use **Count by** to show fewer or more counts for a song. Only exact groupings are offered: every chord, bar and pickup keeps whole counts with at least one dot per chord. Dots, metronome and displayed BPM change together while the music keeps the same speed. The meter can remain 12/8 while Hallelujah shows dotted-quarter counts. This choice is remembered per song on this device; source changes validate it again, and copy/export includes the effective counting unit without rewriting saved text.

Song pages keep their controls in one compact header and one bottom playbar. **AI tools** and **Fullscreen** have separate icon buttons; both remain available in fullscreen alongside the menu and exit action. The **⋯** menu holds collection icons, source selection, edit, copy, export and **ⓘ Song information**. Library/setlist rows and Discover tiles use the same fixed-size membership icons with checked/accented states, accessible names and tooltips. Adding to a setlist also saves the song to the library; removing it from the setlist keeps the library copy. Existing personal arrangements are reused by song identity, so adding a catalog preview does not overwrite lyrics or create a second copy.

Desktop uses two columns: the song list and the reader. Choose **My library**, **My setlist** or **Discover songs** in the compact collection filter above the list; saved-song labels share that row as another filter. Phones use the same filters before opening a song, and Back returns to the list. There is no separate navigation rail or duplicate collection toolbar.

The AI popup offers agent lookup and paste-with-AI from both standard charts and saved arrangements. Closing it keeps a pending lookup running, and reopening the song resumes a stored request. Successful results open the personal saved arrangement; storage failures leave the selected source unchanged. Song pages no longer add separate AI/import panels below the chart.

**AI never writes lyrics.** Paste with AI shows the model the pasted text with every word numbered, and the model answers with positions only. For a chart, it gives a word range for each numbered chord occurrence. Without a chart, it gives sections, chord names and the word position of each chord in each lyric line. The app copies the words out of the pasted text at those positions and builds the selected arrangement's original chords, sections and clock around them. A reply that carries lyric text, or points outside the text, is refused. Reviewed inline word cues use a unique ordered source-word match; ambiguous/missing cues are refused, and uncued held boxes do not claim a new word onset.

**Get lyrics from my agent** runs a ProAgentStore `web.extract` lookup in copy mode. The agent finds a page that shows the song's lyrics and checks the title and artist on that page. It points at the lyrics, and ProAgentStore copies that text verbatim; the agent writes nothing. The copied text opens in Paste with AI, which parses it straight away for review, and the source page is kept in the saved song's note. The lookup uses each signed-in user's own ProAgentStore connection, approved for Chordbook; app ownership is not required. Pending requests are tied to that account and keep the arrangement selected when the request began. Parsing retains the arrangement's chord occurrences, meter, pickups, durations, main-beat grouping and internal tempo. Incompatible results are rejected, and edits made during a fetch are protected. Older requests without account information are retained but not resumed automatically.

**Paste with AI** uses your own Anthropic key with [per-app permission](https://github.com/freeappstore-online/platform/issues/504). When access is missing, open key settings to add or review your key and explicitly allow Chordbook to use it. Settings open in a separate tab, keeping your pasted text, selected arrangement and unsaved review here. Return and request clean-up again after allowing access; returning does not send an AI request or save a result. The signed-in identity shown beside the recovery link helps you choose the matching account in key settings.

## Song library

The searchable catalog contains **1,188 entries** across classic rock, rock and roll, pop, indie, country, folk, soul, blues, reggae, sea shanties, carols, opera and more:

- **364 traditional lyric selections with practice chords** (not necessarily every verse).
- **337 chord charts** ([what they are and how to contribute one](docs/chord-chart.md)): the song's sections and chords bar by bar, with a cue above the bar where each lyric line starts (up to three words for a section's first line, one word for every other line, plus in some charts the one word each chord lands on, shown under it), for bar-accurate play-along. Written from music knowledge, never copied from chord sites; keys and voicings are practice settings.
- **87 simplified chord practice starters** for modern songs, without copyrighted lyrics. Key/capo values are practice settings, not verified recording keys; palettes are not full transcriptions.
- **400 chart references** that open with search links to Ultimate Guitar, Songsterr, Chordify, E-Chords, Chordie and Google, plus two ways to bring the song in: paste the whole page for AI to import (your own Anthropic key) or copy it in yourself. No chords or keys are inferred for these entries.

The top-bar search lists your library first, then this catalog, then **Find with AI**: about 32,000 other song names (title, artist and year only). Picking one opens **Add with AI** with the name filled in. The Song name box there suggests the same names; any other name can be typed. Each song is listed once per artist. The names come from [Wikidata](https://www.wikidata.org) (CC0), are kept in `web/src/song-titles.txt` and load on the first search. To refresh them, run `node --experimental-strip-types scripts/song-titles.ts` in `web/`.

Browse by genre and availability, sort by artist/title, and search without matching accents or punctuation. Results show 24 entries per page. Existing device-local libraries are preserved; catalog songs are added only when chosen. New installations begin with the traditional collection. Users can enter their own lyrics or import their own ChordPro/plain-text sheets. Library content attribution is in `web/src/library.ts`, `web/src/traditional-extra.ts` and each traditional sheet's note. Modern titles and artists are curated factual references in `web/src/catalog-data.ts`; practice palettes are in `web/src/chord-starters.ts`. No scraped lyric dataset is included.

## Development

Node 22+, pnpm 10.30.3.

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm test
pnpm build
fas check
```

Pushes to `main` deploy through the FAS keyless workflow.

### Live lyric lookup QA

The opt-in harness exports the exact production lookup tasks for Let It Be, Hallelujah and Hey Jude and a frozen manifest containing the selected chart, lesson/protocol identity and request. It never contacts an account or fetches lyrics itself. Ordinary tests skip the external-file command and write no QA artifacts; a small synthetic evaluator suite runs offline.

The ordinary test suite also includes `web/src/let-it-be-approved-lookup.test.ts`: the approved 144-occurrence chart is checked against an anonymized replay of the user-approved current 30-row lookup structure. It covers all 284 playback beats, 92 cue onsets, pickup ownership, flowing phrases, source selection, personal preferences and save/copy/export/import. Every lyric word in the replay is a synthetic token; no fetched modern lyrics, network access or account spending are required. This protects the approved behavior; independent source fidelity remains part of the optional live audit.

```sh
CHORDBOOK_QUALITY_REQUESTS=/tmp/chordbook-lyrics-quality-requests.json pnpm --dir web quality:lyrics
```

This writes `/tmp/chordbook-lyrics-quality-requests.json` and `/tmp/chordbook-lyrics-quality-requests.json.manifest.json`. Keep that manifest with the results: evaluation uses its original arrangement, even after the catalog changes. The exported request list retains each `slug` and `task` and adds the case identity. Export prompt variants to separate request/manifest files; the case revision, chart, protocol and reviewed annotations must remain the same for comparison, while request/prompt digests may differ.

When separately authorized, run each exported `task` through the official ProAgentStore MCP connection on the user's verified lookup instance. Do not use direct account HTTP calls or token extraction. Save externally produced results in this version-1 envelope, copying `manifestId`, `caseId`, `revision`, `chartId` and `protocol` from the matching export:

```json
{
  "version": 1,
  "manifestId": "<manifest hash>",
  "run": { "id": "trial-1", "kind": "generation" },
  "observations": [{
    "caseId": "the-beatles-let-it-be",
    "revision": "<case revision>",
    "chartId": "<chart hash>",
    "protocol": "occurrence-text-v1",
    "task": { "status": "completed", "result": { "title": "...", "placements": [] } }
  }]
}
```

`task` can instead contain the exact failed task status/error; provider reason text is read only as input and excluded from the report. Optional `run.appRevision`, `run.model` and `run.runtimeRevision` are declared identities, not inferred from current source. Optional observation `durationMs` and `costMicros` remain unknown when absent. Use `kind: "rescore"` for offline rescoring of an existing response; it is not a fresh model trial. Optional `app.review: "opened" | "rejected"` and `app.save: "saved" | "rejected"` describe client-reported evidence, never verified storage. The existing `App.lookup-feedback.test.tsx` tests verify the real save path with synthetic inputs, including quota failure and retry.

```sh
CHORDBOOK_QUALITY_MODE=incremental CHORDBOOK_QUALITY_MANIFEST=/tmp/chordbook-lyrics-quality-requests.json.manifest.json CHORDBOOK_QUALITY_RESULTS=/tmp/chordbook-lyrics-quality-raw-results.json CHORDBOOK_QUALITY_REPORT=/tmp/chordbook-lyrics-quality-report.json pnpm --dir web quality:lyrics
```

Incremental mode evaluates present samples and marks missing/pending samples `incomplete`; zero observed samples fail. The old slug-keyed result format still works without `CHORDBOOK_QUALITY_MANIFEST` in explicit incremental mode, but is always marked `unbound_legacy`/`incomplete` and cannot support a comparison claim. `CHORDBOOK_QUALITY_LEGACY=1` selects the earlier body-response protocol only for that legacy inspection; it does not change a loaded frozen manifest.

To compare two bound result sets, set `CHORDBOOK_QUALITY_MODE=comparison`, `CHORDBOOK_QUALITY_BASELINE` and `CHORDBOOK_QUALITY_BASELINE_MANIFEST`, plus the candidate's `RESULTS`, `MANIFEST` and `REPORT` paths above. Distinct run IDs and compatible frozen case identities are required. Missing required samples, duplicated cases, incompatible contexts, an unmet expected outcome or a regression in any case fail the command after writing a safe report. An improvement elsewhere cannot hide that regression. `comparison_passed` means a complete comparison matched all expected candidate outcomes without observed stage regressions; expected refusals still count as unsuccessful imports, and passing does not establish statistical model improvement. Reports include every case and stage denominator. Duration sums and cost totals appear only for generation trials with comparable provided metrics; unknown values stay unknown.

Agent lookups now return copied page text, not placements: a lookup result must go through Paste with AI before it has `placements` to evaluate. Evaluation runs the production parser, arrangement validation, beat-dot rendering, in-memory song transformation and ChordPro export/import. `musicAccepted` covers those mechanical checks; it proves neither source fidelity nor storage success. Reviewed onset checks use an explicit `gold` revision and ordered occurrence IDs/text in the manifest; bundled cues are not automatically an independent review. Unreviewed alignment and source fidelity remain `not_reviewed`. Synthetic fixtures prove the checker works, not that a modern song's real words are correct. Expected negative fixtures pass classification tests but still count as unsuccessful imports.

Inputs are limited to 2 MiB, 16 cases and 512 occurrences / 2,048 ticks per case. Shareable reports contain numeric metrics, bounded mismatch IDs, declared version identifiers and allowlisted error codes, without lyric text, freeform section headings, source URLs or raw provider/error messages. Keep raw results and manifests only in temporary files outside the repository and CI artifacts; remove them after the audit. Never commit modern lyrics or user arrangements. No evaluation command performs network calls, retries an AI request or spends account credit.

MIT license covers app source code and the original simple practice arrangements. Traditional lyric texts are public domain; song titles and artist names are descriptive references.

## Chord charts and saved lyrics

Prepared songs open in **Chord chart**. Repeat the chord at the start of every bar; add another box only when the harmony changes inside that bar. Dots show how many beats each chord lasts and fill during playback. A full 3/4 bar has one three-dot box; a G-for-two-beats/D7-for-one-beat bar has two boxes with two dots and one dot.

Choose **Chord chart** or **My saved lyrics** in the **⋯** menu. **My saved lyrics** opens the device-local arrangement unchanged. Source choice is remembered per song with transpose and tempo. Viewing the standard chart never replaces saved text; **Edit saved lyrics** explicitly names its edit destination. Copy includes the displayed source and lesson version.

Amazing Grace's version-4 trial uses whole-chord parentheses for four optional passing changes: `(D7)` on the first lyric line of each verse (or its transposed equivalent). If omitted, hold the preceding chord and count the same beat; the following chord stays on time. Cadential changes remain unmarked, and playback still sounds the full written arrangement. The original four-line verse layout, 88 boxes and 192 quarter-note ticks are unchanged. ChordPro writes the marker as `[(D7)]`; outer optional parentheses are distinct from extensions such as `C(add9)`. The convention and omission rule are explained in Song information, with a [publisher notation guide](https://www.churchofjesuschrist.org/study/manual/using-the-songbook/using-the-songbook?lang=eng).

Amazing Grace follows the public-domain Excell setting of NEW BRITAIN from the [Open Hymnal score](https://openhymnal.org/Pdf/Amazing_Grace-New_Britain.pdf) and [ABC source](https://openhymnal.org/Abc/Amazing_Grace-New_Britain.abc), reduced to G, D7, Em and C. Its four natural lyric lines per verse retain their phrasing and wrap responsively instead of putting each bar on a separate row. Blank-text chord boxes continue a held word; pickups at a new lyric line remain under the previous chord without an extra box. Its 88 chord boxes cover 192 quarter-note beats: 48 per verse, including pickups and partial bars. Blank lyric text under a chord box continues the held word. Its chart is transposed to the saved song's major base key, then personal transpose is applied; saved tempo and capo are retained. Modern cue-only charts keep short checked word cues; their `—` means no new cue rather than claiming a held lyric.

Ordinary lyric chords retain their earlier one-bar timing. Optional `{beats: 2,1}` directives immediately before lyric or bar lines provide durations for exactly that line's chord occurrences. Durations must be integers 1–12 and match the chord count; invalid annotations fall back to existing timing. `{pickup: 1}` places the first event on the one-beat anacrusis. These directives remain in ChordPro export, with ordinary `[G]` chord tokens.

The file format uses ChordPro as its base. Chordbook adds `{beats}`, `{pulse}`, `{pickup}` and `{section}` for its timing and section handling; these extensions are not standard ChordPro playback instructions. Other ChordPro readers may display the chords and lyrics without reproducing the exact timing. Numbered AI lyric placements are an internal response protocol, not another saved-song format.

**Recently viewed** lives in the song-list collection filter. It remembers the last 30 distinct opened songs on this device, newest first, with separate guest and signed-in account histories. Viewing a catalog song does not save it to the library or duplicate its lyrics in history.

Individually checked standard charts are registered in `web/src/prepared-charts.ts`. Each has its own version and full-lyric/cue classification; adding a chart does not change Amazing Grace's approved arrangement. Saved minor base keys transpose minor standard arrangements, just as saved major keys transpose major arrangements. Saved BPM, capo and personal playback preferences remain intact.

The next checked batch uses these practice settings:

| Song | Meter | Boxes / ticks | Default tick tempo | Checked arrangement |
| --- | --- | --- | --- | --- |
| Scarborough Fair | 3/4 | 42 / 126 | 90 quarter notes/min | Oxford traditional melody, original beginner A-Dorian harmony; two verses and an eight-bar practice instrumental |
| Greensleeves | 6/8 | 39 / 144 | 180 eighth notes/min | Historical Macfarren setting in Chappell, reduced to root-position guitar chords; verse, refrain and instrumental |
| When the Saints Go Marching In | 4/4 | 52 / 192 | 105 quarter notes/min | Carnegie Hall and Musica Viva melody; two verses and a practice instrumental |
| Auld Lang Syne | 4/4 | 28 / 96 | 90 quarter notes/min | Richards Liederseiten and North Atlantic Tune List; existing three-section lyric selection |
| House of the Rising Sun | 6/8 | 128 / 768 | 219 eighth notes/min | Publisher-checked intro and opening cues; later six-verse/solo practice form retained, without a recording-sync claim |
| Hallelujah | 12/8 | 95 / 672 | 168 eighth notes/min | Publisher-checked opening and 6+3+3 C/F/G bar; four existing sparse-cue verse/refrain practice cycles and tonic outro |
| Stand by Me (Ben E. King) | 4/4 | 88 / 352 | 118 quarter notes/min | Source-checked recording form with eight-bar early choruses, instrumental solo and final chorus; G shapes with capo 2, sparse checked cues |
| Three Little Birds | 4/4 | 52 / 208 | 74 quarter notes/min | Four tonic intro bars and eight-bar choruses/verses; source-checked three-chord reduction with a finite practice outro |

In 6/8, each dot is an eighth-note subdivision: count 1–2–3, 4–5–6. Thus Greensleeves' 180 ticks/min is a dotted-quarter pulse of 60, and House of the Rising Sun's 219 is a dotted-quarter pulse of 73. Hallelujah's 12/8 now shows one dot per main dotted-quarter beat: two dots for a half-bar chord, four for a full bar and one for a short F/G change. Its displayed tempo and metronome count those main beats at 56 BPM by default. The portable `{pulse: 3}` directive groups three eighth-note ticks into one dot without changing chord durations or playback speed; ChordPro retains the internal 168-eighth-note tempo with a counting-unit comment. Song information explains the counting unit, provenance and exact scope of each arrangement.

An exact unchanged copy of the old Hallelujah 4/4 chart at its old default 60 BPM uses the checked chart's 168-eighth-note tempo in **Chord chart**. A compatibility fingerprint recognizes that single bundled default without rewriting stored data. Tempo-edited or customized arrangements keep their saved BPM, and **My saved lyrics** always keeps the original copy and tempo.

Jingle Bells remains outside the prepared registry: its source research and lyrics-free timing plan are tracked in [#70](https://github.com/freeappstore-online/chordbook/issues/70), but a tool content filter blocked the lyric-chart write. No revised Jingle Bells chart is shipped in this batch.

AI lookup diagnostics record bounded structural metadata and observed request, validation, review and Save outcomes through the account-bound FAS logger. They contain no lyric bodies, pasted text, custom titles, provider reason prose or source URLs. Source identifies the body actually selected: `standard` for the selected lesson, `catalog` for a catalog preview, and `saved` for personal text, whether or not it contains chords. Missing historical origin stays unknown; older `unprepared` tags are retained as recorded. The original selected source, lesson/prompt/protocol versions and musical clock stay attached to the attempt; old pending requests explicitly retain unknown historical context. PAGS completion, accepted preview and confirmed Save are separate facts. Closing a tab leaves unobserved outcomes unknown, and stopping local waiting does not cancel the remote task.

Diagnostic `sequence` orders one restored observer stream, not an atomic timeline across tabs. `attemptId` links the operation, `observerId` distinguishes tabs/reloads, `eventId` identifies a delivery and `observationKey` makes repeated stage observations recognizable. FAS server logs currently expire after seven days; delivery remains best effort and an absent log is not proof an action did not happen. Cloud emission requires the verified account-bound SDK release; all delayed callbacks also check their original account and request generation.
