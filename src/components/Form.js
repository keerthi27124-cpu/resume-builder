import React, { useState } from "react";
import AIModal from "./AIModal";


function FormSteps({ step, setStep, data, setData }) {
 ;


  const [aiOpen, setAiOpen] = useState(false);
  const [aiField, setAiField] = useState(null);

  const next = () => setStep(step + 1);
  const back = () => setStep(step - 1);

 // Total steps = 8 default steps + custom sections
const totalSteps = 8 + (data.customSections?.length || 0);

// Check if current step is last
const isLastStep = step === totalSteps;

  return (
    <div className="form-card">

      {/* ================= STEP 1 ================= */}
{step === 1 && (
  <>
    <h3>Contact Information</h3>

    <div className="card">

      <div className="form-grid">
        <div>
          <label>Full Name <span className="req">*</span></label>
          <input
            value={data.name}
            onChange={(e) =>
              setData({ ...data, name: e.target.value })
            }
          />
        </div>

        <div>
          <label>Email <span className="req">*</span></label>
          <input
            value={data.email}
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />
        </div>

        <div>
          <label>Phone <span className="req">*</span></label>
          <input
            value={data.phone}
            onChange={(e) =>
              setData({ ...data, phone: e.target.value })
            }
          />
        </div>

        <div>
          <label>Location <span className="req">*</span></label>
          <input
            value={data.location}
            onChange={(e) =>
              setData({ ...data, location: e.target.value })
            }
          />
        </div>
      </div>

      <label>LinkedIn URL</label>
      <input
        value={data.linkedin}
        onChange={(e) =>
          setData({ ...data, linkedin: e.target.value })
        }
      />

      <label>GitHub URL</label>
      <input
        value={data.github}
        onChange={(e) =>
          setData({ ...data, github: e.target.value })
        }
      />

      {/* Other Links */}
      <div className="other-links-box">
        <label>Other Links</label>

        {(data.otherLinks || []).map((link, index) => (
          <div key={index} className="link-row">
            <input
              value={link}
              placeholder="Enter link"
              onChange={(e) => {
                const arr = [...data.otherLinks];
                arr[index] = e.target.value;
                setData({ ...data, otherLinks: arr });
              }}
            />

            <button
              type="button"
              className="remove-btn"
              onClick={() => {
                const arr = [...data.otherLinks];
                arr.splice(index, 1);
                setData({ ...data, otherLinks: arr });
              }}
            >
              ✕
            </button>
          </div>
        ))}

        <button
          type="button"
          className="add-section-btn"
          onClick={() =>
            setData({
              ...data,
              otherLinks: [...(data.otherLinks || []), ""],
            })
          }
        >
          + Add Link
        </button>
      </div>

    </div>

    <div className="btn-row">
      <div></div>
      <button onClick={next} className="next-btn">
        Next
      </button>
    </div>
  </>
)}
      {/* ================= STEP 2 ================= */}
{step === 2 && (
  <>
    <h3>Professional Summary</h3>

    <div className="card">

      <div className="form-grid">
        <div>
          <label>Upload Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                setData({
                  ...data,
                  photo: URL.createObjectURL(file)
                });
              }
            }}
          />
        </div>

        <div>
          <label>Customize Background Color</label>
          <input
            type="color"
            value={data.bgColor || "#3f547d"}
            onChange={(e) =>
              setData({
                ...data,
                bgColor: e.target.value
              })
            }
          />
        </div>
      </div>

     <div className="education-header">
  <label>
    Professional Summary <span className="req">*</span>
  </label>

  <button
    type="button"
    className="ai-btn"
    onClick={() => {
  setAiField({ type: "summary" });
  setAiOpen(true);
}}
  >
    ✨ Generate with AI
  </button>
</div>

      <textarea
        rows={6}
        placeholder="Write your professional summary..."
        value={data.summary || ""}
        onChange={(e) =>
          setData({
            ...data,
            summary: e.target.value
          })
        }
      />

    </div>

    <div className="btn-row">
      <button onClick={back}>Previous</button>
      <button onClick={next} className="next-btn">
        Next
      </button>
    </div>
  </>
)}
     {/* ================= STEP 3 — SKILLS ================= */}
{step === 3 && (
  <>
    <h3>Skills</h3>

    {(() => {
      const skillSuggestions = {
        "Frontend Development": [
          "HTML", "CSS", "JavaScript", "React.js",
          "Next.js", "Bootstrap", "Tailwind CSS"
        ],
        "Backend Development": [
          "Node.js", "Express.js", "Django",
          "Flask", "Spring Boot", "REST APIs"
        ],
        "Database": [
          "MySQL", "PostgreSQL", "MongoDB",
          "Redis", "SQLite", "Firebase Firestore"
        ],
        "DevOps": [
          "Docker", "Kubernetes",
          "CI/CD", "AWS", "Azure", "Linux"
        ],
        "Programming Language": [
          "JavaScript", "Python", "Java",
          "C", "C++", "C#", "TypeScript"
        ]
      };

      return (data.skills || []).map((skill, index) => (
        <div key={index} className="card">

          {/* HEADER */}
          <div className="education-header">
            <label>
              Skill Category <span className="req">*</span>
            </label>

            <button
              type="button"
              className="remove-btn"
              onClick={() => {
                const updated = data.skills.filter((_, i) => i !== index);
                setData({ ...data, skills: updated });
              }}
            >
              🗑
            </button>
          </div>

          {/* CATEGORY SELECT */}
          <select
            value={skill.selectedCategory || "Frontend Development"}
            onChange={(e) => {
              const updated = [...data.skills];
              updated[index].selectedCategory = e.target.value;
              updated[index].category = "";
              updated[index].skills = "";
              setData({ ...data, skills: updated });
            }}
          >
            <option>Frontend Development</option>
            <option>Backend Development</option>
            <option>Database</option>
            <option>DevOps</option>
            <option>Programming Language</option>
            <option>Other</option>
          </select>

          {/* CUSTOM CATEGORY INPUT (ONLY FOR OTHER) */}
          {skill.selectedCategory === "Other" && (
            <input
              placeholder="Type your custom category"
              value={skill.category || ""}
              onChange={(e) => {
                const updated = [...data.skills];
                updated[index].category = e.target.value;
                setData({ ...data, skills: updated });
              }}
            />
          )}

          {/* SKILLS LABEL */}
          <label style={{ marginTop: "15px" }}>
            Skills <span className="req">*</span>
          </label>

          {/* SKILLS TEXTAREA */}
          <textarea
            placeholder="Enter skills separated by comma"
            value={skill.skills || ""}
            onChange={(e) => {
              const updated = [...data.skills];
              updated[index].skills = e.target.value;
              setData({ ...data, skills: updated });
            }}
          />

          {/* HELPER TEXT */}
          <p style={{ fontSize: "13px", color: "#777" }}>
            Separate skills with a comma.
          </p>

          {/* SUGGESTIONS HEADING */}
          {skill.selectedCategory !== "Other" && (
            <>
              <label style={{ marginTop: "10px" }}>
                Suggestions
              </label>

              {/* SUGGESTION BUTTONS */}
              <div style={{ marginTop: "8px" }}>
                {(skillSuggestions[skill.selectedCategory] || []).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="suggestion-btn"
                    style={{
                      margin: "5px 6px 5px 0",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: "1px solid #ddd",
                      background: "#f7f7f7",
                      cursor: "pointer"
                    }}
                    onClick={() => {
                      const updated = [...data.skills];
                      const current = updated[index].skills || "";

                      if (!current.includes(item)) {
                        updated[index].skills = current
                          ? current + ", " + item
                          : item;
                      }

                      setData({ ...data, skills: updated });
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </>
          )}

        </div>
      ));
    })()}

    {/* ADD BUTTON */}
    <button
      type="button"
      className="add-btn"
      onClick={() =>
        setData({
          ...data,
          skills: [
            ...(data.skills || []),
            { selectedCategory: "Frontend Development", category: "", skills: "" },
          ],
        })
      }
    >
      + Add Skill Category
    </button>

    {/* NAVIGATION */}
    <div className="btn-row">
      <button onClick={back}>Previous</button>
      <button onClick={next} className="next-btn">
        Next
      </button>
    </div>
  </>
)}
      {step === 4 && (
  <>
    <h3>Education</h3>

    {data.education.map((edu, index) => (
      <div key={index} className="card education-card">

  {/* HEADER ROW */}
  <div className="education-header">
    <label>
      Education Category <span className="req">*</span>
    </label>

    <button
      type="button"
      className="remove-btn"
      onClick={() => {
        const updated = data.education.filter((_, i) => i !== index);
        setData({ ...data, education: updated });
      }}
    >
      🗑
    </button>
  </div>

        
        <select
          value={edu.category || "Higher Education (University)"}
          onChange={(e) => {
            const arr = [...data.education];
            arr[index].category = e.target.value;
            setData({ ...data, education: arr });
          }}
        >
          <option>Higher Education (University)</option>
          <option>Intermediate / Diploma</option>
          <option>Schooling</option>
          <option>Other</option>
        </select>

        {/* COLLEGE NAME */}
        <label>
          University / College Name <span className="req">*</span>
        </label>
        <input
          placeholder="e.g., Indian Institute of Technology Bombay"
          value={edu.college || ""}
          onChange={(e) => {
            const arr = [...data.education];
            arr[index].college = e.target.value;
            setData({ ...data, education: arr });
          }}
        />

        {/* DEGREE */}
        <label>
          Degree & Major <span className="req">*</span>
        </label>
        <input
          placeholder="e.g., B.Tech in Computer Science"
          value={edu.degree || ""}
          onChange={(e) => {
            const arr = [...data.education];
            arr[index].degree = e.target.value;
            setData({ ...data, education: arr });
          }}
        />

        {/* START + END DATE */}
        <div className="form-grid">
          <div>
            <label>
              Start Date <span className="req">*</span>
            </label>
            <div className="date-row">
              <select
                value={edu.startMonth || ""}
                onChange={(e) => {
                  const arr = [...data.education];
                  arr[index].startMonth = e.target.value;
                  setData({ ...data, education: arr });
                }}
              >
                <option value="">Month</option>
                {[
                  "Jan","Feb","Mar","Apr","May","Jun",
                  "Jul","Aug","Sep","Oct","Nov","Dec"
                ].map(m => (
                  <option key={m}>{m}</option>
                ))}
              </select>

              <input
                placeholder="Year"
                value={edu.startYear || ""}
                onChange={(e) => {
                  const arr = [...data.education];
                  arr[index].startYear = e.target.value;
                  setData({ ...data, education: arr });
                }}
              />
            </div>
          </div>

          <div>
            <label>
              End Date (or Expected) <span className="req">*</span>
            </label>
            <div className="date-row">
              <select
                value={edu.endMonth || ""}
                onChange={(e) => {
                  const arr = [...data.education];
                  arr[index].endMonth = e.target.value;
                  setData({ ...data, education: arr });
                }}
              >
                <option value="">Month</option>
                {[
                  "Jan","Feb","Mar","Apr","May","Jun",
                  "Jul","Aug","Sep","Oct","Nov","Dec"
                ].map(m => (
                  <option key={m}>{m}</option>
                ))}
              </select>

              <input
                placeholder="Year"
                value={edu.endYear || ""}
                onChange={(e) => {
                  const arr = [...data.education];
                  arr[index].endYear = e.target.value;
                  setData({ ...data, education: arr });
                }}
              />
            </div>
          </div>
        </div>

        {/* CGPA + CITY */}
        <div className="form-grid">
          <div>
            <label>CGPA / Percentage</label>
            <input
              placeholder="e.g., 8.5 CGPA"
              value={edu.cgpa || ""}
              onChange={(e) => {
                const arr = [...data.education];
                arr[index].cgpa = e.target.value;
                setData({ ...data, education: arr });
              }}
            />
          </div>

          <div>
            <label>
              City / State <span className="req">*</span>
            </label>
            <input
              placeholder="e.g., Mumbai, Maharashtra"
              value={edu.city || ""}
              onChange={(e) => {
                const arr = [...data.education];
                arr[index].city = e.target.value;
                setData({ ...data, education: arr });
              }}
            />
          </div>
        </div>
      </div>
    ))}

    {/* ADD EDUCATION */}
    <button
      type="button"
      className="add-btn"
      onClick={() =>
        setData({
          ...data,
          education: [
            ...data.education,
            {
              category: "Higher Education (University)",
              college: "",
              degree: "",
              startMonth: "",
              startYear: "",
              endMonth: "",
              endYear: "",
              cgpa: "",
              city: "",
            },
          ],
        })
      }
    >
      + Add Qualification
    </button>

    {/* ================= PROJECTS SECTION ================= */}
<h3 style={{ marginTop: "30px" }}>Projects</h3>

{(data.projects || []).map((project, index) => (
  <div key={index} className="card education-card">

    
   {/* HEADER ROW */}
<div className="education-header">
  <h4 style={{ margin: 0 }}>Project Details</h4>

  <button
    type="button"
    className="remove-btn"
    onClick={() => {
      const updated = data.projects.filter((_, i) => i !== index);
      setData({ ...data, projects: updated });
    }}
  >
    🗑
  </button>
</div>

{/* ROW 1 — TITLE + LINK */}
<div className="form-grid">

  <div>
    <label>
      Project Title <span className="req">*</span>
    </label>
    <input
      placeholder="Enter project title"
      value={project.title || ""}
      onChange={(e) => {
        const arr = [...data.projects];
        arr[index].title = e.target.value;
        setData({ ...data, projects: arr });
      }}
    />
  </div>

  <div>
    <label>Project Link (Optional)</label>
    <input
      placeholder="e.g., github.com/user/repo"
      value={project.link || ""}
      onChange={(e) => {
        const arr = [...data.projects];
        arr[index].link = e.target.value;
        setData({ ...data, projects: arr });
      }}
    />
  </div>

</div>


    {/* ROW 2 */}
    <div className="form-grid">
      <div>
        <label>
          Project Type <span className="req">*</span>
        </label>
        <select
          value={project.type || "Major Project"}
          onChange={(e) => {
            const arr = [...data.projects];
            arr[index].type = e.target.value;
            setData({ ...data, projects: arr });
          }}
        >
          <option>Major Project</option>
          <option>Minor Project</option>
          <option>Academic Project</option>
          <option>Personal Project</option>
          <option>Internship Project</option>
        </select>
      </div>

      <div>
        <label>
          Organization / Affiliation <span className="req">*</span>
        </label>
        <input
          placeholder="Enter organization name"
          value={project.organization || ""}
          onChange={(e) => {
            const arr = [...data.projects];
            arr[index].organization = e.target.value;
            setData({ ...data, projects: arr });
          }}
        />
      </div>
    </div>

    {/* ROW 3 — DATES */}
    <div className="form-grid">
      <div>
        <label>
          Start Date <span className="req">*</span>
        </label>

        <div className="date-row">
          <select
            value={project.startMonth || ""}
            onChange={(e) => {
              const arr = [...data.projects];
              arr[index].startMonth = e.target.value;
              setData({ ...data, projects: arr });
            }}
          >
            <option value="">Month</option>
            {[
              "Jan","Feb","Mar","Apr","May","Jun",
              "Jul","Aug","Sep","Oct","Nov","Dec"
            ].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>

          <input
            placeholder="Year"
            value={project.startYear || ""}
            onChange={(e) => {
              const arr = [...data.projects];
              arr[index].startYear = e.target.value;
              setData({ ...data, projects: arr });
            }}
          />
        </div>
      </div>

      <div>
        <label>
          End Date <span className="req">*</span>
        </label>

        <div className="date-row">
          <select
            value={project.endMonth || ""}
            onChange={(e) => {
              const arr = [...data.projects];
              arr[index].endMonth = e.target.value;
              setData({ ...data, projects: arr });
            }}
          >
            <option value="">Month</option>
            {[
              "Jan","Feb","Mar","Apr","May","Jun",
              "Jul","Aug","Sep","Oct","Nov","Dec"
            ].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>

          <input
            placeholder="Year"
            value={project.endYear || ""}
            onChange={(e) => {
              const arr = [...data.projects];
              arr[index].endYear = e.target.value;
              setData({ ...data, projects: arr });
            }}
          />
        </div>
      </div>
    </div>

    {/* DESCRIPTION */}
    <div style={{ marginTop: "15px" }}>
      <div className="education-header">
  <label>
    Bullet Points / Description <span className="req">*</span>
  </label>

  <button

    type="button"
    className="ai-btn"
    onClick={() => {
  setAiField({ type: "project", index: index });
  setAiOpen(true);
}}
  >
    ✨ Generate with AI
  </button>
</div>

      <textarea
        rows={5}
        placeholder="• Describe your project in bullet points..."
        value={project.description || ""}
        onChange={(e) => {
          const arr = [...data.projects];
          arr[index].description = e.target.value;
          setData({ ...data, projects: arr });
        }}
      />
    </div>

  </div>
))}

{/* ADD PROJECT BUTTON */}
<button
  type="button"
  className="add-btn"
  onClick={() =>
    setData({
      ...data,
      projects: [
        ...(data.projects || []),
        {
          title: "",
          link: "",
          type: "Major Project",
          organization: "",
          startMonth: "",
          startYear: "",
          endMonth: "",
          endYear: "",
          description: "",
        },
      ],
    })
  }
>
  + Add Project
</button>

          <div className="btn-row">
            <button onClick={back}>Previous</button>
            <button onClick={next} className="next-btn">
        Next
      </button>
          </div>
        </>
      )}


       {/* ================= STEP 5 — PERSONAL INFORMATION ================= */}
{step === 5 && (
  <>
    <h3>Personal Information</h3>

    <div className="card personal-info-card">
  <div className="form-grid">

    <div>
      <label>Father's Name</label>
      <input
        type="text"
        value={data.fathersName || ""}
        onChange={(e) =>
          setData({ ...data, fathersName: e.target.value })
        }
      />
    </div>

    <div>
      <label>Date of Birth</label>
      <input
        type="date"
        value={data.dateOfBirth || ""}
        onChange={(e) =>
          setData({ ...data, dateOfBirth: e.target.value })
        }
      />
    </div>

    <div>
      <label>Gender</label>
      <input
        type="text"
        value={data.gender || ""}
        onChange={(e) =>
          setData({ ...data, gender: e.target.value })
        }
      />
    </div>

    <div>
      <label>Nationality</label>
      <input
        type="text"
        value={data.nationality || ""}
        onChange={(e) =>
          setData({ ...data, nationality: e.target.value })
        }
      />
    </div>

    <div>
      <label>Religion</label>
      <input
        type="text"
        value={data.religion || ""}
        onChange={(e) =>
          setData({ ...data, religion: e.target.value })
        }
      />
    </div>

    <div>
      <label>Languages Known</label>
      <input
        type="text"
        value={data.languageKnown || ""}
        onChange={(e) =>
          setData({ ...data, languageKnown: e.target.value })
        }
      />
    </div>

  </div>
</div>

    {/* ========== ADDITIONAL DETAILS SECTION ========== */}

    <h4 style={{ marginTop: "20px" }}>Additional Details</h4>

    {(data.extraDetails || []).map((detail, index) => (
  <div key={index} className="card extra-detail-card" style={{ marginBottom: "15px", padding: "10px" }}>
    
    {/* REMOVE BUTTON AT TOP */}
    <div style={{ display: "flex", justifyContent: "flex-end" }}>
      <button
        type="button"
        className="remove-btn"
        onClick={() => {
          const updated = data.extraDetails.filter((_, i) => i !== index);
          setData({ ...data, extraDetails: updated });
        }}
      >
        🗑
      </button>
    </div>

    {/* INPUTS */}
    <div className="form-grid" style={{ gap: "10px", marginTop: "5px" }}>
      <input
        placeholder="Field Name (e.g., Blood Group)"
        value={detail.label || ""}
        onChange={(e) => {
          const updated = [...data.extraDetails];
          updated[index].label = e.target.value;
          setData({ ...data, extraDetails: updated });
        }}
      />

      <input
        placeholder="Value"
        value={detail.value || ""}
        onChange={(e) => {
          const updated = [...data.extraDetails];
          updated[index].value = e.target.value;
          setData({ ...data, extraDetails: updated });
        }}
      />
    </div>

  </div>
))}
        

    <button
      type="button"
      className="add-btn"
      onClick={() =>
        setData({
          ...data,
          extraDetails: [
            ...(data.extraDetails || []),
            { label: "", value: "" },
          ],
        })
      }
    >
      + Add Additional Detail
    </button>

    <div className="btn-row">
      <button onClick={back}>Previous</button>
     <button onClick={next} className="next-btn">
        Next
      </button>
    </div>
  </>
)}
      {/* STEP 6 — CERTIFICATIONS */}
{step === 6 && (
  <>
    <h3>Certifications</h3>

    {(data.certifications || []).map((c, i) => (
      <div key={i} className="card">

        {/* HEADER */}
       <div className="education-header">
  <h4 style={{ margin: 0 }}>Certification Details</h4>

  <button
    type="button"
    className="remove-btn"
    onClick={() => {
      const updated = data.certifications.filter((_, index) => index !== i);
      setData({ ...data, certifications: updated });
    }}
  >
    🗑
  </button>
</div>

        {/* ROW 1 */}
        <div className="form-grid">
          <div>
            <label>
              Certification Name <span className="req">*</span>
            </label>
            <input
              placeholder="e.g., Artificial Intelligence Fundamentals"
              value={c.name || ""}
              onChange={(e) => {
                const arr = [...data.certifications];
                arr[i].name = e.target.value;
                setData({ ...data, certifications: arr });
              }}
            />
          </div>

          <div>
            <label>
              Issuing Body <span className="req">*</span>
            </label>
            <input
              placeholder="e.g., IBM SkillsBuild"
              value={c.organization || ""}
              onChange={(e) => {
                const arr = [...data.certifications];
                arr[i].organization = e.target.value;
                setData({ ...data, certifications: arr });
              }}
            />
          </div>
        </div>

        {/* ROW 2 — DATE + LINK */}
<div className="form-grid">
  <div>
    <label>
      Date Issued <span className="req">*</span>
    </label>

    <div style={{ display: "flex", gap: "10px" }}>
      
      {/* MONTH */}
      <select
        style={{ flex: 1 }}
        value={c.month || ""}
        onChange={(e) => {
          const arr = [...data.certifications];
          arr[i].month = e.target.value;
          setData({ ...data, certifications: arr });
        }}
      >
        <option value="">Month</option>
        {[
          "Jan","Feb","Mar","Apr","May","Jun",
          "Jul","Aug","Sep","Oct","Nov","Dec"
        ].map((m) => (
          <option key={m}>{m}</option>
        ))}
      </select>

      {/* YEAR */}
      <select
        style={{ flex: 1 }}
        value={c.year || ""}
        onChange={(e) => {
          const arr = [...data.certifications];
          arr[i].year = e.target.value;
          setData({ ...data, certifications: arr });
        }}
      >
        <option value="">Year</option>
        {Array.from({ length: 30 }, (_, index) => {
          const year = new Date().getFullYear() - index;
          return <option key={year}>{year}</option>;
        })}
      </select>

    </div>
  </div>

  {/* LINK */}
  <div>
    <label>Certification Link (Optional)</label>
    <input
      placeholder="e.g., your-credential-link.com"
      value={c.link || ""}
      onChange={(e) => {
        const arr = [...data.certifications];
        arr[i].link = e.target.value;
        setData({ ...data, certifications: arr });
      }}
    />
  </div>
</div>

        {/* DESCRIPTION */}
        <div style={{ marginTop: "15px" }}>
          <div className="education-header">
  <label>
    Description <span className="req">*</span>
  </label>

  <button
    type="button"
    className="ai-btn"
    onClick={() => {
      setAiField({ type: "certification", index: i });
      setAiOpen(true);
    }}
  >
    ✨ Generate with AI
  </button>
</div>

          <textarea
            rows={4}
            placeholder="Describe the certification..."
            value={c.description || ""}
            onChange={(e) => {
              const arr = [...data.certifications];
              arr[i].description = e.target.value;
              setData({ ...data, certifications: arr });
            }}
          />
        </div>

        {/* SKILLS COVERED */}
        <div style={{ marginTop: "15px" }}>
          <label>
            Technologies / Skills Covered <span className="req">*</span>
          </label>

          <textarea
            rows={3}
            placeholder="Separate skills with comma"
            value={c.skills || ""}
            onChange={(e) => {
              const arr = [...data.certifications];
              arr[i].skills = e.target.value;
              setData({ ...data, certifications: arr });
            }}
          />
        </div>

      </div>
    ))}

    {/* ADD CERTIFICATION BUTTON */}
    <button
      type="button"
      className="add-section-btn"
      onClick={() =>
        setData({
          ...data,
          certifications: [
            ...(data.certifications || []),
            {
              name: "",
              organization: "",
              month: "",
              year: "",
              link: "",
              description: "",
              skills: ""
            },
          ],
        })
      }
    >
      + Add Certification
    </button>

    <div className="btn-row">
      <button onClick={back}>Previous</button>
      <button onClick={next} className="next-btn">Next</button>
    </div>
  </>
)}

      {/* STEP 7 — EXPERIENCE */}
{step === 7 && (
  <>
    <h3>Work Experience</h3>

    {(data.experience || []).map((exp, i) => (
      <div key={i} className="card">

        {/* HEADER */}
        <div className="education-header">
  <h4 style={{ margin: 0 }}>Work Experience Details</h4>
          <button
            type="button"
            className="remove-btn"
            onClick={() => {
              const updated = data.experience.filter((_, index) => index !== i);
              setData({ ...data, experience: updated });
            }}
          >
            🗑
          </button>
        </div>

        {/* ROW 1 — ROLE + COMPANY */}
        <div className="form-grid">
          <div>
            <label>
              Job Title/Role <span className="req">*</span>
            </label>
            <input
              placeholder="e.g., Software Engineering Intern"
              value={exp.role || ""}
              onChange={(e) => {
                const arr = [...data.experience];
                arr[i].role = e.target.value;
                setData({ ...data, experience: arr });
              }}
            />
          </div>

          <div>
            <label>
              Company <span className="req">*</span>
            </label>
            <input
              placeholder="e.g., Tech Corp"
              value={exp.company || ""}
              onChange={(e) => {
                const arr = [...data.experience];
                arr[i].company = e.target.value;
                setData({ ...data, experience: arr });
              }}
            />
          </div>
        </div>

        {/* ROW 2 — START + END DATE */}
        <div className="form-grid">

          {/* START DATE */}
          <div>
            <label>
              Start Date <span className="req">*</span>
            </label>

            <div className="date-row">
              <select
                value={exp.startMonth || ""}
                onChange={(e) => {
                  const arr = [...data.experience];
                  arr[i].startMonth = e.target.value;
                  setData({ ...data, experience: arr });
                }}
              >
                <option value="">Month</option>
                {[
                  "Jan","Feb","Mar","Apr","May","Jun",
                  "Jul","Aug","Sep","Oct","Nov","Dec"
                ].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>

              <select
                value={exp.startYear || ""}
                onChange={(e) => {
                  const arr = [...data.experience];
                  arr[i].startYear = e.target.value;
                  setData({ ...data, experience: arr });
                }}
              >
                <option value="">Year</option>
                {Array.from({ length: 30 }, (_, index) => {
                  const year = new Date().getFullYear() - index;
                  return <option key={year}>{year}</option>;
                })}
              </select>
            </div>
          </div>

          {/* END DATE */}
          <div>
            <label>
              End Date <span className="req">*</span>
            </label>

            <div className="date-row">
              <select
                value={exp.endMonth || ""}
                onChange={(e) => {
                  const arr = [...data.experience];
                  arr[i].endMonth = e.target.value;
                  setData({ ...data, experience: arr });
                }}
              >
                <option value="">Month</option>
                {[
                  "Jan","Feb","Mar","Apr","May","Jun",
                  "Jul","Aug","Sep","Oct","Nov","Dec"
                ].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>

              <select
                value={exp.endYear || ""}
                onChange={(e) => {
                  const arr = [...data.experience];
                  arr[i].endYear = e.target.value;
                  setData({ ...data, experience: arr });
                }}
              >
                <option value="">Year</option>
                {Array.from({ length: 30 }, (_, index) => {
                  const year = new Date().getFullYear() - index;
                  return <option key={year}>{year}</option>;
                })}
              </select>
            </div>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div style={{ marginTop: "15px" }}>
          <div className="education-header">
  <label>
    Description <span className="req">*</span>
  </label>

  <button
    type="button"
    className="ai-btn"
    onClick={() => {
      setAiField({ type: "experience", index: i });
      setAiOpen(true);
    }}
  >
    ✨ Generate with AI
  </button>
</div>
          <textarea
            rows={5}
            placeholder="- Responsible for developing feature X..."
            value={exp.description || ""}
            onChange={(e) => {
              const arr = [...data.experience];
              arr[i].description = e.target.value;
              setData({ ...data, experience: arr });
            }}
          />
        </div>

      </div>
    ))}

    {/* ADD EXPERIENCE BUTTON */}
    <button
      type="button"
      className="add-section-btn"
      onClick={() =>
        setData({
          ...data,
          experience: [
            ...(data.experience || []),
            {
              role: "",
              company: "",
              startMonth: "",
              startYear: "",
              endMonth: "",
              endYear: "",
              description: "",
            },
          ],
        })
      }
    >
      + Add Experience
    </button>

    <div className="btn-row">
      <button onClick={back}>Previous</button>
      <button onClick={next} className="next-btn">
        Next
      </button>
    </div>
  </>
)}
      {/* STEP 8 — ACHIEVEMENTS & ACTIVITIES */}
{step === 8 && (
  <>
    <h3>Achievements & Activities</h3>

    {(data.achievements || []).map((a, i) => (
      <div key={i} className="card">

        {/* HEADER */}
        <div className="education-header">
          <label>
            Category <span className="req">*</span>
          </label>

          <button
            type="button"
            className="remove-btn"
            onClick={() => {
              const updated = data.achievements.filter((_, idx) => idx !== i);
              setData({ ...data, achievements: updated });
            }}
          >
            🗑
          </button>
        </div>

        {/* CATEGORY DROPDOWN */}
        <select
          value={a.category || "Techfest Participation"}
          onChange={(e) => {
            const arr = [...data.achievements];
            arr[i].category = e.target.value;
            setData({ ...data, achievements: arr });
          }}
        >
          <option>Techfest Participation</option>
          <option>Hackathon</option>
          <option>Workshop / Seminar</option>
          <option>Internship Program</option>
          <option>Sports</option>
          <option>Volunteering</option>
          <option>Leadership Role</option>
          <option>Competition</option>
          <option>Other</option>
        </select>

        {/* ROW 1 */}
        <div className="form-grid">
          <div>
            <label>
              Event Name <span className="req">*</span>
            </label>
            <input
              placeholder="e.g., City Job Fair 2025"
              value={a.eventName || ""}
              onChange={(e) => {
                const arr = [...data.achievements];
                arr[i].eventName = e.target.value;
                setData({ ...data, achievements: arr });
              }}
            />
          </div>

          <div>
            <label>
              Organized by / Role <span className="req">*</span>
            </label>
            <input
              placeholder="Organizer name or your role"
              value={a.organizer || ""}
              onChange={(e) => {
                const arr = [...data.achievements];
                arr[i].organizer = e.target.value;
                setData({ ...data, achievements: arr });
              }}
            />
          </div>
        </div>

        {/* ROW 2 — DATE + LINK */}
        <div className="form-grid">
          <div>
            <label>
              Date <span className="req">*</span>
            </label>

            <div className="date-row">
              <select
                value={a.month || ""}
                onChange={(e) => {
                  const arr = [...data.achievements];
                  arr[i].month = e.target.value;
                  setData({ ...data, achievements: arr });
                }}
              >
                <option value="">Month</option>
                {[
                  "Jan","Feb","Mar","Apr","May","Jun",
                  "Jul","Aug","Sep","Oct","Nov","Dec"
                ].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>

              <select
                value={a.year || ""}
                onChange={(e) => {
                  const arr = [...data.achievements];
                  arr[i].year = e.target.value;
                  setData({ ...data, achievements: arr });
                }}
              >
                <option value="">Year</option>
                {Array.from({ length: 30 }, (_, index) => {
                  const year = new Date().getFullYear() - index;
                  return <option key={year}>{year}</option>;
                })}
              </select>
            </div>
          </div>

          <div>
            <label>Achievement Link (Optional)</label>
            <input
              placeholder="e.g., your-project-link.com"
              value={a.link || ""}
              onChange={(e) => {
                const arr = [...data.achievements];
                arr[i].link = e.target.value;
                setData({ ...data, achievements: arr });
              }}
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div style={{ marginTop: "15px" }}>
          <div className="education-header">
            <label>
              Description <span className="req">*</span>
            </label>

            <button
  type="button"
  className="ai-btn"
  onClick={() => {
    setAiField({ type: "achievement", index: i });
    setAiOpen(true);
  }}
>
  ✨ Generate with AI
</button>
</div>
          <textarea
            rows={4}
            placeholder="Describe your achievement..."
            value={a.description || ""}
            onChange={(e) => {
              const arr = [...data.achievements];
              arr[i].description = e.target.value;
              setData({ ...data, achievements: arr });
            }}
          />
        </div>

      </div>
    ))}

    {/* ADD BUTTON */}
    <button
      type="button"
      className="add-section-btn"
      onClick={() =>
        setData({
          ...data,
          achievements: [
            ...(data.achievements || []),
            {
              category: "Techfest Participation",
              eventName: "",
              organizer: "",
              month: "",
              year: "",
              link: "",
              description: "",
            },
          ],
        })
      }
    >
      + Add Achievement/Activity
    </button>

    <div className="btn-row">
  <button onClick={back}>Previous</button>

  {!isLastStep && (
    <button onClick={next} className="next-btn">
      Next
    </button>
  )}
</div>
  </>
)}

{/* ================= CUSTOM SECTIONS FORM ================= */}
{step > 8 && data.customSections && (
  <>
    {data.customSections.map((section, customIndex) => {
      if (step !== customIndex + 9) return null;

      const isLastStep =
        step === 8 + data.customSections.length;

      return (
        <div key={customIndex}>
          <h3>{section.name}</h3>

          <div className="card">

            {(section.items || []).map((item, itemIndex) => (
              <div
                key={itemIndex}
                style={{
                  marginBottom: "20px"
                }}
              >
                {/* HEADER ROW: LABEL + REMOVE BUTTON */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "6px"
                  }}
                >
                  <label
                    style={{
                      fontWeight: "600"
                    }}
                  >
                    Content <span style={{ color: "red" }}>*</span>
                  </label>

                  {section.items.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      style={{
                        background: "#fee2e2",
                        color: "#b91c1c",
                        padding: "4px 10px",
                        borderRadius: "6px",
                        fontSize: "13px",
                        border: "none",
                        cursor: "pointer"
                      }}
                      onClick={() => {
                        const updated = [...data.customSections];

                        updated[customIndex].items =
                          updated[customIndex].items.filter(
                            (_, i) => i !== itemIndex
                          );

                        setData({
                          ...data,
                          customSections: updated,
                        });
                      }}
                    >
                      🗑
                    </button>
                  )}
                </div>

                {/* TEXTAREA */}
                <textarea
                  rows="4"
                  placeholder="Enter content..."
                  value={item}
                  onChange={(e) => {
                    const updated = [...data.customSections];
                    updated[customIndex].items[itemIndex] =
                      e.target.value;

                    setData({
                      ...data,
                      customSections: updated,
                    });
                  }}
                  style={{
                    width: "100%",
                    padding: "10px",
                    boxSizing: "border-box",
                    borderRadius: "6px",
                    border: "1px solid #ccc"
                  }}
                />
              </div>
            ))}

            {/* ADD ITEM BUTTON */}
            <button
              type="button"
              className="add-btn"
              style={{
                marginTop: "10px"
              }}
              onClick={() => {
                const updated = [...data.customSections];

                updated[customIndex].items = [
                  ...(updated[customIndex].items || []),
                  ""
                ];

                setData({
                  ...data,
                  customSections: updated,
                });
              }}
            >
              + Add Item
            </button>

          </div>

          {/* NAVIGATION BUTTONS */}
          <div className="btn-row">
            <button onClick={back}>Previous</button>

            {!isLastStep && (
              <button onClick={next} className="next-btn">
                Next
              </button>
            )}
          </div>
        </div>
      );
    })}
  </>
)}


{aiOpen && (
  <AIModal
    type={aiField?.type}
    onClose={() => setAiOpen(false)}
    onGenerate={(text) => {
      if (aiField?.type === "summary") {
        setData({ ...data, summary: text });
      }

      if (aiField?.type === "project") {
        const arr = [...data.projects];
        arr[aiField.index].description = text;
        setData({ ...data, projects: arr });
      }

      if (aiField?.type === "experience") {
        const arr = [...data.experience];
        arr[aiField.index].description = text;
        setData({ ...data, experience: arr });
      }

      if (aiField?.type === "education") {
        const arr = [...data.education];
        arr[aiField.index].details = text;
        setData({ ...data, education: arr });
      }

      if (aiField?.type === "certification") {
        const arr = [...data.certifications];
        arr[aiField.index].description = text;
        setData({ ...data, certifications: arr });
      }

      if (aiField?.type === "achievement") {
        const arr = [...data.achievements];
        arr[aiField.index].description = text;
        setData({ ...data, achievements: arr });
      }

      setAiOpen(false);
    }}
  />
)}
      
    </div>
  );
}



export default FormSteps;
