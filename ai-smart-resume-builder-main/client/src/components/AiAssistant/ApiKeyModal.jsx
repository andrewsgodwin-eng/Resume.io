import React, { useState, useEffect, useId } from "react";
import { Key, X, Check, ExternalLink, ShieldCheck } from "lucide-react";
import { Button } from "../ui/Primitives";

export default function ApiKeyModal({ isOpen, onClose, apiKey, onSaveKey }) {
  const [inputValue, setInputValue] = useState(apiKey || "");
  const [showSaved, setShowSaved] = useState(false);
  const titleId = useId();
  const keyInputId = useId();

  useEffect(() => {
    setInputValue(apiKey || "");
  }, [apiKey, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveKey(inputValue.trim());
    setShowSaved(true);
    setTimeout(() => {
      setShowSaved(false);
      onClose();
    }, 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="bg-ivory border border-sand rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-sand flex items-center justify-between bg-alabaster">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-obsidian rounded-xl text-ivory">
              <Key className="w-4 h-4" />
            </div>
            <h2 id={titleId} className="text-sm font-semibold text-obsidian">
              AI & OpenAI Configuration
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI configuration"
            className="p-1.5 text-stone-warm hover:text-obsidian hover:bg-sand/40 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-3.5 bg-moss-tint border border-moss-border rounded-xl text-xs text-moss space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Built-in Fallback Engine Active
            </div>
            <p className="text-charcoal-muted leading-relaxed">
              An API key is optional. When left blank, the app uses built-in algorithmic resume enhancement and ATS matching at zero cost.
            </p>
          </div>

          <div>
            <label
              htmlFor={keyInputId}
              className="block text-xs font-medium text-charcoal-muted mb-1.5"
            >
              OpenAI API Key (Optional)
            </label>
            <input
              id={keyInputId}
              type="password"
              className="w-full px-3.5 py-2 bg-white border border-sand-strong rounded-lg text-xs font-mono text-obsidian focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition"
              placeholder="sk-proj-..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <span className="text-[11px] text-stone-deep mt-1.5 block">
              Stored only in your local browser session.
            </span>
          </div>

          <div className="flex items-center justify-between pt-2">
            <a
              href="https://platform.openai.com/api-keys"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-espresso hover:text-espresso-hover font-medium flex items-center gap-1"
            >
              Get OpenAI Key <ExternalLink className="w-3 h-3" />
            </a>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleSave}>
                {showSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved</span>
                  </>
                ) : (
                  <span>Save Key</span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
