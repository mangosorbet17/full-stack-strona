---
name: design-loop
description: Run a screenshot-based design review loop when asked to compare an interface against a baseline or reference and improve it with section-by-section approval.
---

# Design Loop

Invoke explicitly in Codex with `$design-loop` or select it with `/skills`. A request to review or prepare the workflow authorizes preparation. Start building only once the user authorizes implementation.

## Phase 1: Interview

Establish the goal and scope, project files and any visual reference from the conversation and the project. Ask only for a missing decision that affects composition or acceptance. For an existing interface, its current screenshots can serve as the baseline. When the user supplies an external reference, identify the specific page and interaction to compare.

## Phase 2: Preflight

- Read `design-system.md` and other project guidance. If `design-system.md` is missing, prepare a draft from approved decisions, existing styles and project materials. Mark proposals that need the user's approval and present the draft before building.
- Render the current interface, when available. Choose representative viewport widths and heights, including breakpoints and short screens relevant to the task. Use the same dimensions, scroll position and scale for comparisons.
- Confirm that the necessary tools and any selected reference are available. Report missing evidence and the review it affects. Run a visual review only when reviewers can see the render.

## Phase 3: Acceptance criteria

Write observable acceptance criteria in `bar.md`. Cover the composition, hierarchy and behavior that the goal depends on. Identify the baseline and link its screenshots. The approved `design-system.md` takes precedence over inspiration and critic feedback. Apply an exception only after the user approves it. Show the criteria and baseline to the user before making changes.

## Phase 4: Loop

Work on one section at a time. Review the rendered result against three lenses: the brief, the approved design system and the visual criteria in `bar.md`. When delegation is available and authorized, use three fresh-context critics and give each reviewer only the material needed for their lens. Otherwise perform three review passes and describe them as your own assessment.

- Use pass/fail verdicts tied to visible evidence. Record the main gap and revise the section when a criterion fails.
- Update `progress.md` after each round with section status, screenshots, verdicts, the unresolved gap, round count and decisions.
- Pause after three failed rounds for the current section. Present the strongest candidate, its evidence and the remaining trade-off. Continue only after the user decides.
- After the visual loop passes, run the technical validation and show the result. Obtain the user's explicit approval before starting work on the next section.

## Phase 5: Technical validation

Use the project's build and verification commands. For websites, verify keyboard navigation and visible focus, check for horizontal overflow and browser errors, and confirm assets load under the intended hosting path. Report checks you ran, evidence and any remaining failures in `progress.md`. If a technical fix changes the visible result, refresh the affected screenshots and repeat the relevant visual checks.
