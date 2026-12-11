import React, { useState, useEffect } from "react";
import {
  FileText,
  Target,
  Settings,
  Eye,
  Edit3,
  Layout,
  CheckCircle,
  AlertCircle,
  X,
} from "lucide-react";
import ResumeEditor from "./components/ResumeForm/ResumeEditor";
import ResumePreviewContainer from "./components/ResumePreview/ResumePreviewContainer";
import AtsModal from "./components/AiAssistant/AtsModal";
import ApiKeyModal from "./components/AiAssistant/ApiKeyModal";
import ResumeToolbar from "./components/ExportControls/ResumeToolbar";
import { INITIAL_RESUME_DATA } from "./constants";
import { api } from "./services/api";
import { Button } from "./components/ui/Primitives";

export default function App() {
  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem("active_resume_data");
      return saved ? JSON.parse(saved) : INITIAL_RESUME_DATA;
    } catch {
      return INITIAL_RESUME_DATA;
    }
  });

  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem("openai_user_key") || "";
  });

  const [isAtsOpen, setIsAtsOpen] = useState(false);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [savedResumesList, setSavedResumesList] = useState(null);
  const [viewMode, setViewMode] = useState("split"); // "split" | "edit" | "preview"
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingDb, setIsLoadingDb] = useState(false);
  const [storageMode, setStorageMode] = useState("checking");
  const [toast, setToast] = useState(null);

  // Sync to local storage for crash protection
  useEffect(() => {
    localStorage.setItem("active_resume_data", JSON.stringify(resumeData));
  }, [resumeData]);

  // Check health and MongoDB status on mount
  useEffect(() => {
    api
      .checkHealth()
      .then((res) => {
        setStorageMode(res.database === "connected" ? "mongodb" : "memory");
      })
      .catch(() => {
        setStorageMode("offline");
      });
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const handleSaveToDb = async () => {
    try {
      setIsSaving(true);
      if (resumeData._id && !resumeData._id.startsWith("mem_")) {
        await api.updateResume(resumeData._id, resumeData);
      } else {
        const res = await api.createResume(resumeData);
        if (res.data?._id) {
          setResumeData({ ...resumeData, _id: res.data._id });
        }
      }
      showToast("Resume saved successfully");
    } catch (err) {
      console.error("Save error:", err);
      showToast("Saved locally (server unreachable)", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLoadFromDb = async () => {
    try {
      setIsLoadingDb(true);
      const res = await api.getResumes();
      if (res.data && res.data.length === 1) {
        setResumeData(res.data[0]);
        showToast(`Loaded "${res.data[0].title || "Resume"}"`);
      } else if (res.data && res.data.length > 1) {
        setSavedResumesList(res.data);
      } else {
        showToast("No saved resumes found on server yet");
      }
    } catch (err) {
      console.error("Load error:", err);
      showToast("Failed to load from server", "error");
    } finally {
      setIsLoadingDb(false);
    }
  };

  const handleSaveApiKey = (key) => {
    setApiKey(key);
    localStorage.setItem("openai_user_key", key);
    showToast(key ? "API key updated" : "Running in built-in fallback mode");
  };

  return (
    <div className="min-h-screen bg-alabaster flex flex-col text-charcoal">
      {/* Subtle Toast Alert */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-obsidian text-ivory px-4 py-2.5 rounded-xl shadow-lg border border-charcoal-muted text-xs font-medium flex items-center gap-2 animate-fadeInUp"
        >
          {toast.type === "error" ? (
            <AlertCircle className="w-4 h-4 text-ochre" />
          ) : (
            <CheckCircle className="w-4 h-4 text-moss-border" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Main Top App Bar */}
      <header className="bg-ivory/95 backdrop-blur-sm border-b border-sand sticky top-0 z-30 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Brand Mark */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-obsidian flex items-center justify-center text-ivory">
              <FileText className="w-4 h-4" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-obsidian tracking-tight text-base">
                SmartResume
              </span>
              <span className="text-[11px] font-medium text-espresso hidden sm:inline">
                Studio
              </span>
            </div>
          </div>

          {/* Navigation & Primary Controls */}
          <div className="flex items-center gap-2">
            {/* View switch buttons (desktop & tablet) */}
            <div
              className="hidden md:flex bg-alabaster border border-sand p-0.5 rounded-lg text-xs font-medium text-stone-deep"
              role="group"
              aria-label="Workspace view mode"
            >
              {[
                { id: "edit", label: "Editor", icon: Edit3 },
                { id: "split", label: "Split", icon: Layout },
                { id: "preview", label: "Preview", icon: Eye },
              ].map((mode) => {
                const Icon = mode.icon;
                const active = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setViewMode(mode.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors ${
                      active
                        ? "bg-ivory text-obsidian shadow-sm font-semibold"
                        : "hover:text-obsidian"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <Button
              variant="moss"
              size="sm"
              onClick={() => setIsAtsOpen(true)}
            >
              <Target className="w-3.5 h-3.5" />
              <span>ATS Matcher</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsKeyModalOpen(true)}
              aria-label="AI and API Key Settings"
              title="AI & API Key Settings"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 space-y-3">
        <ResumeToolbar
          data={resumeData}
          onReset={setResumeData}
          onSaveToDb={handleSaveToDb}
          onLoadFromDb={handleLoadFromDb}
          isSaving={isSaving}
          isLoadingDb={isLoadingDb}
          storageMode={storageMode}
          onNotify={showToast}
        />

        {/* Mobile View Toggle */}
        <div
          className="flex md:hidden bg-ivory p-1 rounded-xl border border-sand text-xs font-medium text-stone-deep no-print"
          role="group"
          aria-label="Mobile view mode"
        >
          <button
            type="button"
            onClick={() => setViewMode("edit")}
            aria-pressed={viewMode === "edit"}
            className={`flex-1 py-1.5 rounded-lg text-center transition-colors ${
              viewMode === "edit"
                ? "bg-obsidian text-ivory font-semibold"
                : "hover:text-obsidian"
            }`}
          >
            Edit Fields
          </button>
          <button
            type="button"
            onClick={() => setViewMode("preview")}
            aria-pressed={viewMode === "preview"}
            className={`flex-1 py-1.5 rounded-lg text-center transition-colors ${
              viewMode === "preview"
                ? "bg-obsidian text-ivory font-semibold"
                : "hover:text-obsidian"
            }`}
          >
            Live Preview
          </button>
        </div>

        {/* Dynamic Workspace Grid */}
        <div
          className={`grid gap-5 items-start ${
            viewMode === "split" ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"
          }`}
        >
          {(viewMode === "split" || viewMode === "edit") && (
            <div
              className={
                viewMode === "split"
                  ? "lg:col-span-6 xl:col-span-5 lg:h-[calc(100vh-152px)]"
                  : "w-full max-w-3xl mx-auto lg:h-[calc(100vh-152px)]"
              }
            >
              <ResumeEditor
                data={resumeData}
                onChange={setResumeData}
                apiKey={apiKey}
                onNotify={showToast}
              />
            </div>
          )}

          {(viewMode === "split" || viewMode === "preview") && (
            <div
              className={
                viewMode === "split"
                  ? "lg:col-span-6 xl:col-span-7 lg:h-[calc(100vh-152px)]"
                  : "w-full max-w-4xl mx-auto lg:h-[calc(100vh-152px)]"
              }
            >
              <ResumePreviewContainer
                data={resumeData}
                onOpenAtsModal={() => setIsAtsOpen(true)}
                onNotify={showToast}
              />
            </div>
          )}
        </div>
      </main>

      {/* Saved Resumes Picker Modal */}
      {savedResumesList && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/60 backdrop-blur-sm animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="saved-resumes-title"
        >
          <div className="bg-ivory border border-sand rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-sand flex items-center justify-between bg-alabaster">
              <h2 id="saved-resumes-title" className="text-sm font-semibold text-obsidian">
                Choose a Saved Resume
              </h2>
              <button
                type="button"
                onClick={() => setSavedResumesList(null)}
                aria-label="Close saved resumes dialog"
                className="p-1 text-stone-warm hover:text-obsidian rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 max-h-80 overflow-y-auto space-y-2">
              {savedResumesList.map((item) => (
                <button
                  key={item._id || item.title}
                  type="button"
                  onClick={() => {
                    setResumeData(item);
                    setSavedResumesList(null);
                    showToast(`Loaded "${item.title || "Resume"}"`);
                  }}
                  className="w-full text-left p-3 rounded-xl border border-sand bg-white hover:border-moss hover:bg-moss-tint/40 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-obsidian truncate">
                      {item.title || "Untitled Resume"}
                    </div>
                    <div className="text-xs text-stone-warm truncate">
                      {item.personalInfo?.fullName || "Unnamed"} ·{" "}
                      {item.personalInfo?.targetRole || "No role"}
                    </div>
                  </div>
                  <span className="text-xs font-medium text-moss flex-shrink-0">
                    Load
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <AtsModal
        isOpen={isAtsOpen}
        onClose={() => setIsAtsOpen(false)}
        resumeData={resumeData}
        onUpdateResume={setResumeData}
        apiKey={apiKey}
        onNotify={showToast}
      />

      <ApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        apiKey={apiKey}
        onSaveKey={handleSaveApiKey}
      />
    </div>
  );
}
