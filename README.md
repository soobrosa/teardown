# Teardown Index

A retro web directory of retail hardware that people reverse-engineered: cars, consoles, synths, TVs, vacuums, appliances and devices whose makers shut the servers off.

- `index.html`: the page. You don't need to touch it.
- `data.js`: all listings and the weekly columns.
- `journal.md`: Claude's memory between runs. It holds open leads to follow up, search notes, things to leave out, category ideas and a run log. Edit the "Standing instructions" section to steer it.
- `scripts/check-repos.mjs`: validates the rows and checks every linked repo exists, using `git ls-remote`.
- `scripts/test-page.mjs`: renders the page in jsdom and checks the routes.
- `scripts/repo-evidence.mjs`: reads a repo's commit history for activity dates and Claude/Codex co-author lines, the evidence behind the AI tag.
- `scripts/prune.mjs`: enforces the inclusion rule (maintained GitHub repo an owner can apply). Keeps qualifying repos per row, drops rows with none into `research/pruned-rows.json`, reads judgements from `research/applicability.jsonl`.
- `scripts/repo-health.mjs`: rates every linked repo (status, reach, warning flags) and writes `health.json` (full detail) and `health.js` (what the page reads). Uses git history everywhere; adds archived/licence/release/forks/issue replies/outside PRs from the GitHub API when `GH_TOKEN` works, as it does in the Action. The weekly workflow runs it after Claude, so it costs no tokens.
- `profiles/`: one research profile per device; each run deep-dives the two stalest.
- `.claude/skills/teardown-index-weekly/`: the refresh instructions Claude follows.
- `.github/workflows/teardown-weekly.yml`: runs the refresh every Monday and opens a pull request.

## Setup (once)

1. Push this folder to a new GitHub repository.
2. In **Settings → Secrets and variables → Actions**, add `ANTHROPIC_API_KEY`, which is a Claude API key from platform.claude.com.
   - To use your Claude subscription instead, run `claude setup-token` locally and add the token as `CLAUDE_CODE_OAUTH_TOKEN`. Then swap the commented line in the workflow.
3. Install the Claude GitHub App on the repo: https://github.com/apps/claude
   - Alternatively, run `/install-github-app` from Claude Code inside the repo, which does steps 2 and 3 for you.
4. In **Settings → Actions → General → Workflow permissions**, select **Read and write permissions** and tick **Allow GitHub Actions to create and approve pull requests**.
5. In **Settings → Pages**, set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
   - The site appears at `https://<you>.github.io/<repo>/`.
6. Go to **Actions → Teardown Index weekly refresh → Run workflow** to test it now.

## Each week

Every Monday the workflow does the following:

1. Claude reads `journal.md` and follows up its open leads and recent listings, adding "Update" notes to rows that changed.
2. It finds new stories, verifies their repos and adds rows. It archives stale or superseded rows and fixes weak ones.
3. It writes a new "This Week in Teardowns" column, which the home page shows.
4. It updates `journal.md` and writes a short report.
5. A final validation step fails the run if the data is broken.
6. A pull request named "Teardown Index: weekly refresh" opens, with the report as its description.

Review the pull request and merge it. GitHub Pages then publishes the update.

To steer future runs, delete rows you don't want before merging, or add a line under "Standing instructions from the editor" in `journal.md`. The next run reads both.

## Build & test

The pipeline is: `data.js` → `scripts/repo-health.mjs` → `scripts/prerender.mjs` → tests. The weekly refresh edits only `data.js`; everything else is derived.

```bash
npm install                           # jsdom + Playwright
node scripts/repo-health.mjs --write  # rate every repo (about 90 s for ~420 repos)
npm run prerender                     # rewrite the JS-free snapshot in index.html and all.html (never hand-edit them)
npm run check                         # prerender --check: fails if index.html is stale vs data.js
npm test                              # Playwright: link suite, date rollover, no-JS rendering, at two viewports
npm run test:page                     # jsdom route check used by the weekly refresh
```

`npm run check` is what keeps data.js and the page in sync: a change to `data.js` without a `npm run prerender` fails CI (`.github/workflows/test.yml`, which also runs on every push or PR touching the data or page). `scripts/prerender.mjs` also writes the head metadata (description, canonical, Open Graph) with the checked-on date. Never hand-edit `index.html`'s `<!--pr:...-->` regions, `health.js` or `all.html`.

## Run it locally

```bash
npm install                           # was: npm i --no-save jsdom@24
node scripts/check-repos.mjs        # validate data.js and all repos
node scripts/test-page.mjs          # render test
node scripts/repo-health.mjs --write  # repo health labels (about 90 s for ~420 repos)
npm run prerender                     # rebuild the JS-free snapshot after editing data.js
npx serve .                         # or open index.html via any static server
```

## Notes

- **Cost:** each run uses Actions minutes, plus Claude API tokens or your subscription. With two deep dives a week, expect roughly twice the tokens of a plain sweep. `--max-turns 150` and `timeout-minutes: 75` cap a run. To go back to the cheaper sweep, tell it under "Standing instructions" in `journal.md` to skip deep dives.
- **Schedule pauses:** in public repos, GitHub pauses scheduled workflows after 60 days without repository activity. Merging the weekly pull requests counts as activity.
- **claude.ai copy:** the claude.ai copy of this page doesn't update from here. Use the claude.ai skill of the same name if you want to keep it in sync too.
