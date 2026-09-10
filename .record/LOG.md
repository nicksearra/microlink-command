# microlink-command - project record: LOG

Append only. Newest entry at the top.
Entry shape: ## YYYY-MM-DD [tag] short title, with an evidence line under it.

## 2026-09-10 [record] In-repo project record created

evidence: .record/STATE.md and .record/LOG.md created in this repository on
2026-09-10. Repository facts read by command at creation: remote https://github.com/MicroLink-Data-Centers/microlink-command.git,
branch main, HEAD 8f489d4, tree clean. CLAUDE.md created, carrying the
rule that the record of record is .record/STATE.md and .record/LOG.md in this
repository and that the Drive path is a mirror only. Staged by named path only
(.record/STATE.md, .record/LOG.md, CLAUDE.md), never a bare git add; committed
with message "record: add in-repo project record and CLAUDE.md rule"; push
target https://github.com/MicroLink-Data-Centers/microlink-command.git.

evidence: Drive mirror SKIPPED. Test-Path on
"G:\My Drive\MicroLink\04 Operations\06 Project Record" returned False and
Get-PSDrive listed only C and Temp, so the mount is down. The skip did not stop
the session and did not block this write, which is the whole point of the
change made on 2026-09-10.

evidence: session-wide, read by command. C:\Users\Dell\Code holds 93
directories, 63 of them git repositories, 57 with a remote and 6 without, 6
with a dirty tree. Before this session 3 repositories carried CLAUDE.md
(microlink-funding-crm, microlink-hq, microlink-loom, each holding an
uncommitted Drive-only record block appended at 08:23 on 2026-09-10) and 0
carried .record/. .record is excluded by a ".*" rule in .gitignore line 2 in
microlink-investor-v3 and microlink-investor-v3-5; in those two repositories
the record was staged with git add -f, which tracks the files from then on.

evidence: four Desktop handoff files were corrected in place in the same
session, replacing the older try-each-drive-letter fallback list with the new
rule: "Come code with us.. ;).md" lines 123 and 289-294, "Give me a G drive for
coding.md" lines 184-195, "My daily streatch.md" lines 29-36, and "Daily Run
Instructions.md" lines 207-211.
