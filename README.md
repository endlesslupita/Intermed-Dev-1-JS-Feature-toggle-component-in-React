# Feature Toggle Component in React

A React app built with Vite that demonstrates conditional rendering using a reusable `FeatureToggle` component. The component accepts `isEnabled` (boolean) and `featureName` (string) props and renders either the feature name or a disabled message based on the prop value.

## How to Run

```bash
cd feature-toggle-demo
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## How to Run Tests

```bash
cd feature-toggle-demo
npm test
```

---

## Video Demo Reference

**Show the app running:**
- Open the browser at `localhost:5173`
- Point out the Features section showing "Dark Mode" and "Accessibility Tools" enabled, "Two-Factor Auth" disabled

**Explain the component:**
- `FeatureToggle` takes two props: `isEnabled` and `featureName`
- If `isEnabled` is truthy, it renders the feature name
- If falsy, it renders "Feature [name] is disabled"

**Normal test cases (run `npm test`):**
- "Dark Mode" renders when `isEnabled={true}`
- "Accessibility Tools" renders when `isEnabled={true}`
- "Two-Factor Auth" shows disabled message when `isEnabled={false}`

**Edge case tests:**
- `isEnabled={0}` → disabled (0 is falsy)
- `isEnabled={null}` → disabled (null is falsy)
- `isEnabled={undefined}` → disabled (undefined is falsy)

---

## Assignment Instructions

## Overview

In this assignment, you will develop a simple "Feature Toggle" component in React that demonstrates conditional rendering based on props passed to the component, avoiding the use of state management. This will help you understand how to control the display of elements in a React component based on external conditions. Please note: while this assignment can be completed using Vite or Expo, the instructions below are specifically tailored for Vite.

## Objective

- Understand and implement conditional rendering based on props.
- Create a reusable "Feature Toggle" component that can be used to enable or disable features in an application.

## Assignment Tasks

### 1. Setup Your React Environment

If you haven't already, set up a new React project using Vite by following these steps:

1. Open your terminal and run: `npm create vite@latest feature-toggle-demo -- --template react`
2. Navigate into your project folder: `cd feature-toggle-demo`
3. Install the necessary dependencies: `npm install`
4. Start the development server: `npm run dev`

### 2. Create the FeatureToggle Component

- In the `src` directory, create a new file named `FeatureToggle.jsx` (Vite uses the `.jsx` extension for components containing JSX).
- Define a functional component `FeatureToggle` that accepts props.

### 3. Implement Conditional Rendering Based on Props

- The `FeatureToggle` component should accept two props: `isEnabled` (a boolean) and `featureName` (a string).
- The component should render the `featureName` if `isEnabled` is `true`. If `isEnabled` is `false`, the component should render: `"Feature [featureName] is disabled"`.

### 4. Use the FeatureToggle Component in App.jsx

- In `App.jsx`, import the `FeatureToggle` component.
- Render the `FeatureToggle` component multiple times with different `isEnabled` and `featureName` props to simulate different features being enabled or disabled.

## Relevant Study Material

- [W3Schools: React Props Tutorial](https://www.w3schools.com/react/react_props.asp)
- [W3Schools: React Conditional Rendering](https://www.w3schools.com/react/react_conditional_rendering.asp)
- **VIDEO:** [React Events and If Conditions](https://www.youtube.com/watch?v=aoLYYqjIQQw) — A practical walkthrough of conditional rendering and event handling in React, aligning with the "Feature Toggle" assignment requirements.

## Assignment Submission

### GitHub Repository

- Push your program to a new GitHub repository.
- Ensure that your repository is public so that it can be accessed and reviewed.
- Your repository should include all source code files and a `README.md` file that briefly describes the project and how to run it.

### Demonstration

Provide a video demonstrating your program in action. The demonstration should include:

- Show the program's functionality.
- Present test cases and demonstrate that you are passing those cases (at least 3 normal test cases and at least 3 edge cases).

### Submission

- Submit the link to your GitHub repository.
- Include a link to your video demonstration (YouTube link, public or unlisted).
