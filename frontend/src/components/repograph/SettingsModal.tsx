import React, { useState } from "react";
import { X, KeyRound, Cpu, Eye, EyeOff, Info, Settings2 } from "lucide-react";

export interface AppSettings {
  provider: "default" | "cerebras" | "openrouter";
  apiKey: string;
  modelId: string;
  backendUrl: string;
}

export function SettingsModal({
  settings,
  onSave,
  onClose,
}: {
  settings: AppSettings;
  onSave: (newSettings: AppSettings) => void;
  onClose: () => void;
}) {
  const [provider, setProvider] = useState<AppSettings["provider"]>(settings.provider);
  const [apiKey, setApiKey] = useState(settings.apiKey);
  const [modelId, setModelId] = useState(settings.modelId);
  const [backendUrl, setBackendUrl] = useState(settings.backendUrl || "http://localhost:8000");
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      provider,
      apiKey: apiKey.trim(),
      modelId: modelId.trim(),
      backendUrl: backendUrl.trim(),
    });
    onClose();
  };

  const handleProviderChange = (newProvider: AppSettings["provider"]) => {
    setProvider(newProvider);
    // Suggest default model IDs for each provider
    if (newProvider === "cerebras") {
      setModelId("gemma-4-31b");
    } else if (newProvider === "openrouter") {
      setModelId("google/gemma-4-31b-it:free");
    } else {
      setModelId("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
      {/* Glow highlight */}
      <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none opacity-10 bg-emerald-400 blur-[80px]" />

      <div
        className="relative w-full max-w-md rounded-2xl p-6 space-y-6 animate-float-up"
        style={{
          background: "var(--surface-1)",
          border: "1px solid color-mix(in oklab, var(--emerald-neon) 20%, transparent)",
          boxShadow: "0 20px 50px -15px rgba(0,0,0,0.7), 0 0 2px 1px color-mix(in oklab, var(--emerald-neon) 10%, transparent)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-hairline">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Settings2 size={16} className="text-emerald-400" />
            Model Configuration Settings
          </h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-slate-100 transition p-1 rounded-md hover:bg-slate-800"
            aria-label="Close settings"
          >
            <X size={15} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
          {/* Provider Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
              <Cpu size={12} className="text-emerald-400" />
              API Provider
            </label>
            <select
              value={provider}
              onChange={(e) => handleProviderChange(e.target.value as AppSettings["provider"])}
              className="w-full h-9 rounded-lg bg-surface-2 border border-hairline px-3 text-slate-200 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition"
            >
              <option value="default">Default (Server .env settings)</option>
              <option value="cerebras">Cerebras Cloud (Fastest inference)</option>
              <option value="openrouter">OpenRouter (Free model fallback)</option>
            </select>
            <p className="text-[10px] text-muted-foreground leading-normal mt-1 flex items-start gap-1">
              <Info size={10} className="shrink-0 text-emerald-400/60 mt-0.5" />
              <span>Select "Default" to run server-configured keys, or select a provider below to input your own credentials.</span>
            </p>
          </div>

          {provider !== "default" && (
            <>
              {/* API Key */}
              <div className="space-y-1.5 animate-fade-in">
                <label className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                  <KeyRound size={12} className="text-emerald-400" />
                  API Key
                </label>
                <div className="relative">
                  <input
                    type={showKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    required
                    placeholder={
                      provider === "cerebras" ? "csk-..." : "sk-or-v1-..."
                    }
                    className="w-full h-9 rounded-lg bg-surface-2 border border-hairline pl-3 pr-9 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-slate-200 transition"
                  >
                    {showKey ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Get keys at{" "}
                  <a
                    href={
                      provider === "cerebras"
                        ? "https://cloud.cerebras.ai"
                        : "https://openrouter.ai"
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 underline"
                  >
                    {provider === "cerebras" ? "cloud.cerebras.ai" : "openrouter.ai"}
                  </a>
                </p>
              </div>

              {/* Model ID */}
              <div className="space-y-1.5 animate-fade-in">
                <label className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
                  <Cpu size={12} className="text-emerald-400" />
                  Model ID
                </label>
                <input
                  type="text"
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value)}
                  required
                  placeholder={
                    provider === "cerebras"
                      ? "gemma-4-31b"
                      : "google/gemma-4-31b-it:free"
                  }
                  className="w-full h-9 rounded-lg bg-surface-2 border border-hairline px-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition"
                />
                <p className="text-[10px] text-muted-foreground">
                  Default model for {provider === "cerebras" ? "Cerebras" : "OpenRouter"} is prefilled.
                </p>
              </div>
            </>
          )}

          {/* Backend API URL */}
          <div className="space-y-1.5 pt-2 border-t border-hairline/60">
            <label className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
              <Settings2 size={12} className="text-emerald-400" />
              Backend API Server URL
            </label>
            <input
              type="text"
              value={backendUrl}
              onChange={(e) => setBackendUrl(e.target.value)}
              required
              placeholder="http://localhost:8000"
              className="w-full h-9 rounded-lg bg-surface-2 border border-hairline px-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition"
            />
            <p className="text-[10px] text-muted-foreground">
              Endpoint URL (defaults to localhost:8000). Use local loopback or a custom cloud server.
            </p>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-hairline">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg border border-hairline text-muted-foreground hover:text-slate-200 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg font-bold text-slate-900 transition-all duration-200"
              style={{
                background: "var(--emerald-neon)",
                boxShadow: "0 2px 10px rgba(52,211,153,0.3)",
              }}
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
