import React, { useState } from "react";

const defaultSteps = [
  "Contact",
  "Summary",
  "Skills",
  "Education",
  "Personal Info",
  "Certifications",
  "Experience",
  "Achievements",
];

function Steps({ step, setStep, data, setData }) {
  const customSections = data?.customSections || [];

  const [showModal, setShowModal] = useState(false);
  const [newStepName, setNewStepName] = useState("");

  const handleAddStep = () => {
    if (!newStepName.trim()) return;

    const newSection = {
      name: newStepName.trim(),
      items: [""] // 👈 important for Add Item
    };

    setData((prev) => ({
      ...prev,
      customSections: [...(prev.customSections || []), newSection],
    }));

    setStep(defaultSteps.length + customSections.length + 1);

    setNewStepName("");
    setShowModal(false);
  };

  const handleRemoveStep = (index) => {
    setData((prev) => {
      const updated = [...prev.customSections];
      updated.splice(index, 1);
      return { ...prev, customSections: updated };
    });

    setStep(1);
  };

  return (
    <>
      {/* HORIZONTAL STEPS BAR */}
      <div className="steps-container">
        <div className="steps-row">

          {/* Default Steps */}
          {defaultSteps.map((name, index) => (
            <div
              key={index}
              className={`step-item ${step === index + 1 ? "active" : ""}`}
              onClick={() => setStep(index + 1)}
            >
              <div className="step-circle">{index + 1}</div>
              <div className="step-label">{name}</div>
            </div>
          ))}

          {/* Custom Steps */}
          {customSections.map((section, index) => {
            const stepNumber = defaultSteps.length + index + 1;

            return (
              <div
                key={index}
                className={`step-item ${step === stepNumber ? "active" : ""}`}
                onClick={() => setStep(stepNumber)}
              >
                <div className="step-circle">{stepNumber}</div>
                <div className="step-label">
                  {section.name}
                  <span
                    className="remove-step-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveStep(index);
                    }}
                  >
                    ×
                  </span>
                </div>
              </div>
            );
          })}

          {/* Add Section Button INSIDE ROW */}
          <div
            className="step-item add-section"
            onClick={() => setShowModal(true)}
          >
            <div className="step-circle">+</div>
            <div className="step-label">Add Section</div>
          </div>

        </div>
      </div>

      {/* MODAL */}
      {showModal && (
  <div className="modal-overlay">
    <div className="modal-content">

      <h2>Add Custom Section</h2>

      <p className="modal-description">
        Add a custom section to your resume (e.g., Publications,
        Languages, Volunteer Work, etc.)
      </p>

      <label className="modal-label">
        Section Name
      </label>

      <input
        type="text"
        className="modal-input"
        placeholder="e.g., Publications, Languages, Awards"
        value={newStepName}
        onChange={(e) => setNewStepName(e.target.value)}
      />

      <div className="modal-actions">
        <button
          className="cancel-btn"
          onClick={() => setShowModal(false)}
        >
          Cancel
        </button>

        <button
          className="primary-btn"
          onClick={handleAddStep}
        >
          Add Section
        </button>
      </div>

    </div>
  </div>
)}
    </>
  );
}

export default Steps;