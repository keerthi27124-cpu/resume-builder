import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaGlobe,
  FaLink
} from "react-icons/fa";

function Preview({ data }) {
  return (
    <div className="preview-wrapper">

      <div className="a4-page" id="resume-preview">

        {/* ================= LEFT PANEL ================= */}
        <div
          className="preview-left"
          style={{ background: data.bgColor || "#3f547d" }}
        >

          {/* NAME */}
          <h2 className="preview-name">
            {(data.name || "Your Name").toUpperCase()}
          </h2>

          {/* PHOTO */}
          {data.photo && (
            <img
              src={data.photo}
              alt="Profile"
              className="preview-photo"
            />
          )}

          {/* PROFILE */}
          {data.summary && (
            <div className="preview-section">
              <h3>Profile</h3>
              <p>{data.summary}</p>
            </div>
          )}

        {(data.email ||
  data.phone ||
  data.linkedin ||
  data.github ||
  (Array.isArray(data.otherLinks) && data.otherLinks.length > 0) ||
  data.location) && (
  <div className="preview-section">
    <h3>CONTACT DETAILS</h3>

    {data.email && (
      <p>
        <FaEnvelope className="contact-icon" />
        <span>{data.email}</span>
      </p>
    )}

    {data.phone && (
      <p>
        <FaPhoneAlt className="contact-icon" />
        <span>{data.phone}</span>
      </p>
    )}

    {data.linkedin && (
      <p>
        <FaLinkedin className="contact-icon" />
        <a href={data.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </p>
    )}

    {data.github && (
      <p>
        <FaGithub className="contact-icon" />
        <a href={data.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </p>
    )}

    {Array.isArray(data.otherLinks) &&
  data.otherLinks.map((link, index) => {
    if (!link) return null;

    let Icon = FaLink;
    let label = "Link";

    if (link.toLowerCase().includes("linkedin")) {
      Icon = FaLinkedin;
      label = "LinkedIn";
    } else if (link.toLowerCase().includes("github")) {
      Icon = FaGithub;
      label = "GitHub";
    } else if (
      link.toLowerCase().includes("portfolio") ||
      link.toLowerCase().includes("netlify") ||
      link.toLowerCase().includes("vercel")
    ) {
      Icon = FaGlobe;
      label = "Portfolio";
    }

    return (
      <p key={index}>
        <Icon className="contact-icon" />
        <a href={link} target="_blank" rel="noreferrer">
          {label}
        </a>
      </p>
    );
  })}

    {data.location && (
      <p>
        <FaMapMarkerAlt className="contact-icon" />
        <span>{data.location}</span>
      </p>
    )}
  </div>
)}

          {/* PERSONAL INFO */}
          {(data.fathersName || data.dateOfBirth) && (
            <div className="preview-section">
              <h3>Personal Info</h3>

              {data.fathersName && (
                <p><strong>Father's Name:</strong> {data.fathersName}</p>
              )}

              {data.dateOfBirth && (
                <p><strong>DOB:</strong> {data.dateOfBirth}</p>
              )}

              {data.gender && (
                <p><strong>Gender:</strong> {data.gender}</p>
              )}

              {data.nationality && (
                <p><strong>Nationality:</strong> {data.nationality}</p>
              )}

              {data.religion && (
                <p><strong>Religion:</strong> {data.religion}</p>
              )}

              {data.languageKnown && (
                <p><strong>Languages:</strong> {data.languageKnown}</p>
              )}

              {data.extraDetails?.map((d, i) => (
                <p key={i}>
                  <strong>{d.label}:</strong> {d.value}
                </p>
              ))}
            </div>
          )}

    
          {/* SKILLS */}
          {data.skills?.some(s => s.skills) && (
            <div className="preview-section">
              <h3>Skills</h3>
              {data.skills.map((skill, i) =>
                skill.skills ? (
                  <div key={i} className="preview-block">
                    <strong>
                      {skill.category || skill.selectedCategory}
                    </strong>
                    <p>
                      {skill.skills.split(",").map((s, index) => (
                        <span key={index} className="skill-chip">
                          {s.trim()}
                        </span>
                      ))}
                    </p>
                  </div>
                ) : null
              )}
            </div>
          )}
  </div>
          
        {/* ================= RIGHT PANEL ================= */}
        <div className="preview-right">

       {/* EDUCATION */}
{data.education?.length > 0 && (
  <div className="preview-section">
    <h3>Education</h3>

    {data.education.map((edu, i) => (
      <div key={i} className="preview-block">

        {/* Row 1: College + Date */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "4px"
          }}
        >
          <span style={{ fontWeight: "600" }}>
            {edu.college}
          </span>

          <span style={{ fontSize: "12px", color: "#555" }}>
            {edu.startMonth} {edu.startYear} - {edu.endMonth} {edu.endYear}
          </span>
        </div>

        {/* Row 2: Degree + City */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "4px"
          }}
        >
          <span>{edu.degree}</span>
          <span>{edu.city}</span>
        </div>

        {edu.cgpa && (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      marginTop: "2px"
    }}
  >
    <span style={{ fontWeight: "600", marginRight: "4px" }}>
      Percentage:
    </span>
    <span>{edu.cgpa.replace("Percentage:", "").trim()}</span>
  </div>
)}

      </div>
    ))}

  </div>
)}

          {/* PROJECTS */}
{data.projects?.length > 0 && (
  <div className="preview-section">
    <h3>Projects</h3>

    {data.projects.map((p, i) =>
      p.title ? (
        <div key={i} className="preview-block" style={{ marginBottom: "14px" }}>

          {/* Row 1: Title + Dates */}
          <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start"
  }}
>
  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <strong>{p.title}</strong>

    {p.link && (
      <a
        href={
          p.link.startsWith("http")
            ? p.link
            : `https://${p.link}`
        }
        target="_blank"
        rel="noreferrer"
        style={{ textDecoration: "none", fontSize: "14px" }}
      >
        🔗
      </a>
    )}
  </div>

            {(p.startMonth || p.startYear) && (
              <span style={{ fontSize: "13px" }}>
                {p.startMonth} {p.startYear} - {p.endMonth} {p.endYear}
              </span>
            )}
          </div>

          {/* Row 2: Type + Organization */}
          {(p.type || p.organization) && (
            <div style={{ marginTop: "4px" }}>
              <em>
                {p.type} {p.organization && `at ${p.organization}`}
              </em>
            </div>
          )}

          {/* Row 3: Description */}
          {p.description && (
            <p style={{ marginTop: "6px" }}>
              {p.description}
            </p>
          )}

          

        </div>
      ) : null
    )}
  </div>
)}

         {/* EXPERIENCE */}
{data.experience?.some(e => e.role) && (
  <div className="preview-section">
    <h3>Experience</h3>

    {data.experience.map((exp, i) =>
      exp.role ? (
        <div key={i} className="preview-block" style={{ marginBottom: "14px" }}>

          {/* Row 1: Role + Dates */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start"
            }}
          >
            <strong>{exp.role}</strong>

            {(exp.startMonth || exp.startYear) && (
              <span style={{ fontSize: "13px", color: "#555" }}>
                {exp.startMonth} {exp.startYear}
                {" - "}
                {exp.endMonth && exp.endYear
                  ? `${exp.endMonth} ${exp.endYear}`
                  : "Present"}
              </span>
            )}
          </div>

          {/* Company */}
          {exp.company && (
            <p style={{ margin: "4px 0", fontWeight: "500" }}>
              {exp.company}
            </p>
          )}

          {/* Description */}
          {exp.description && (
            <p style={{ margin: "6px 0" }}>
              {exp.description}
            </p>
          )}

        </div>
      ) : null
    )}
  </div>
)}

          {/* CERTIFICATIONS */}
{data.certifications?.some(c => c.name) && (
  <div className="preview-section">
    <h3>Certifications</h3>

    {data.certifications.map((cert, i) =>
      cert.name ? (
        <div key={i} className="preview-block" style={{ marginBottom: "14px" }}>

          {/* Row 1: Name + Date */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
  <strong>{cert.name}</strong>

  {cert.link && (
    <a
      href={
        cert.link.startsWith("http")
          ? cert.link
          : `https://${cert.link}`
      }
      target="_blank"
      rel="noreferrer"
      style={{ textDecoration: "none", fontSize: "14px" }}
    >
      🔗
    </a>
  )}
</div>

            {(cert.month || cert.year) && (
              <span style={{ fontSize: "13px" }}>
                {cert.month} {cert.year}
              </span>
            )}
          </div>

          {/* Organization */}
          {cert.organization && (
            <p style={{ margin: "4px 0" }}>
              {cert.organization}
            </p>
          )}

          {/* Description */}
          {cert.description && (
            <p style={{ margin: "4px 0" }}>
              {cert.description}
            </p>
          )}

          {/* Skills Covered */}
          {cert.skills && (
            <p style={{ margin: "4px 0" }}>
              <strong>Technologies:</strong>{" "}
              {cert.skills.split(",").map((s, index) => (
                <span key={index} className="skill-chip">
                  {s.trim()}
                </span>
              ))}
            </p>
          )}

          

        </div>
      ) : null
    )}
  </div>
)}
        {/* ACHIEVEMENTS */}
{data.achievements?.some(a => a.eventName) && (
  <div className="preview-section">
    <h3>Achievements & Activities</h3>

    {data.achievements.map((ach, i) =>
      ach.eventName ? (
        <div key={i} className="preview-block" style={{ marginBottom: "18px" }}>

          {/* CATEGORY FIRST */}
          {ach.category && (
            <div style={{ fontWeight: "600", marginBottom: "4px" }}>
              {ach.category}
            </div>
          )}

          {/* EVENT NAME + DATE */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
  <strong>{ach.eventName}</strong>

  {ach.link && (
    <a
      href={
        ach.link.startsWith("http")
          ? ach.link
          : `https://${ach.link}`
      }
      target="_blank"
      rel="noreferrer"
      style={{ textDecoration: "none", fontSize: "14px" }}
    >
      🔗
    </a>
  )}
</div>

            {(ach.month || ach.year) && (
              <span style={{ fontSize: "13px", color: "#555" }}>
                {ach.month} {ach.year}
              </span>
            )}
          </div>

          {/* ORGANIZER */}
          {ach.organizer && (
            <div style={{ marginTop: "4px" }}>
              {ach.organizer}
            </div>
          )}

          {/* DESCRIPTION */}
          {ach.description && (
            <p style={{ marginTop: "6px", lineHeight: "1.5" }}>
              {ach.description}
            </p>
          )}

          

        </div>
      ) : null
    )}
  </div>
)}

{/* ================= CUSTOM SECTIONS ================= */}
{data.customSections?.length > 0 && (
  <div className="preview-section">
    {data.customSections.map((section, index) => (
      <div key={index} style={{ marginBottom: "14px" }}>
        <h3>{section.name}</h3>
        {section.items.map((item, idx) => (
          <p key={idx}>{item}</p>
        ))}
      </div>
    ))}
  </div>
)}

        </div>
      </div>
    </div>
  );
}

export default Preview;