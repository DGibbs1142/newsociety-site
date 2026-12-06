#!/usr/bin/env python3
# Publishes the issue the Sunday autopilot will send: writes
# integrations/google-sheets/next-issue.json from the NEWSLETTER_ISSUE object in
# Code.gs (or in a draft file given as an argument). Code.gs in Apps Script reads
# that JSON from GitHub (main) every Sunday, so a new issue only needs a merged
# PR, not a re-paste into Apps Script.
#   python3 integrations/google-sheets/set-next-issue.py [draft.js]
# The issue's dateline must be the Sunday it should go out ("Sunday, December 13,
# 2026"); the autopilot skips anything not dated that day.
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
src = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(HERE, 'Code.gs')
js = r"""
const s = require('fs').readFileSync(process.argv[1], 'utf8');
const m = s.match(/const NEWSLETTER_ISSUE = (\{[\s\S]*?\n\});/);
if (!m) { console.error('NEWSLETTER_ISSUE not found'); process.exit(1); }
process.stdout.write(JSON.stringify(Function('return (' + m[1] + ')')(), null, 2));
"""
issue = json.loads(subprocess.run(['node', '-e', js, src], check=True, capture_output=True, text=True).stdout)
for k in ('number', 'dateline', 'subject', 'intro', 'blocks'):
    if not issue.get(k):
        sys.exit('Issue is missing "%s".' % k)
out = os.path.join(HERE, 'next-issue.json')
with open(out, 'w', encoding='utf-8') as f:
    json.dump(issue, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('next-issue.json: Issue %02d, %s, %d blocks' % (issue['number'], issue['dateline'], len(issue['blocks'])))
