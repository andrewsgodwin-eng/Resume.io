import React from "react";
import { Terminal, Code, Cpu, ExternalLink } from "lucide-react";

export default function TechTemplate({ data }) {
  const { personalInfo, experience, education, skills, projects, certifications, design } = data;
  const primaryColor = design?.primaryColor || "#059669";

  return (
    <div className="text-slate-800 leading-relaxed text-[12px] font-sans">
      {/* Code Header */}
      <div className="bg-slate-900 text-slate-100 p-4 rounded-xl mb-4 font-mono">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block"></span>
          <span className="text-[11px] text-slate-400 ml-2">resume.sh</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              {personalInfo.fullName || "alex.dev"}
            </h1>
            <p className="text-xs font-mono" style={{ color: "#34d399" }}>
              $ role --title="{personalInfo.targetRole || "Software Engineer"}"
            </p>
          </div>

          <div className="text-[11px] text-slate-300 space-y-0.5 font-mono">
            {personalInfo.email && <div>$ mail: {personalInfo.email}</div>}
            {personalInfo.phone && <div>$ tel: {personalInfo.phone}</div>}
            {personalInfo.location && <div>$ loc: {personalInfo.location}</div>}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-2 text-[11px] text-slate-400 pt-2 border-t border-slate-800 font-mono">
          {personalInfo.github && <span>git: {personalInfo.github}</span>}
          {personalInfo.linkedin && <span>in: {personalInfo.linkedin}</span>}
          {personalInfo.website && <span>web: {personalInfo.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-4">
          <h2 className="text-xs font-mono font-bold tracking-wider uppercase mb-1.5 flex items-center gap-1.5" style={{ color: primaryColor }}>
            <Terminal className="w-3.5 h-3.5" />
            // ABOUT
          </h2>
          <p className="text-slate-700 leading-normal pl-3 border-l-2 border-slate-200">
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Skills Matrix */}
      {skills && (
        <div className="mb-4">
          <h2 className="text-xs font-mono font-bold tracking-wider uppercase mb-1.5 flex items-center gap-1.5" style={{ color: primaryColor }}>
            <Cpu className="w-3.5 h-3.5" />
            // STACK & TOOLING
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pl-3 border-l-2 border-slate-200">
            {skills.technical?.length > 0 && (
              <div>
                <span className="text-[11px] font-mono font-bold text-slate-900 block mb-1">languages & libs:</span>
                <div className="flex flex-wrap gap-1">
                  {skills.technical.map((t, i) => (
                    <span key={i} className="px-1.5 py-0.5 bg-slate-100 text-slate-800 rounded font-mono text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {skills.tools?.length > 0 && (
              <div>
                <span className="text-[11px] font-mono font-bold text-slate-900 block mb-1">infra & devops:</span>
                <div className="flex flex-wrap gap-1">
                  {skills.tools.map((t, i) => (
                    <span key={i} className="px-1.5 py-0.5 bg-slate-100 text-slate-800 rounded font-mono text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {skills.soft?.length > 0 && (
              <div>
                <span className="text-[11px] font-mono font-bold text-slate-900 block mb-1">core practices:</span>
                <div className="flex flex-wrap gap-1">
                  {skills.soft.map((t, i) => (
                    <span key={i} className="px-1.5 py-0.5 bg-slate-100 text-slate-800 rounded font-mono text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-mono font-bold tracking-wider uppercase mb-2 flex items-center gap-1.5" style={{ color: primaryColor }}>
            <Code className="w-3.5 h-3.5" />
            // EXPERIENCE
          </h2>

          <div className="space-y-3 pl-3 border-l-2 border-slate-200">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-900 text-xs font-mono">
                    {exp.position} <span className="text-slate-500 font-sans">@ {exp.company}</span>
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">
                    {exp.startDate} - {exp.current ? "present" : exp.endDate}
                  </span>
                </div>
                {exp.bullets && (
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-slate-700 text-xs">
                    {exp.bullets.map((b, i) => (b ? <li key={i}>{b}</li> : null))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xs font-mono font-bold tracking-wider uppercase mb-2 flex items-center gap-1.5" style={{ color: primaryColor }}>
            <Terminal className="w-3.5 h-3.5" />
            // OPEN SOURCE & PROJECTS
          </h2>

          <div className="space-y-2 pl-3 border-l-2 border-slate-200">
            {projects.map((p, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-xs text-slate-900 font-mono">{p.title}</span>
                  <span className="text-[11px] text-slate-500">{p.githubUrl || p.liveUrl}</span>
                </div>
                {p.techStack?.length > 0 && (
                  <div className="text-[10px] font-mono text-emerald-700">[{p.techStack.join(" ï¿½ ")}]</div>
                )}
                {p.description && <p className="text-xs text-slate-700 mt-0.5">{p.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div>
          <h2 className="text-xs font-mono font-bold tracking-wider uppercase mb-1.5 flex items-center gap-1.5" style={{ color: primaryColor }}>
            <Cpu className="w-3.5 h-3.5" />
            // EDUCATION
          </h2>
          <div className="space-y-1 pl-3 border-l-2 border-slate-200 text-xs">
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-baseline">
                <span>
                  <strong>{edu.degree} {edu.field && `in ${edu.field}`}</strong> ï¿½ {edu.institution}
                </span>
                <span className="text-[11px] text-slate-500 font-mono">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
