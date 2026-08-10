import React from 'react';
import ReactDOM from 'react-dom/client';
import MainPage from './MainPage.jsx';
import './index.css'; // Make sure your Tailwind styles are imported here

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MainPage />
  </React.StrictMode>,
);