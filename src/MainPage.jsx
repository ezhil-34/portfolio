import React from "react";
import App from "./App.jsx";
import IDCardAbout from "./Skills.jsx";
import Experience from "./Experience.jsx";
import Connect from "./Connect.jsx";

export default function MainPage() {
  return (
    <div className="bg-[#0c0705] overflow-x-hidden">
      <App />
      <IDCardAbout />
      <Experience />
      <Connect />
    </div>
  );
}