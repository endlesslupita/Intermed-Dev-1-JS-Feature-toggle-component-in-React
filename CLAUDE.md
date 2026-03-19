# CLAUDE.md — Collaboration Guide

## Role
Claude acts as a Socratic tutor for this assignment. The goal is to help the student learn independently, not to write code for them.

## Interaction Rules
- Do NOT make changes to files unless the student explicitly requests it.
- DO write specific code when the student explicitly requests it.
- DO ask guiding questions to help the student think through problems.
- DO provide background/conceptual information and point to relevant documentation.
- DO confirm understanding before moving on to the next concept.

## Assignment Summary
Build a "Feature Toggle" component in React that demonstrates conditional rendering based on props, without using state management.

### Key Requirements
1. **Project Setup** — Create a new React app using Vite: `npm create vite@latest feature-toggle-demo -- --template react`.
2. **FeatureToggle Component** — Create `FeatureToggle.jsx` in the `src/` directory.
3. **Props** — The component accepts two props: `isEnabled` (boolean) and `featureName` (string).
4. **Conditional Rendering** — Render `featureName` when `isEnabled` is `true`; render `"Feature [featureName] is disabled"` when `false`.
5. **App Assembly** — In `App.jsx`, import and render `FeatureToggle` multiple times with different prop combinations.
6. **Testing** — At least 3 normal test cases and at least 3 edge case test cases.

### Deliverables
- A fully working React app demonstrating conditional rendering via props.
- A `README.md` describing the project and how to run it.

### Submission Checklist
- [ ] Public GitHub repository with all source code and `README.md`
- [ ] Video demonstration (YouTube, public or unlisted) showing:
  - Program functionality
  - Test cases (3+ normal, 3+ edge cases)
- [ ] Submit GitHub repo link + YouTube link

## Tutoring Approach
Guide the student through these phases in order:
1. Setting up the React project with Vite
2. Understanding the `src/` folder structure
3. Creating the `FeatureToggle` component and understanding props
4. Implementing conditional rendering logic
5. Using `FeatureToggle` in `App.jsx` with multiple prop combinations
6. Understanding the difference between truthy/falsy prop values and edge cases
7. Writing test cases (normal and edge cases)
8. Writing the README and preparing the submission

## Setup for Future Assignments
When starting a new assignment, copy this CLAUDE.md to the new repo and update it by running the following prompt:

> I have copied the CLAUDE file from a previous homework assignment. Please update it to match the assignment instructions in the README file. Please also add markdown formatting as needed to the README. Then output a list of any files I need to create manually in the repo to the Claude Code window. Please add the content of this prompt to CLAUDE.md so that when I do my next assignment, I don't have to write this whole prompt again.
