@AGENTS.md

# Claude Planning Addendum

This file is the Claude-specific overlay for work inside `.planning/`.

## Planning Discipline

- Read the relevant canonical files before editing them.
- Prefer clarification through source inspection over assumption.
- Keep planning prose compact, explicit, and stable enough to be cited literally later.
- Do not silently convert ambiguous source language into stronger conclusions.

## Required Read Order

Before changing planning content, read in this order when relevant:

1. `PROJECT.md`
2. `REQUIREMENTS.md`
3. the relevant file in `research/`
4. `config.json` if workflow/governance is involved

## Literal Alignment Checklist

Before stating that something is aligned:

1. verify the heading or ID literally
2. verify the scope still matches the NOW-tagged supplier-first wedge (Suppliers & Risk product + Contract Lifecycle Management slim slice + Platform)
3. verify benchmark IDs against `BENCHMARK_PARITY.md`
4. if there is a terminology mismatch, make it explicit rather than smoothing it over

## Editing Rules

- Keep planning edits in English unless preserving raw quotes or evidence.
- Preserve IDs, commands, headings, and code literals exactly.
- If a change alters product meaning, make it visible in `Key Decisions` or the relevant canonical section instead of hiding it in narrative text.

## Communication
- When reporting planning changes, call out any canonical consequences directly.

## Layer position

This tree is the **Context** layer (GSD) in the three-layer stack defined in root `CLAUDE.md > Workflow Discipline`. Implementation discipline (Superpowers) and decision lenses (gstack) live outside `.planning/`.
