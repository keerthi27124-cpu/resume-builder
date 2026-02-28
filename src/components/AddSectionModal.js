import React, { useState } from "react";

function AddSectionModal({ data, setData, show, setShow }) {
  const [sectionName, setSectionName] = useState("");

  const handleAdd = () => {
    if (!sectionName.trim()) return;

    setData(prev => ({
      ...prev,
      customSections: [
        ...(prev.customSections || []),
        { title: sectionName.trim(), content: "" }
      ]
    }));

    setSectionName("");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <h2>Add Custom Section</h2>

        <p className="modal-description">
          Add a custom section to your resume (e.g., Publications,
          Languages, Volunteer Work, etc.)
        </p>

        <label className="modal-label">Section Name</label>

        <input
          type="text"
          className="modal-input"
          placeholder="e.g., Publications, Languages, Awards"
          value={sectionName}
          onChange={(e) => setSectionName(e.target.value)}
        />

        <div className="modal-actions">
          <button
            className="cancel-btn"
            onClick={() => setShow(false)}
          >
            Cancel
          </button>

          <button
            className="primary-btn"
            onClick={handleAdd}
          >
            Add Section
          </button>
        </div>

      </div>
    </div>
  );
}

export default AddSectionModal;