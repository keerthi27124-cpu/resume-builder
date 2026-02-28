import React, { useState } from "react";
import "../style.css"; // 👈 create this file

function AIModal({ type, onClose, onGenerate }) {
  const [brief, setBrief] = useState("");
  const [tech, setTech] = useState("");

  const handleGenerate = () => {
    const generatedText = `
${brief}

Technologies Used:
${tech}
    `;
    onGenerate(generatedText);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        {/* HEADER */}
        <div className="modal-header">
          <h3>Generate {type} Content</h3>
          <button className="close-btn" onClick={onClose}>
            ✖
          </button>
        </div>

        {/* BODY */}
        <div className="modal-body">
          <label>Brief Description *</label>
          <textarea
            rows="3"
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
          />

          <label style={{ marginTop: "10px" }}>
            Technologies Used
          </label>
          <input
            value={tech}
            onChange={(e) => setTech(e.target.value)}
          />
        </div>

        {/* FOOTER */}
        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>

          <button className="primary-btn" onClick={handleGenerate}>
            ✨ Generate Description
          </button>
        </div>

      </div>
    </div>
  );
}

export default AIModal;