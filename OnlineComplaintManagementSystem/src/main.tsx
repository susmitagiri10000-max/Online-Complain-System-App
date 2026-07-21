// @ts-ignore: allow importing React without type declarations
import React from 'react';
// @ts-ignore: allow importing react-dom/client without type declarations
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
// @ts-ignore: allow CSS side-effect import without type declarations
import './index.css';

createRoot(document.getElementById('root')!).render(
  React.createElement(
    React.StrictMode,
    null,
    React.createElement(App, null)
  )
);
