import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface AISettings {
  maxTokens: number;
  temperature: number;
  responseFormat: "detailed" | "concise" | "bullet-points";
  includeCodeExamples: boolean;
  autoSave: boolean;
}

export interface AppSettings {
  language: string;
  autoScroll: boolean;
  showLineNumbers: boolean;
  enableNotifications: boolean;
  maxHistoryItems: number;
}

export interface Settings {
  ai: AISettings;
  app: AppSettings;
}

const defaultSettings: Settings = {
  ai: {
    maxTokens: 2000,
    temperature: 0.7,
    responseFormat: "detailed",
    includeCodeExamples: true,
    autoSave: true,
  },
  app: {
    language: "en",
    autoScroll: true,
    showLineNumbers: true,
    enableNotifications: true,
    maxHistoryItems: 50,
  },
};

interface SettingsContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const saved = localStorage.getItem("docdigest-settings");
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    localStorage.setItem("docdigest-settings", JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (updates: Partial<Settings>) => {
    setSettings(prev => ({
      ...prev,
      ...updates,
      ai: { ...prev.ai, ...(updates.ai || {}) },
      app: { ...prev.app, ...(updates.app || {}) },
    }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.removeItem("docdigest-settings");
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}