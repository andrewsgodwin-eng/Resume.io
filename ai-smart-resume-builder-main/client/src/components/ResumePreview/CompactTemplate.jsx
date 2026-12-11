import React from "react";

export default function CompactTemplate({ data }) {
  const { personalInfo, experience, education, skills, projects, certifications, design } = data;
  const primaryColor = design?.primaryColor || "#0d9488";

  return (
    <div className="text-slate-800 text-[12px] leading-tight space-y-3.5">
      {/* Header Compact */}
      <div className="border-b pb-2 flex justify-between items-end" style={{ borderColor: primaryColor }}>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {personalInfo.fullName || "Your Full Name"}
          </h1>
          <p className="font-semibold text-xs mt-0.5" style={{ color: primaryColor }}>
            {personalInfo.targetRole}
          </p>
        </div>
        <div className="text-right text-[11px] text-slate-600 space-y-0.5">
          <div>{personalInfo.email} ï¿½ {personalInfo.phone}</div>
          <div>{personalInfo.location} ï¿½ {personalInfo.linkedin}</div>
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: primaryColor }}>
            Profile
          </h2>
          <p className="text-slate-700 leading-snug">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1.5" style={{ color: primaryColor }}>
            Experience
          </h2>
          <div className="space-y-2.5">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between font-semibold text-slate-900 text-xs">
                  <span>{exp.position} ï¿½ <span className="font-normal text-slate-700">{exp.company}</span></span>
                  <span className="text-[11px] font-normal text-slate-500">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                </div>
                {exp.bullets && (
                  <ul className="list-disc ml-4 mt-0.5 space-y-0.5 text-slate-700 text-[11.5px]">
                    {exp.bullets.map((b, bi) => b ? <li key={bi}>{b}</li> : null)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && (
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: primaryColor }}>
            Skills & Competencies
          </h2>
          <div className="text-[11.5px] text-slate-700 space-y-0.5">
            {skills.technical?.length > 0 && <div><strong>Technical: </strong>{skills.technical.join(", ")}</div>}
            {skills.tools?.length > 0 && <div><strong>Tools: </strong>{skills.tools.join(", ")}</div>}
            {skills.soft?.length > 0 && <div><strong>Soft Skills: </strong>{skills.soft.join(", ")}</div>}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: primaryColor }}>
            Projects
          </h2>
          <div className="space-y-1.5 text-[11.5px]">
            {projects.map((p, idx) => (
              <div key={idx}>
                <div className="flex justify-between">
                  <span className="font-bold text-slate-900">{p.title}</span>
                  <span className="text-slate-500">{p.liveUrl || p.githubUrl}</span>
                </div>
                {p.description && <p className="text-slate-600">{p.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: primaryColor }}>
            Education
          </h2>
          <div className="space-y-1 text-[11.5px]">
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between">
                <span><strong>{edu.degree}</strong>, {edu.field} ï¿½ {edu.institution}</span>
                <span className="text-slate-500">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
