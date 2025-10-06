import { useState } from "react";
import { Settings, Palette, Bot, Globe, Bell, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/contexts/theme-context";
import { useSettings } from "@/contexts/settings-context";
import { useToast } from "@/hooks/use-toast";

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const { theme, setTheme } = useTheme();
  const { settings, updateSettings, resetSettings } = useSettings();
  const { toast } = useToast();
  const [isResetting, setIsResetting] = useState(false);

  const handleReset = async () => {
    setIsResetting(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate async operation
    resetSettings();
    setTheme("system");
    setIsResetting(false);
    toast({
      title: "Settings Reset",
      description: "All settings have been restored to their default values.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </DialogTitle>
          <DialogDescription>
            Configure your DocDigest experience and AI preferences.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="appearance" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="appearance" className="flex items-center space-x-2">
              <Palette className="h-4 w-4" />
              <span>Appearance</span>
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex items-center space-x-2">
              <Bot className="h-4 w-4" />
              <span>AI Settings</span>
            </TabsTrigger>
            <TabsTrigger value="general" className="flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <span>General</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center space-x-2">
              <Bell className="h-4 w-4" />
              <span>Notifications</span>
            </TabsTrigger>
          </TabsList>

          {/* Appearance Tab */}
          <TabsContent value="appearance" className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label className="text-base font-semibold">Theme</Label>
                <p className="text-sm text-muted-foreground mb-3">
                  Choose how DocDigest looks and feels.
                </p>
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Show Line Numbers</Label>
                  <p className="text-sm text-muted-foreground">
                    Display line numbers in code blocks
                  </p>
                </div>
                <Switch
                  checked={settings.app.showLineNumbers}
                  onCheckedChange={(checked) =>
                    updateSettings({ app: { ...settings.app, showLineNumbers: checked } })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Auto Scroll</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically scroll to new content
                  </p>
                </div>
                <Switch
                  checked={settings.app.autoScroll}
                  onCheckedChange={(checked) =>
                    updateSettings({ app: { ...settings.app, autoScroll: checked } })
                  }
                />
              </div>
            </div>
          </TabsContent>

          {/* AI Settings Tab */}
          <TabsContent value="ai" className="space-y-6">
            <div className="space-y-6">
              <div>
                <Label className="text-base font-semibold">Response Format</Label>
                <p className="text-sm text-muted-foreground mb-3">
                  Choose how AI responses are formatted.
                </p>
                <Select
                  value={settings.ai.responseFormat}
                  onValueChange={(value) =>
                    updateSettings({ ai: { ...settings.ai, responseFormat: value as any } })
                  }
                >
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="concise">Concise</SelectItem>
                    <SelectItem value="bullet-points">Bullet Points</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="text-base font-semibold">Creativity Level</Label>
                <p className="text-sm text-muted-foreground">
                  Temperature: {settings.ai.temperature}
                </p>
                <Slider
                  value={[settings.ai.temperature]}
                  onValueChange={([value]) =>
                    updateSettings({ ai: { ...settings.ai, temperature: value } })
                  }
                  min={0}
                  max={1}
                  step={0.1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Conservative</span>
                  <span>Creative</span>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">Max Response Length</Label>
                <p className="text-sm text-muted-foreground">
                  Tokens: {settings.ai.maxTokens}
                </p>
                <Slider
                  value={[settings.ai.maxTokens]}
                  onValueChange={([value]) =>
                    updateSettings({ ai: { ...settings.ai, maxTokens: value } })
                  }
                  min={500}
                  max={4000}
                  step={100}
                  className="w-full"
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Include Code Examples</Label>
                  <p className="text-sm text-muted-foreground">
                    AI will provide code examples when relevant
                  </p>
                </div>
                <Switch
                  checked={settings.ai.includeCodeExamples}
                  onCheckedChange={(checked) =>
                    updateSettings({ ai: { ...settings.ai, includeCodeExamples: checked } })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Auto Save</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically save conversations
                  </p>
                </div>
                <Switch
                  checked={settings.ai.autoSave}
                  onCheckedChange={(checked) =>
                    updateSettings({ ai: { ...settings.ai, autoSave: checked } })
                  }
                />
              </div>
            </div>
          </TabsContent>

          {/* General Tab */}
          <TabsContent value="general" className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label className="text-base font-semibold">Language</Label>
                <p className="text-sm text-muted-foreground mb-3">
                  Choose your preferred language.
                </p>
                <Select
                  value={settings.app.language}
                  onValueChange={(value) =>
                    updateSettings({ app: { ...settings.app, language: value } })
                  }
                >
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="ja">日本語</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="text-base font-semibold">History Items</Label>
                <p className="text-sm text-muted-foreground">
                  Maximum number of items to keep in history: {settings.app.maxHistoryItems}
                </p>
                <Slider
                  value={[settings.app.maxHistoryItems]}
                  onValueChange={([value]) =>
                    updateSettings({ app: { ...settings.app, maxHistoryItems: value } })
                  }
                  min={10}
                  max={100}
                  step={5}
                  className="w-full"
                />
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Enable Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive notifications for important events
                  </p>
                </div>
                <Switch
                  checked={settings.app.enableNotifications}
                  onCheckedChange={(checked) =>
                    updateSettings({ app: { ...settings.app, enableNotifications: checked } })
                  }
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <Separator />

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleReset}
            disabled={isResetting}
            className="flex items-center space-x-2"
          >
            <RotateCcw className={`h-4 w-4 ${isResetting ? 'animate-spin' : ''}`} />
            <span>Reset to Defaults</span>
          </Button>
          <Button onClick={() => onOpenChange(false)}>Done</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}