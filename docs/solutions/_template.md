---
title: <One-line symptom>
category: <build-errors | test-failures | runtime-errors | performance-issues | database-issues | security-issues | integration-issues | configuration-issues>
tags: [<tag1>, <tag2>]
module: <MODULE 1 | MODULE 2 | ... | Platform | none>
symptom: <short observable symptom>
root_cause: <what was actually wrong>
fix: <what made it go away>
related_commits: [<sha1>, <sha2>]
date: YYYY-MM-DD
---

# <Symptom title>

## Symptom

<Detailed reproduction — error message, stack trace, observable behavior>

## Environment

- <runtime / version / tenant state / prior commit>

## Root cause

<What was actually wrong — the insight. Not the symptom.>

## Fix

<What made it go away. Link the commit.>

## Detection

<How to detect this earlier next time. Preferred: test / lint rule / monitor / runbook step.>

## References

- Commits: <sha>
- Linear: WON-<n>
- Related solutions: <relative path>
