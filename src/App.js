import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Steps from "./components/Steps";
import Form from "./components/Form";
import Preview from "./components/Preview";

import "./style.css";
function App() {

  const initialData = {
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    otherLinks: [],
    summary: "",
    photo: null,
    bgColor: "#3f547d",

    skills: [],
    education: [],
    projects: [],
    certifications: [],
    achievements: [],
    experience: [],

    citizenship: "",
    family: "",
    languages: "",

    customSections: []
  };

  const [step, setStep] = useState(1);
  const [data, setData] = useState(() => {
  const savedData = localStorage.getItem("resumeData");
  return savedData ? JSON.parse(savedData) : initialData;
});

// ✅ SAVE TO LOCALSTORAGE WHENEVER DATA CHANGES
  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(data));
  }, [data]);

  // ================= UNDO / REDO ===================
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setFuture(f => [data, ...f]); // push current to future for redo
    setHistory(h => h.slice(0, h.length - 1)); // remove last from history
    setData(previous);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setHistory(h => [...h, data]); // push current to history
    setFuture(f => f.slice(1)); // remove first from future
    setData(next);
  };

  // ✅ Safe wrapper (supports both function & object updates)
  const updateData = (value) => {
    setHistory(prev => [...prev, data]); // push current state to history
    setFuture([]); // clear redo stack on new change

    if (typeof value === "function") {
      setData(prev => value(prev));
    } else {
      setData(value);
    }
  };

  return (
    <div className="app">
      {/* Pass undo/redo to Navbar */}
      <Navbar
        data={data}
        handleUndo={handleUndo}
        handleRedo={handleRedo}
      />

      <div className="main-container">
        <div className="left">
          <Steps
            step={step}
            setStep={setStep}
            data={data}
            setData={updateData}
          />

          <Form
            step={step}
            setStep={setStep}
            data={data}
            setData={updateData}
          />
        </div>

        <div className="right">
          <h3 className="preview-heading">Live Preview</h3>
          <Preview data={data} />
        </div>
      </div>

    </div>
  );
}

export default App;