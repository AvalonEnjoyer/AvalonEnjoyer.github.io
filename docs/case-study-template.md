# Authoring template — do not publish unchanged

Create `src/content/projects/<slug>.md` and add the matching project in `src/data/projects.json`. Replace every instruction below with supported content. If evidence is absent, describe scope honestly or omit the claim.

## Project overview

Describe what exists, its status, and any learning/tutorial provenance.

## Problem statement

State the actual problem.

## Objectives

List the intended outcomes, without implying they have all been achieved.

## System architecture

Use a text diagram in a fenced code block, or an accessible local SVG/PNG diagram:

```text
Input → processing → output
```

For a local diagram saved in public/projects, use `![Meaningful alternative text](/projects/diagram.svg)`. The renderer adds the configured base path. Use public-safe images only. Raw HTML is intentionally disabled.

## Technical implementation

Explain verified source modules. Link to source. Use fenced code snippets where useful.

## Engineering decisions and trade-offs

Distinguish documented decisions from your interpretation of the source.

## Results and performance

Only report reproducible results with dataset, split, hardware and evaluation method where relevant.

| Measurement | Value | Evidence |
| ----------- | ----- | -------- |

## Challenges and lessons learned

Use documented experience or explicitly labelled source observations.

## Potential improvements

Keep future work separate from completed features.

## Repository and demonstration links

Use verified URLs. Omit missing links.
