import React, { useState, useEffect, useId } from "react";
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  ArrowRight,
  Target,
  Check,
} from "lucide-react";
import { api } from "../../services/api";
import { Button, InlineAlert } from "../ui/Primitives";

export default function AtsModal({
  isOpen,
  onClose,
  resumeData,
  onUpdateResume,
  apiKey,
  onNotify,
}) {
  const [jobDescription, setJobDescription] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [result, setResult] = useState(resumeData.atsAnalysis || null);
  const titleId = useId();
  const jdId = useId();

  useEffect(() => {
    setResult(resumeData.atsAnalysis || null);
  }, [resumeData.atsAnalysis]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleRunScan = async () => {
    if (!jobDescription || jobDescription.trim().length < 20) {
      setErrorMsg(
        "Please paste a job description (at least 20 characters) to analyze ATS compatibility."
      );
      return;
    }

    try {
      setErrorMsg(null);
      setIsScanning(true);
      const res = await api.checkATS(resumeData, jobDescription, apiKey);
      if (res.success && res.analysis) {
        const freshAnalysis = { ...res.analysis, isSample: false };
        setResult(freshAnalysis);
        onUpdateResume({
          ...resumeData,
          atsAnalysis: freshAnalysis,
        });
        onNotify?.("ATS analysis updated");
      } else {
        setErrorMsg("Could not complete ATS scan. Please try again.");
      }
    } catch (err) {
      console.error("ATS Scan failed:", err);
      setErrorMsg("Unable to reach AI service. Check server status and try again.");
    } finally {
      setIsScanning(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "text-moss bg-moss-tint border-moss-border";
    if (score >= 60) return "text-ochre bg-ochre-tint border-ochre-border";
    return "text-terracotta bg-terracotta-tint border-terracotta/30";
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="bg-ivory border border-sand rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-sand flex items-center justify-between bg-alabaster">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-moss rounded-xl text-ivory">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <h2 id={titleId} className="text-sm font-semibold text-obsidian">
                AI ATS Resume Matcher
              </h2>
              <p className="text-xs text-stone-deep">
                Compare your resume against a target job description to surface keyword gaps.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ATS Matcher"
            className="p-1.5 rounded-lg text-stone-warm hover:text-obsidian hover:bg-sand/40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Target Job Input */}
          <div className="space-y-2">
            <label
              htmlFor={jdId}
              className="block text-xs font-medium text-charcoal-muted"
            >
              Target Job Description
            </label>
            <textarea
              id={jdId}
              rows={4}
              className="w-full px-3.5 py-2.5 bg-white border border-sand-strong rounded-xl text-xs text-obsidian focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition placeholder:text-stone-warm/75"
              placeholder="Paste the requirements, responsibilities, and required skills from the job posting..."
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
            />
            <InlineAlert message={errorMsg} onDismiss={() => setErrorMsg(null)} />
            <div className="flex flex-wrap justify-between items-center gap-2 pt-1">
              <span className="text-[11px] text-stone-deep">
                Evaluates skills, summary, and experience against job requirements.
              </span>
              <Button
                variant="moss"
                size="sm"
                onClick={handleRunScan}
                disabled={isScanning}
              >
                {isScanning ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Scan & Match Resume</span>
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Analysis Results Display */}
          {result && (
            <div className="space-y-4 pt-4 border-t border-sand">
              {result.isSample && (
                <div className="px-3 py-2 rounded-lg bg-espresso-tint border border-espresso-border text-[11px] text-espresso">
                  Showing sample demo analysis. Paste a real job description above and run a scan for live results.
                </div>
              )}

              {/* Score Display */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-sand bg-alabaster">
                <div
                  className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center border font-bold flex-shrink-0 ${getScoreColor(
                    result.score || 0
                  )}`}
                >
                  <span className="text-xl leading-none">{result.score || 0}%</span>
                  <span className="text-[10px] uppercase font-semibold mt-1">Match</span>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-obsidian">
                    {result.score >= 80
                      ? "Strong Job Fit — Well aligned for ATS filters."
                      : result.score >= 60
                      ? "Moderate Alignment — Adding a few key terms will strengthen your match."
                      : "Low Keyword Alignment — Tailor your skills and bullets to the role."}
                  </h4>
                  <p className="text-xs text-stone-deep mt-0.5">
                    Target Role:{" "}
                    <span className="font-medium text-obsidian">
                      {result.targetJobTitle || "Target Job"}
                    </span>
                  </p>
                </div>
              </div>

              {/* Matched Keywords */}
              <div>
                <h5 className="text-xs font-semibold text-charcoal-muted mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-moss" />
                  Matched Keywords ({result.matchedKeywords?.length || 0})
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {result.matchedKeywords?.map((kw, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-moss-tint text-moss border border-moss-border rounded-md text-[11px] font-medium"
                    >
                      <Check className="w-3 h-3" aria-hidden="true" />
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Keywords */}
              {result.missingKeywords?.length > 0 && (
                <div>
                  <h5 className="text-xs font-semibold text-charcoal-muted mb-2 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-ochre" />
                    Missing High-Priority Keywords ({result.missingKeywords.length})
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {result.missingKeywords?.map((kw, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-ochre-tint text-ochre border border-ochre-border rounded-md text-[11px] font-medium"
                      >
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Improvement Suggestions */}
              {result.suggestions?.length > 0 && (
                <div className="bg-espresso-tint border border-espresso-border rounded-xl p-4 space-y-2">
                  <h5 className="text-xs font-semibold text-espresso flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Actionable Suggestions
                  </h5>
                  <ul className="space-y-1.5 text-xs text-charcoal">
                    {result.suggestions.map((sug, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ArrowRight className="w-3 h-3 text-espresso mt-0.5 flex-shrink-0" />
                        <span>{sug}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-alabaster border-t border-sand flex justify-end">
          <Button variant="primary" size="sm" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
