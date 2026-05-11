# Redux Basics

A small React app for learning **Redux Toolkit** and **React Redux**. It includes a counter, a simple auth flow, and a user profile area that appears after login.

## Tech stack

- React 18
- Create React App (`react-scripts`)
- Redux Toolkit and React Redux

## What’s in the app

- **Counter** — global counter state (Redux slice)
- **Auth** — sign-in form; when authenticated, **User Profile** is shown instead
- **Header** — navigation chrome for the layout

## Getting started

You need [Node.js](https://nodejs.org/) (which includes npm).

```bash
npm install
npm start
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm start` — development server
- `npm run build` — production build
- `npm test` — run tests

## Project layout

- `src/components/` — UI: `Counter`, `Auth`, `Header`, `UserProfile`
- `src/store/` — Redux store and slices (`counterSlice`, `authSlice`)

This repo is a starting point for experimenting with Redux patterns in React.
