# Learning and accessibility implementation plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Apply the user-approved review recommendations.
**Architecture:** Keep the existing static pages and template runtime; change behavior at its source.
**Tech Stack:** HTML, JavaScript, Python assembly; Node browser tests.
**Spec:** ../specs/2026-12-14-learning-accessibility-design.md

## Global Constraints
No new production dependencies. Keep existing styling and languages. Work on review branches.

## Review Focus
Empty and malformed numeric input must not score. Comma decimals must remain accepted for single answers. Multiple roots must all be valid. Reduced motion must apply on load and preference changes. Existing topic filters must retain their counts.

### Task 1: Implement this repository's review fixes
- [x] Add failing browser regressions for changed behavior (human prose is reviewed manually).
- [x] Run `node --test tests/*.test.cjs`; confirm expected failures.
- [x] Apply the scoped source changes; rebuild gallery from templates.
- [x] Run the full regression command, check page errors and inspect changed layouts.
- [x] Review diff and commit tested fixes.
- [ ] Push review branch and create draft PR (blocked by GitHub HTTP 403).
