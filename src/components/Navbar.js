import React from "react";
import html2pdf from "html2pdf.js";

function Navbar({ data, handleUndo, handleRedo }) {

  const handleSave = () => {
    localStorage.setItem("resumeData", JSON.stringify(data));
    alert("Resume Saved Successfully ✅");
  };

  const handleDownload = () => {
  const element = document.getElementById("resume-preview");

  if (!element) {
    alert("Resume preview not found!");
    return;
  }

  const options = {
   margin: [9, 0, 10, 0],  // 🔥 TOP MARGIN FOR EVERY PAGE
    filename: "My_Resume.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: {
      scale: 2,
      useCORS: true
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait"
    }
  };

  html2pdf().set(options).from(element).save();
};
  return (
    <div className="navbar">
      <div className="nav-left">
        <div className="logo">🚀</div>
        <h2>Career Copilot</h2>
      </div>

      <div className="nav-right">
        {/* ✅ CONNECTED UNDO / REDO */}
        <button className="icon-btn" onClick={handleUndo}>↶</button>
<button className="icon-btn" onClick={handleRedo}>↷</button>

        <button className="secondary-btn" onClick={handleSave}>
          Save
        </button>

        <button className="primary-btn" onClick={handleDownload}>
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default Navbar;