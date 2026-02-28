import React from "react";

const defaultSections = [
  { name: "Contact", fields: ["Full Name", "Email", "Phone"] },
  { name: "Summary", fields: ["Summary Text"] },
  { name: "Skills", fields: ["Skills (comma separated)"] },
  { name: "Education", fields: ["College", "Degree", "Year", "Percentage"] },
];

function AddSectionForm({ step, data }) {

  const customSections = data?.customSections || [];

  const allSections = [
    ...defaultSections,
    ...customSections.map(sec => ({
      name: sec.name,
      fields: ["Description"]
    }))
  ];

  const activeSection = allSections[step - 1];

  if (!activeSection) return null;

  return (
    <div style={{ flex: 1, background: "#fff", padding: "20px", borderRadius: "12px" }}>
      <h3>{activeSection.name}</h3>

      {activeSection.fields.map((field, idx) => (
        <div key={idx} style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "6px" }}>
            {field}
          </label>
          <textarea
            placeholder={`Enter ${field}`}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              minHeight: "80px",
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default AddSectionForm;