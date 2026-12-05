# NewSociety social ops (for scheduled sessions)

Fresh scheduled sessions load everything from here:

    git clone --depth 1 -b social-media https://github.com/DGibbs1142/newsociety-site.git /home/claude/ns-ops
    cd /home/claude/ns-ops/ops && npm install --silent

- `PLAYBOOK.md`: posting rules (series counters, first-comment push targeting, music rule, hook, dashboard writes, Windsor fallback). Read it first.
- `anim.cjs` (+ `cfb.cjs` for the shared CSS): card renderer. Run from this folder: `node anim.cjs <dir>/cfg.json` (Playwright is preinstalled; needs ffmpeg).
- When a run changes PLAYBOOK.md (e.g. a series counter), commit it back to this branch so the next session sees it.
- Media for Instagram-by-URL lives in other folders of this branch (raw.githubusercontent.com/DGibbs1142/newsociety-site/social-media/...).
