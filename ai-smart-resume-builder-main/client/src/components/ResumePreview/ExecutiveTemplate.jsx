import React from "react";

export default function ExecutiveTemplate({ data }) {
  const { personalInfo, experience, education, skills, projects, certifications, design } = data;
  const primaryColor = design?.primaryColor || "#1e293b";

  return (
    <div className="text-slate-900 leading-relaxed text-[13px] font-serif">
      {/* Header */}
      <div className="text-center pb-5 mb-6 border-b border-slate-300">
        <h1 className="text-3xl font-bold tracking-tight uppercase" style={{ color: primaryColor }}>
          {personalInfo.fullName || "Your Full Name"}
        </h1>
        <p className="text-sm italic text-slate-600 mt-1">
          {personalInfo.targetRole || "Executive Professional"}
        </p>

        {/* Contact info bar */}
        <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 mt-3 text-xs text-slate-700 font-sans">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.location && personalInfo.phone && <span>ï¿½</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.phone && personalInfo.email && <span>ï¿½</span>}
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.linkedin && (
            <>
              <span>ï¿½</span>
              <span>{personalInfo.linkedin}</span>
            </>
          )}
          {personalInfo.website && (
            <>
              <span>ï¿½</span>
              <span>{personalInfo.website}</span>
            </>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2 font-sans">
            Executive Summary
          </h2>
          <p className="text-slate-800 text-xs leading-relaxed text-justify">
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-3 font-sans">
            Professional Experience
          </h2>

          <div className="space-y-4">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-sm text-slate-900">{exp.company}</span>
                    <span className="italic text-slate-700 text-xs ml-2"> ï¿½ {exp.position}</span>
                  </div>
                  <span className="text-xs text-slate-600 font-sans">
                    {exp.startDate} ï¿½ {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.location && (
                  <p className="text-[11px] text-slate-500 italic mb-1">{exp.location}</p>
                )}
                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="list-disc list-outside ml-5 space-y-1 text-slate-800 text-xs">
                    {exp.bullets.map((bullet, bIdx) =>
                      bullet ? <li key={bIdx}>{bullet}</li> : null
                    )}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-3 font-sans">
            Education & Credentials
          </h2>

          <div className="space-y-2">
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-xs text-slate-900">{edu.institution}</span>
                  <span className="italic text-slate-700 text-xs ml-2">
                    ï¿½ {edu.degree} {edu.field && `in ${edu.field}`}
                  </span>
                  {edu.honors && (
                    <span className="text-[11px] text-slate-600 ml-2 font-sans">({edu.honors})</span>
                  )}
                </div>
                <span className="text-xs text-slate-600 font-sans">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && (skills.technical?.length > 0 || skills.tools?.length > 0 || skills.soft?.length > 0) && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2 font-sans">
            Areas of Expertise
          </h2>

          <div className="text-xs text-slate-800 space-y-1 font-sans">
            {skills.technical?.length > 0 && (
              <div>
                <strong>Core Competencies: </strong> {skills.technical.join(" ï¿½ ")}
              </div>
            )}
            {skills.tools?.length > 0 && (
              <div>
                <strong>Tools & Systems: </strong> {skills.tools.join(" ï¿½ ")}
              </div>
            )}
            {skills.soft?.length > 0 && (
              <div>
                <strong>Management & Leadership: </strong> {skills.soft.join(" ï¿½ ")}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2 font-sans">
            Selected Initiatives & Projects
          </h2>

          <div className="space-y-2">
            {projects.map((proj, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-xs text-slate-900">{proj.title}</span>
                  {proj.liveUrl && (
                    <span className="text-[11px] text-slate-600 font-sans">{proj.liveUrl}</span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-xs text-slate-700 italic mt-0.5">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-300 pb-1 mb-2 font-sans">
            Certifications
          </h2>
          <p className="text-xs text-slate-800 font-sans">
            {certifications.map((c) => `${c.name} (${c.issuer})`).join(" ï¿½ ")}
          </p>
        </div>
      )}
    </div>
  );
}
