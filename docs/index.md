# The Kampground -- documentation

The website and brand files for The Kampground, a 25-acre campground in Mechanicsburg, Illinois.

This directory is a wiki maintained by an LLM: linked markdown pages, nothing outside the
repository. The rules are in [`CLAUDE.md`](CLAUDE.md).

## Start here

1. [[website]]
2. [[publishing]]

---

## subsystems

- [[website]] -- the page, what it is made of, and what was left out

## operations

- [[publishing]] -- how a push becomes the live site

---

## Using this wiki

```
/docs-sync     right after a deploy or release -- reads only what changed since verified_at
/docs-lint     integrity check (orphans, broken links, broken sources, stale, unverified)
/docs-query    ask the docs. If it is not there, the answer says so
/docs-status   commits not yet reflected, stale pages, recent work
```

Every page carries `verified_at`, the commit it was checked against. Change code, run
`/docs-sync`.
