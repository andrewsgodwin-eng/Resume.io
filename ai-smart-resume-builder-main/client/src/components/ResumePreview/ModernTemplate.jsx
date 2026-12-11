import React from "react";
import { Mail, Phone, MapPin, Globe, Calendar, ExternalLink } from "lucide-react";

export default function ModernTemplate({ data }) {
  const { personalInfo, experience, education, skills, projects, certifications, design } = data;
  const primaryColor = design?.primaryColor || "#2563eb";

  return (
    <div className="text-slate-800 leading-relaxed text-[13px]">
      {/* Header */}
      <div className="border-b-2 pb-5 mb-5" style={{ borderColor: primaryColor }}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              {personalInfo.fullName || "Your Full Name"}
            </h1>
            <p className="text-base font-semibold mt-0.5" style={{ color: primaryColor }}>
              {personalInfo.targetRole || "Target Job Title"}
            </p>
          </div>
          {/* Contact Details */}
          <div className="flex flex-wrap md:flex-col items-start md:items-end text-xs text-slate-600 gap-x-4 gap-y-1">
            {personalInfo.email && (
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {personalInfo.location}
              </span>
            )}
          </div>
        </div>

        {/* Links bar */}
        <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-500 pt-2 border-t border-slate-100">
          {personalInfo.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-slate-400" />
              {personalInfo.website}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1">
              <span className="text-[10px] font-bold text-slate-400">in</span>
              {personalInfo.linkedin}
            </span>
          )}
          {personalInfo.github && (
            <span className="flex items-center gap-1">
              <span className="text-[10px] font-bold text-slate-400">git</span>
              {personalInfo.github}
            </span>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-5">
          <h2
            className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2"
            style={{ color: primaryColor }}
          >
            Professional Summary
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>
          <p className="text-slate-700 leading-normal text-justify">
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-5">
          <h2
            className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2"
            style={{ color: primaryColor }}
          >
            Professional Experience
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>

          <div className="space-y-4">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-900 text-sm">
                    {exp.position}
                    <span className="font-medium text-slate-600"> ï¿½ {exp.company}</span>
                  </h3>
                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {exp.startDate} ï¿½ {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.location && (
                  <p className="text-[11px] text-slate-500 mb-1.5">{exp.location}</p>
                )}
                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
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

      {/* Skills */}
      {skills && (skills.technical?.length > 0 || skills.tools?.length > 0 || skills.soft?.length > 0) && (
        <div className="mb-5">
          <h2
            className="text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center gap-2"
            style={{ color: primaryColor }}
          >
            Skills & Competencies
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>

          <div className="space-y-1.5 text-xs">
            {skills.technical?.length > 0 && (
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-slate-800 w-28 flex-shrink-0">Technical:</span>
                <span className="text-slate-700">{skills.technical.join(", ")}</span>
              </div>
            )}
            {skills.tools?.length > 0 && (
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-slate-800 w-28 flex-shrink-0">Tools & Infra:</span>
                <span className="text-slate-700">{skills.tools.join(", ")}</span>
              </div>
            )}
            {skills.soft?.length > 0 && (
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-slate-800 w-28 flex-shrink-0">Leadership:</span>
                <span className="text-slate-700">{skills.soft.join(", ")}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-5">
          <h2
            className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2"
            style={{ color: primaryColor }}
          >
            Key Projects
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>

          <div className="space-y-3">
            {projects.map((proj, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">
                    {proj.title}
                    {proj.techStack?.length > 0 && (
                      <span className="font-normal text-slate-500 text-[11px] ml-2">
                        [{proj.techStack.join(", ")}]
                      </span>
                    )}
                  </span>
                  <div className="flex items-center gap-3 text-[11px] text-blue-600">
                    {proj.liveUrl && <span>{proj.liveUrl}</span>}
                    {proj.githubUrl && <span>{proj.githubUrl}</span>}
                  </div>
                </div>
                {proj.description && (
                  <p className="text-xs text-slate-700 mt-1">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-5">
          <h2
            className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2"
            style={{ color: primaryColor }}
          >
            Education
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>

          <div className="space-y-3">
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-slate-900 text-xs">
                    {edu.degree} {edu.field && `in ${edu.field}`}
                  </h3>
                  <p className="text-slate-600 text-[11px]">
                    {edu.institution} {edu.location && `ï¿½ ${edu.location}`}
                  </p>
                  {edu.honors && (
                    <p className="text-[11px] text-emerald-700 font-medium">{edu.honors}</p>
                  )}
                </div>
                <div className="text-right text-xs text-slate-500">
                  <span>{edu.endDate}</span>
                  {edu.gpa && <p className="text-[11px] font-semibold text-slate-700">GPA: {edu.gpa}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div>
          <h2
            className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2"
            style={{ color: primaryColor }}
          >
            Certifications
            <span className="flex-1 h-px bg-slate-200"></span>
          </h2>

          <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs">
            {certifications.map((cert, idx) => (
              <div key={idx} className="flex items-center gap-1 text-slate-800">
                <span className="font-semibold">{cert.name}</span>
                <span className="text-slate-500">({cert.issuer} {cert.date && `ï¿½ ${cert.date}`})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
