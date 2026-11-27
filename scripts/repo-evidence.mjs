// Reads a repo's commit history (no file contents) and reports activity and AI co-author evidence.
// Usage: node scripts/repo-evidence.mjs owner/repo [owner/repo ...]
// Prints one JSON line per repo: commits, first and last commit dates, and how many commit
// messages credit Claude or Codex/OpenAI (Co-Authored-By lines or "Generated with Claude Code").
// Zero AI lines does not prove no AI was used; it only means none is credited in the commits.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const env = { ...process.env, GIT_TERMINAL_PROMPT: '0' };
const git = (args, opts = {}) => execFileSync('git', args, { env, encoding: 'utf8', timeout: 120000, maxBuffer: 256 << 20, ...opts });

for (const repo of process.argv.slice(2)) {
  const dir = mkdtempSync(join(tmpdir(), 'ev-'));
  try {
    git(['clone', '-q', '--bare', '--filter=blob:none', '--single-branch', `https://github.com/${repo}`, dir]);
    const dates = git(['-C', dir, 'log', '--format=%cs']).trim().split('\n');
    const msgs = git(['-C', dir, 'log', '--format=%B%x00']).split('\0');
    const claude = msgs.filter((m) => /co-authored-by:[^\n]*(claude|anthropic)|generated with \[?claude/i.test(m)).length;
    const codex = msgs.filter((m) => /co-authored-by:[^\n]*(codex|openai)/i.test(m)).length;
    console.log(JSON.stringify({ repo, commits: dates.length, first: dates.at(-1), last: dates[0], claudeCommits: claude, codexCommits: codex }));
  } catch (e) {
    console.log(JSON.stringify({ repo, error: 'not reachable' }));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
