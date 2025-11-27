import React from "react";

export default function LanguageSelector({ language, setLanguage }) {
  return (
    <div className="lang-select">
      <label>Select Language: </label>
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option>Python</option>
        <option>C++</option>
        <option>Java</option>
      </select>
    </div>
  );
}
