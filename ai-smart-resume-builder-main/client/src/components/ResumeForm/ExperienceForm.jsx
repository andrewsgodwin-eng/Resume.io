import React, { useState } from "react";
import { Plus, Trash2, Sparkles, Loader2 } from "lucide-react";
import { api } from "../../services/api";
import {
  Button,
  FormField,
  SectionHeader,
  ItemCard,
  EmptyState,
  InlineAlert,
} from "../ui/Primitives";

export default function ExperienceForm({ data, onChange, apiKey }) {
  const [optimizingIndex, setOptimizingIndex] = useState(null);
  const [bulletSuggestion, setBulletSuggestion] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleAddExperience = () => {
    onChange({
      ...data,
      experience: [
        ...data.experience,
        {
          company: "",
          position: "",
          location: "",
          startDate: "",
          endDate: "",
          current: false,
          bullets: [""],
        },
      ],
    });
  };

  const handleRemoveExperience = (index) => {
    const updated = data.experience.filter((_, i) => i !== index);
    onChange({ ...data, experience: updated });
  };

  const handleExpChange = (index, field, value) => {
    const updated = [...data.experience];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, experience: updated });
  };

  const handleBulletChange = (expIndex, bulletIndex, value) => {
    const updated = [...data.experience];
    const newBullets = [...updated[expIndex].bullets];
    newBullets[bulletIndex] = value;
    updated[expIndex] = { ...updated[expIndex], bullets: newBullets };
    onChange({ ...data, experience: updated });
  };

  const handleAddBullet = (expIndex) => {
    const updated = [...data.experience];
    updated[expIndex] = {
      ...updated[expIndex],
      bullets: [...updated[expIndex].bullets, ""],
    };
    onChange({ ...data, experience: updated });
  };

  const handleRemoveBullet = (expIndex, bulletIndex) => {
    const updated = [...data.experience];
    const newBullets = updated[expIndex].bullets.filter((_, bi) => bi !== bulletIndex);
    updated[expIndex] = {
      ...updated[expIndex],
      bullets: newBullets.length ? newBullets : [""],
    };
    onChange({ ...data, experience: updated });
  };

  const handleOptimizeBullet = async (expIndex, bulletIndex) => {
    const exp = data.experience[expIndex];
    const bullet = exp.bullets[bulletIndex];
    if (!bullet || bullet.trim() === "") return;

    try {
      setErrorMsg(null);
      const key = `${expIndex}-${bulletIndex}`;
      setOptimizingIndex(key);
      const res = await api.optimizeBullet(bullet, exp.position, exp.company, apiKey);
      if (res.success && res.optimizedBullet) {
        setBulletSuggestion({
          expIndex,
          bulletIndex,
          suggestion: res.optimizedBullet,
        });
      } else {
        setErrorMsg("Could not optimize bullet point right now.");
      }
    } catch (err) {
      console.error("Failed to optimize bullet:", err);
      setErrorMsg("Unable to reach AI service. Check server status and try again.");
    } finally {
      setOptimizingIndex(null);
    }
  };

  const applyBulletSuggestion = () => {
    if (bulletSuggestion) {
      handleBulletChange(
        bulletSuggestion.expIndex,
        bulletSuggestion.bulletIndex,
        bulletSuggestion.suggestion
      );
      setBulletSuggestion(null);
    }
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Work Experience"
        description="Highlight your roles, quantifiable achievements, and impact."
        action={
          <Button variant="outlineMoss" size="sm" onClick={handleAddExperience}>
            <Plus className="w-3.5 h-3.5" />
            Add Role
          </Button>
        }
      />

      <InlineAlert message={errorMsg} onDismiss={() => setErrorMsg(null)} />

      {data.experience.length === 0 ? (
        <EmptyState
          message="No work experience added yet."
          actionLabel="Add Your First Position"
          onAction={handleAddExperience}
        />
      ) : (
        <div className="space-y-5">
          {data.experience.map((exp, expIdx) => (
            <ItemCard
              key={expIdx}
              label={`Position #${expIdx + 1}`}
              onRemove={() => handleRemoveExperience(expIdx)}
              removeLabel={`Remove position ${expIdx + 1}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label="Job Title / Position"
                  required
                  type="text"
                  placeholder="e.g. Lead Software Engineer"
                  value={exp.position || ""}
                  onChange={(e) => handleExpChange(expIdx, "position", e.target.value)}
                />
                <FormField
                  label="Company / Organization"
                  required
                  type="text"
                  placeholder="e.g. TechNova Solutions"
                  value={exp.company || ""}
                  onChange={(e) => handleExpChange(expIdx, "company", e.target.value)}
                />
                <FormField
                  label="Location"
                  type="text"
                  placeholder="e.g. New York, NY / Remote"
                  value={exp.location || ""}
                  onChange={(e) => handleExpChange(expIdx, "location", e.target.value)}
                />
                <div className="grid grid-cols-2 gap-2">
                  <FormField
                    label="Start Date"
                    type="text"
                    placeholder="e.g. 2021-03"
                    value={exp.startDate || ""}
                    onChange={(e) => handleExpChange(expIdx, "startDate", e.target.value)}
                  />
                  <FormField
                    label="End Date"
                    type="text"
                    disabled={exp.current}
                    placeholder={exp.current ? "Present" : "e.g. 2023-08"}
                    value={exp.current ? "" : exp.endDate || ""}
                    onChange={(e) => handleExpChange(expIdx, "endDate", e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id={`current-${expIdx}`}
                  checked={exp.current || false}
                  onChange={(e) => handleExpChange(expIdx, "current", e.target.checked)}
                  className="w-4 h-4 accent-moss rounded border-sand-strong focus:ring-moss"
                />
                <label htmlFor={`current-${expIdx}`} className="text-xs font-medium text-charcoal-muted">
                  I currently work in this role
                </label>
              </div>

              {/* Responsibilities & Achievements */}
              <div className="space-y-2.5 pt-1">
                <span className="block text-xs font-medium text-charcoal-muted">
                  Key Achievements & Metrics
                </span>

                {exp.bullets.map((bullet, bulletIdx) => {
                  const isOptimizing = optimizingIndex === `${expIdx}-${bulletIdx}`;
                  return (
                    <div key={bulletIdx} className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-stone-warm text-sm select-none" aria-hidden="true">
                          •
                        </span>
                        <input
                          type="text"
                          aria-label={`Achievement bullet ${bulletIdx + 1}`}
                          className="flex-1 px-3 py-2 bg-white border border-sand-strong rounded-lg text-sm text-obsidian placeholder:text-stone-warm/75 focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition"
                          placeholder="e.g. Built and scaled real-time analytics feature, improving engagement by 32%..."
                          value={bullet}
                          onChange={(e) =>
                            handleBulletChange(expIdx, bulletIdx, e.target.value)
                          }
                        />
                        <Button
                          variant="outlineMoss"
                          size="xs"
                          onClick={() => handleOptimizeBullet(expIdx, bulletIdx)}
                          disabled={isOptimizing || !bullet.trim()}
                          title="AI Optimize using Google XYZ formula"
                          aria-label={`AI Polish bullet ${bulletIdx + 1}`}
                          className="py-2"
                        >
                          {isOptimizing ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">AI Polish</span>
                            </>
                          )}
                        </Button>
                        <button
                          type="button"
                          onClick={() => handleRemoveBullet(expIdx, bulletIdx)}
                          aria-label={`Remove bullet ${bulletIdx + 1}`}
                          title="Remove bullet point"
                          className="p-2 rounded-lg text-stone-warm hover:text-terracotta hover:bg-terracotta-tint transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {bulletSuggestion &&
                        bulletSuggestion.expIndex === expIdx &&
                        bulletSuggestion.bulletIndex === bulletIdx && (
                          <div className="ml-4 p-3 bg-moss-tint border border-moss-border rounded-lg text-xs flex flex-wrap items-center justify-between gap-2 animate-fadeIn">
                            <span className="text-charcoal flex-1 min-w-[200px]">
                              “{bulletSuggestion.suggestion}”
                            </span>
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <Button variant="moss" size="xs" onClick={applyBulletSuggestion}>
                                Replace
                              </Button>
                              <Button
                                variant="ghost"
                                size="xs"
                                onClick={() => setBulletSuggestion(null)}
                              >
                                Dismiss
                              </Button>
                            </div>
                          </div>
                        )}
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => handleAddBullet(expIdx)}
                  className="text-xs font-medium text-moss hover:text-moss-hover flex items-center gap-1 pt-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Achievement Bullet
                </button>
              </div>
            </ItemCard>
          ))}
        </div>
      )}
    </div>
  );
}
