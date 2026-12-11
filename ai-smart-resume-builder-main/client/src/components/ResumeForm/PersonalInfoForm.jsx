import React, { useState, useId } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { api } from "../../services/api";
import { Button, FormField, SectionHeader, InlineAlert } from "../ui/Primitives";

export default function PersonalInfoForm({ data, onChange, apiKey }) {
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const summaryId = useId();

  const handleFieldChange = (field, value) => {
    onChange({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        [field]: value,
      },
    });
  };

  const handleEnhanceSummary = async () => {
    try {
      setErrorMsg(null);
      setIsEnhancing(true);
      const res = await api.enhanceSummary(
        data.personalInfo.summary,
        data.personalInfo.targetRole,
        apiKey
      );
      if (res.success && res.enhancedSummary) {
        setAiSuggestion(res.enhancedSummary);
      } else {
        setErrorMsg("Could not generate a summary enhancement right now.");
      }
    } catch (err) {
      console.error("Failed to enhance summary:", err);
      setErrorMsg("Unable to reach AI service. Check server status and try again.");
    } finally {
      setIsEnhancing(false);
    }
  };

  const applySuggestion = () => {
    if (aiSuggestion) {
      handleFieldChange("summary", aiSuggestion);
      setAiSuggestion(null);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Personal Information"
        description="Provide your contact details and a concise professional summary."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Full Name"
          required
          type="text"
          placeholder="e.g. Alex Chen"
          value={data.personalInfo.fullName || ""}
          onChange={(e) => handleFieldChange("fullName", e.target.value)}
        />
        <FormField
          label="Target Job Title / Role"
          required
          type="text"
          placeholder="e.g. Senior Full Stack Engineer"
          value={data.personalInfo.targetRole || ""}
          onChange={(e) => handleFieldChange("targetRole", e.target.value)}
        />
        <FormField
          label="Email Address"
          required
          type="email"
          placeholder="alex.chen@example.com"
          value={data.personalInfo.email || ""}
          onChange={(e) => handleFieldChange("email", e.target.value)}
        />
        <FormField
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={data.personalInfo.phone || ""}
          onChange={(e) => handleFieldChange("phone", e.target.value)}
        />
        <FormField
          label="Location"
          type="text"
          placeholder="San Francisco, CA or Remote"
          value={data.personalInfo.location || ""}
          onChange={(e) => handleFieldChange("location", e.target.value)}
        />
        <FormField
          label="Portfolio / Website"
          type="text"
          placeholder="https://yourportfolio.dev"
          value={data.personalInfo.website || ""}
          onChange={(e) => handleFieldChange("website", e.target.value)}
        />
        <FormField
          label="LinkedIn Profile"
          type="text"
          placeholder="linkedin.com/in/username"
          value={data.personalInfo.linkedin || ""}
          onChange={(e) => handleFieldChange("linkedin", e.target.value)}
        />
        <FormField
          label="GitHub / Code Profile"
          type="text"
          placeholder="github.com/username"
          value={data.personalInfo.github || ""}
          onChange={(e) => handleFieldChange("github", e.target.value)}
        />
      </div>

      {/* Summary with AI Polish */}
      <div className="pt-2 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={summaryId}
            className="block text-xs font-medium text-charcoal-muted"
          >
            Professional Summary
          </label>
          <Button
            variant="moss"
            size="xs"
            onClick={handleEnhanceSummary}
            disabled={isEnhancing}
          >
            {isEnhancing ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Enhancing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Enhance Summary</span>
              </>
            )}
          </Button>
        </div>

        <textarea
          id={summaryId}
          rows={4}
          className="w-full px-3 py-2 bg-white border border-sand-strong rounded-lg text-sm text-obsidian placeholder:text-stone-warm/75 focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition"
          placeholder="Briefly describe your career achievements, core strengths, and what sets you apart..."
          value={data.personalInfo.summary || ""}
          onChange={(e) => handleFieldChange("summary", e.target.value)}
        />

        <InlineAlert message={errorMsg} onDismiss={() => setErrorMsg(null)} />

        {aiSuggestion && (
          <div className="p-3.5 bg-moss-tint border border-moss-border rounded-xl space-y-2.5 text-sm animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold text-xs text-moss">
                <Sparkles className="w-3.5 h-3.5" />
                AI Enhanced Recommendation
              </span>
              <div className="flex items-center gap-2">
                <Button variant="moss" size="xs" onClick={applySuggestion}>
                  Apply to Resume
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => setAiSuggestion(null)}
                >
                  Dismiss
                </Button>
              </div>
            </div>
            <p className="text-charcoal text-xs leading-relaxed bg-white p-2.5 rounded-lg border border-moss-border/70">
              “{aiSuggestion}”
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
