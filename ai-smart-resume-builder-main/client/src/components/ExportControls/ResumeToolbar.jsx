import React, { useState, useRef, useEffect } from "react";
import {
  Save,
  FolderOpen,
  RotateCcw,
  Download,
  Upload,
  Loader2,
  Pencil,
  MoreHorizontal,
} from "lucide-react";
import { INITIAL_RESUME_DATA } from "../../constants";
import { Button } from "../ui/Primitives";

export default function ResumeToolbar({
  data,
  onReset,
  onSaveToDb,
  onLoadFromDb,
  isSaving,
  isLoadingDb,
  storageMode,
  onNotify,
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  const handleExportJSON = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute(
      "download",
      `${(data.personalInfo?.fullName || "resume").replace(/\s+/g, "_")}_backup.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onNotify?.("Resume JSON exported");
    setMobileMenuOpen(false);
  };

  const handleImportJSON = (e) => {
    const fileReader = new FileReader();
    const file = e.target.files?.[0];
    if (file) {
      fileReader.readAsText(file, "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          onReset(parsed);
          onNotify?.("Resume imported from JSON");
        } catch {
          onNotify?.("Invalid resume JSON file", "error");
        }
      };
    }
    e.target.value = "";
    setMobileMenuOpen(false);
  };

  const handleConfirmReset = () => {
    onReset(INITIAL_RESUME_DATA);
    setConfirmReset(false);
    setMobileMenuOpen(false);
    onNotify?.("Demo profile loaded");
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-ivory px-3.5 py-2.5 rounded-xl border border-sand no-print">
      {/* Editable Resume Title & Storage Status */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1 sm:flex-initial">
        <div className="relative flex items-center min-w-0">
          <input
            type="text"
            aria-label="Resume document title"
            value={data.title ?? ""}
            onChange={(e) => onReset({ ...data, title: e.target.value })}
            className="text-sm font-semibold text-obsidian bg-transparent border-b border-sand-strong hover:border-charcoal-muted focus:border-moss px-1.5 py-0.5 pr-6 outline-none transition-colors w-44 sm:w-56 truncate"
            placeholder="Untitled Resume"
          />
          <Pencil
            className="w-3 h-3 text-stone-warm pointer-events-none absolute right-1.5"
            aria-hidden="true"
          />
        </div>

        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full border flex-shrink-0 ${
            storageMode === "mongodb"
              ? "bg-moss-tint text-moss border-moss-border"
              : "bg-espresso-tint text-espresso border-espresso-border"
          }`}
          title={
            storageMode === "mongodb"
              ? "Synced with MongoDB database"
              : "Saved in local browser session"
          }
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              storageMode === "mongodb" ? "bg-moss" : "bg-espresso"
            }`}
          />
          {storageMode === "mongodb" ? "MongoDB" : "Local"}
        </span>
      </div>

      {/* Action Controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        {/* Desktop secondary file actions */}
        <div className="hidden md:flex items-center gap-1 mr-1">
          {confirmReset ? (
            <div className="flex items-center gap-1.5 bg-ochre-tint border border-ochre-border px-2.5 py-1 rounded-lg text-xs animate-fadeIn">
              <span className="text-ochre font-medium">Replace current resume?</span>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-2 py-0.5 bg-obsidian text-ivory rounded font-medium hover:bg-charcoal"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-1.5 py-0.5 text-stone-deep hover:text-obsidian"
              >
                Cancel
              </button>
            </div>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmReset(true)}
              title="Reset form with demo profile"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Demo</span>
            </Button>
          )}

          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-deep hover:text-obsidian hover:bg-alabaster rounded-lg transition-colors cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Import</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportJSON}
              className="hidden"
            />
          </label>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleExportJSON}
            title="Download JSON backup"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </Button>
        </div>

        {/* Mobile overflow menu for file actions */}
        <div className="relative md:hidden" ref={menuRef}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="More file actions"
          >
            <MoreHorizontal className="w-4 h-4" />
            <span>File</span>
          </Button>

          {mobileMenuOpen && (
            <div className="absolute right-0 mt-1.5 w-48 bg-ivory border border-sand rounded-xl shadow-lg py-1.5 z-40 animate-fadeIn">
              <button
                type="button"
                onClick={handleConfirmReset}
                className="w-full px-3.5 py-2 text-left text-xs font-medium text-charcoal hover:bg-alabaster flex items-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5 text-stone-warm" />
                Load Demo Profile
              </button>
              <label className="w-full px-3.5 py-2 text-left text-xs font-medium text-charcoal hover:bg-alabaster flex items-center gap-2 cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-stone-warm" />
                Import JSON
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={handleExportJSON}
                className="w-full px-3.5 py-2 text-left text-xs font-medium text-charcoal hover:bg-alabaster flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5 text-stone-warm" />
                Export JSON
              </button>
            </div>
          )}
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={onLoadFromDb}
          disabled={isLoadingDb}
        >
          {isLoadingDb ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <FolderOpen className="w-3.5 h-3.5" />
          )}
          <span>Load</span>
        </Button>

        <Button
          variant="primary"
          size="sm"
          onClick={onSaveToDb}
          disabled={isSaving}
        >
          {isSaving ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span>Save</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
