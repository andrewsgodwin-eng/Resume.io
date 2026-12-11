import React, { useState } from "react";
import { User, Briefcase, GraduationCap, Wrench, FolderGit2, Sliders } from "lucide-react";
import PersonalInfoForm from "./PersonalInfoForm";
import ExperienceForm from "./ExperienceForm";
import EducationForm from "./EducationForm";
import SkillsForm from "./SkillsForm";
import ProjectsCertificationsForm from "./ProjectsCertificationsForm";
import { TEMPLATES, COLOR_PALETTES, FONT_OPTIONS } from "../../constants";
import { SectionHeader } from "../ui/Primitives";

export default function ResumeEditor({ data, onChange, apiKey, onNotify }) {
  const [activeTab, setActiveTab] = useState("personal");

  const tabs = [
    { id: "personal", label: "Personal", icon: User },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "skills", label: "Skills", icon: Wrench },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "projects", label: "Projects & Certs", icon: FolderGit2 },
    { id: "design", label: "Design", icon: Sliders },
  ];

  return (
    <div className="bg-ivory rounded-xl border border-sand flex flex-col h-full overflow-hidden">
      {/* Tab Navigation */}
      <div
        role="tablist"
        aria-label="Resume sections"
        className="flex border-b border-sand overflow-x-auto bg-alabaster p-1.5 gap-1 scrollbar-none"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss ${isActive
                  ? "bg-ivory text-obsidian shadow-sm border border-sand font-semibold"
                  : "text-stone-deep hover:text-obsidian hover:bg-sand/40"
                }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-moss" : "text-stone-warm"}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Editor Tab Content */}
      <div className="p-5 sm:p-6 overflow-y-auto flex-1">
        {activeTab === "personal" && (
          <PersonalInfoForm data={data} onChange={onChange} apiKey={apiKey} onNotify={onNotify} />
        )}

        {activeTab === "experience" && (
          <ExperienceForm data={data} onChange={onChange} apiKey={apiKey} onNotify={onNotify} />
        )}

        {activeTab === "skills" && (
          <SkillsForm data={data} onChange={onChange} apiKey={apiKey} onNotify={onNotify} />
        )}

        {activeTab === "education" && (
          <EducationForm data={data} onChange={onChange} />
        )}

        {activeTab === "projects" && (
          <ProjectsCertificationsForm data={data} onChange={onChange} />
        )}

        {activeTab === "design" && (
          <div className="space-y-6">
            <SectionHeader
              title="Layout & Aesthetics"
              description="Choose recruiter-tested templates, subtle accents, and typography."
            />

            {/* Template Selection */}
            <div>
              <span className="block text-xs font-medium text-charcoal-muted mb-2.5">
                Resume Template Style
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TEMPLATES.map((tmpl) => {
                  const isSelected = data.design?.templateId === tmpl.id;
                  return (
                    <button
                      key={tmpl.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        onChange({
                          ...data,
                          design: { ...data.design, templateId: tmpl.id },
                        })
                      }
                      className={`p-3.5 rounded-xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss ${isSelected
                          ? "border-moss bg-moss-tint/60"
                          : "border-sand hover:border-sand-strong bg-white"
                        }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-obsidian">{tmpl.name}</span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-moss" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-xs text-stone-deep leading-relaxed">{tmpl.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Accent */}
            <div>
              <span className="block text-xs font-medium text-charcoal-muted mb-2.5">
                Resume Accent Color
              </span>
              <div className="flex flex-wrap gap-2.5 items-center">
                {COLOR_PALETTES.map((color) => {
                  const isSelected = data.design?.primaryColor === color.value;
                  return (
                    <button
                      key={color.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        onChange({
                          ...data,
                          design: { ...data.design, primaryColor: color.value },
                        })
                      }
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss ${isSelected
                          ? "border-obsidian bg-alabaster text-obsidian font-semibold"
                          : "border-sand bg-white text-charcoal-muted hover:border-sand-strong"
                        }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/10"
                        style={{ backgroundColor: color.value }}
                        aria-hidden="true"
                      />
                      {color.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography */}
            <div>
              <span className="block text-xs font-medium text-charcoal-muted mb-2.5">
                Font Family
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {FONT_OPTIONS.map((font) => {
                  const isSelected = data.design?.fontFamily === font.value;
                  return (
                    <button
                      key={font.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        onChange({
                          ...data,
                          design: { ...data.design, fontFamily: font.value },
                        })
                      }
                      className={`p-3 rounded-xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss ${isSelected
                          ? "border-moss bg-moss-tint/60"
                          : "border-sand hover:border-sand-strong bg-white"
                        }`}
                    >
                      <span className="text-xs font-semibold block text-obsidian">
                        {font.name}
                      </span>
                      <span className={`text-xs text-stone-deep mt-1 block ${font.family}`}>
                        Aa Bb 123
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
