import React, { useState } from "react";
import { Sparkles, Plus, X, Loader2 } from "lucide-react";
import { api } from "../../services/api";
import { Button, SectionHeader, InlineAlert } from "../ui/Primitives";

const SKILL_CATEGORIES = [
  {
    key: "technical",
    label: "Technical & Programming Skills",
    placeholder: "e.g. React.js, Python, TypeScript, GraphQL...",
    pillClass: "bg-moss-tint text-moss border-moss-border",
    removeHover: "hover:text-obsidian",
  },
  {
    key: "tools",
    label: "Tools, Platforms & Frameworks",
    placeholder: "e.g. Docker, AWS, Git, Postman, Figma...",
    pillClass: "bg-espresso-tint text-espresso border-espresso-border",
    removeHover: "hover:text-obsidian",
  },
  {
    key: "soft",
    label: "Leadership & Soft Skills",
    placeholder: "e.g. Agile Leadership, System Architecture, Mentorship...",
    pillClass: "bg-alabaster text-charcoal border-sand-strong",
    removeHover: "hover:text-obsidian",
  },
];

export default function SkillsForm({ data, onChange, apiKey }) {
  const [inputs, setInputs] = useState({ technical: "", tools: "", soft: "" });
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestedSkills, setSuggestedSkills] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const skills = data.skills || { technical: [], tools: [], soft: [] };

  const handleAddSkill = (category, value) => {
    if (!value || !value.trim()) return;
    const trimmed = value.trim();
    if ((skills[category] || []).includes(trimmed)) return;

    onChange({
      ...data,
      skills: {
        ...skills,
        [category]: [...(skills[category] || []), trimmed],
      },
    });
  };

  const handleRemoveSkill = (category, skillToRemove) => {
    onChange({
      ...data,
      skills: {
        ...skills,
        [category]: (skills[category] || []).filter((s) => s !== skillToRemove),
      },
    });
  };

  const handleSuggestSkills = async () => {
    try {
      setErrorMsg(null);
      setIsSuggesting(true);
      const allCurrent = [
        ...(skills.technical || []),
        ...(skills.tools || []),
        ...(skills.soft || []),
      ];
      const res = await api.suggestSkills(
        data.personalInfo.targetRole || "Software Engineer",
        allCurrent,
        apiKey
      );
      if (res.success && res.skills) {
        setSuggestedSkills(res.skills);
      } else {
        setErrorMsg("Could not fetch skill suggestions right now.");
      }
    } catch (err) {
      console.error("Failed to suggest skills:", err);
      setErrorMsg("Unable to reach AI service. Check server status and try again.");
    } finally {
      setIsSuggesting(false);
    }
  };

  const addSuggestedSkill = (category, skill) => {
    handleAddSkill(category, skill);
    if (suggestedSkills && suggestedSkills[category]) {
      setSuggestedSkills({
        ...suggestedSkills,
        [category]: suggestedSkills[category].filter((s) => s !== skill),
      });
    }
  };

  const submitCategoryInput = (category) => {
    handleAddSkill(category, inputs[category]);
    setInputs((prev) => ({ ...prev, [category]: "" }));
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Skills & Competencies"
        description="Categorized skills improve automated ATS keyword matching."
        action={
          <Button
            variant="moss"
            size="sm"
            onClick={handleSuggestSkills}
            disabled={isSuggesting}
          >
            {isSuggesting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Analyzing Role...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Suggest Skills</span>
              </>
            )}
          </Button>
        }
      />

      <InlineAlert message={errorMsg} onDismiss={() => setErrorMsg(null)} />

      {/* Suggested Skills Banner */}
      {suggestedSkills && (
        <div className="p-4 bg-moss-tint border border-moss-border rounded-xl space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-moss flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Suggested Keywords for “{data.personalInfo.targetRole || "Your Role"}”
            </span>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setSuggestedSkills(null)}
            >
              Close
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat) =>
              (suggestedSkills[cat.key] || []).map((s, i) => (
                <button
                  key={`s-${cat.key}-${i}`}
                  type="button"
                  onClick={() => addSuggestedSkill(cat.key, s)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs border rounded-full transition-colors bg-white hover:bg-alabaster ${cat.pillClass}`}
                >
                  <Plus className="w-3 h-3" />
                  {s}
                </button>
              ))
            )}
          </div>

          <p className="text-[11px] text-stone-deep">
            Click any keyword above to add it directly to your profile.
          </p>
        </div>
      )}

      {/* Skill Category Cards */}
      {SKILL_CATEGORIES.map((cat) => {
        const inputId = `skill-input-${cat.key}`;
        return (
          <div
            key={cat.key}
            className="p-4 bg-ivory border border-sand rounded-xl space-y-3"
          >
            <label
              htmlFor={inputId}
              className="block text-xs font-medium text-charcoal-muted"
            >
              {cat.label}
            </label>
            <div className="flex gap-2">
              <input
                id={inputId}
                type="text"
                className="flex-1 px-3 py-1.5 bg-white border border-sand-strong rounded-lg text-sm text-obsidian placeholder:text-stone-warm/75 focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition"
                placeholder={cat.placeholder}
                value={inputs[cat.key]}
                onChange={(e) =>
                  setInputs((prev) => ({ ...prev, [cat.key]: e.target.value }))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    submitCategoryInput(cat.key);
                  }
                }}
              />
              <Button
                variant="primary"
                size="sm"
                onClick={() => submitCategoryInput(cat.key)}
              >
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 pt-0.5">
              {(skills[cat.key] || []).map((skill, i) => (
                <span
                  key={i}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 border rounded-lg text-xs font-medium ${cat.pillClass}`}
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(cat.key, skill)}
                    aria-label={`Remove ${skill}`}
                    className={`opacity-70 hover:opacity-100 ${cat.removeHover}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
