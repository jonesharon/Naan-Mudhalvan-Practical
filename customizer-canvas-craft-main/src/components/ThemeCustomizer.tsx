import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Upload, Palette, Type, Image, Moon, Settings, ExternalLink } from "lucide-react";
import { ThemeSettings } from "@/pages/Index";

interface ThemeCustomizerProps {
  settings: ThemeSettings;
  updateSetting: (key: keyof ThemeSettings, value: any) => void;
  updateSocialLink: (platform: keyof ThemeSettings['socialLinks'], url: string) => void;
}

export const ThemeCustomizer = ({ settings, updateSetting, updateSocialLink }: ThemeCustomizerProps) => {
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'backgroundImage') => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        updateSetting(type, result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-foreground">WordPress Customizer</h1>
        <p className="text-sm text-muted-foreground mt-1">Live Theme Demo</p>
      </div>

      {/* Site Identity */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Site Identity
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="siteName">Site Title</Label>
            <Input
              id="siteName"
              value={settings.siteName}
              onChange={(e) => updateSetting('siteName', e.target.value)}
              placeholder="Enter site name"
            />
          </div>
          
          <div>
            <Label htmlFor="tagline">Tagline</Label>
            <Input
              id="tagline"
              value={settings.tagline}
              onChange={(e) => updateSetting('tagline', e.target.value)}
              placeholder="Enter tagline"
            />
          </div>

          <div>
            <Label htmlFor="logo">Logo Upload</Label>
            <div className="flex items-center gap-2">
              <Input
                id="logo"
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, 'logo')}
                className="hidden"
              />
              <Button
                variant="outline"
                onClick={() => document.getElementById('logo')?.click()}
                className="w-full"
              >
                <Upload className="w-4 h-4 mr-2" />
                {settings.logo ? 'Change Logo' : 'Upload Logo'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Colors */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Colors
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="primaryColor">Primary Color</Label>
            <div className="flex items-center gap-2">
              <Input
                id="primaryColor"
                type="color"
                value={settings.primaryColor}
                onChange={(e) => updateSetting('primaryColor', e.target.value)}
                className="w-16 h-10 rounded-md border cursor-pointer"
              />
              <Input
                value={settings.primaryColor}
                onChange={(e) => updateSetting('primaryColor', e.target.value)}
                placeholder="#3b82f6"
                className="flex-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="buttonColor">Button Color</Label>
            <div className="flex items-center gap-2">
              <Input
                id="buttonColor"
                type="color"
                value={settings.buttonColor}
                onChange={(e) => updateSetting('buttonColor', e.target.value)}
                className="w-16 h-10 rounded-md border cursor-pointer"
              />
              <Input
                value={settings.buttonColor}
                onChange={(e) => updateSetting('buttonColor', e.target.value)}
                placeholder="#1d4ed8"
                className="flex-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Typography */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Type className="w-5 h-5" />
            Typography
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="fontFamily">Font Family</Label>
            <Select value={settings.fontFamily} onValueChange={(value) => updateSetting('fontFamily', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Roboto">Roboto</SelectItem>
                <SelectItem value="Georgia">Georgia</SelectItem>
                <SelectItem value="Arial">Arial</SelectItem>
                <SelectItem value="Helvetica">Helvetica</SelectItem>
                <SelectItem value="Times New Roman">Times New Roman</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="titleFontSize">Title Font Size: {settings.titleFontSize}px</Label>
            <Slider
              value={[settings.titleFontSize]}
              onValueChange={(value) => updateSetting('titleFontSize', value[0])}
              min={24}
              max={72}
              step={2}
              className="mt-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Content</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="headerText">Header Text</Label>
            <Input
              id="headerText"
              value={settings.headerText}
              onChange={(e) => updateSetting('headerText', e.target.value)}
              placeholder="Enter header text"
            />
          </div>

          <div>
            <Label htmlFor="footerText">Footer Text</Label>
            <Textarea
              id="footerText"
              value={settings.footerText}
              onChange={(e) => updateSetting('footerText', e.target.value)}
              placeholder="Enter footer text"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Background */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Image className="w-5 h-5" />
            Background
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="backgroundImage">Background Image</Label>
            <div className="flex items-center gap-2">
              <Input
                id="backgroundImage"
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, 'backgroundImage')}
                className="hidden"
              />
              <Button
                variant="outline"
                onClick={() => document.getElementById('backgroundImage')?.click()}
                className="w-full"
              >
                <Upload className="w-4 h-4 mr-2" />
                {settings.backgroundImage ? 'Change Background' : 'Upload Background'}
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="darkMode" className="flex items-center gap-2">
              <Moon className="w-4 h-4" />
              Dark Mode
            </Label>
            <Switch
              id="darkMode"
              checked={settings.isDarkMode}
              onCheckedChange={(checked) => updateSetting('isDarkMode', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Social Media */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <ExternalLink className="w-5 h-5" />
            Social Media
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="facebook">Facebook URL</Label>
            <Input
              id="facebook"
              value={settings.socialLinks.facebook}
              onChange={(e) => updateSocialLink('facebook', e.target.value)}
              placeholder="https://facebook.com/yourpage"
            />
          </div>

          <div>
            <Label htmlFor="twitter">Twitter URL</Label>
            <Input
              id="twitter"
              value={settings.socialLinks.twitter}
              onChange={(e) => updateSocialLink('twitter', e.target.value)}
              placeholder="https://twitter.com/youraccount"
            />
          </div>

          <div>
            <Label htmlFor="linkedin">LinkedIn URL</Label>
            <Input
              id="linkedin"
              value={settings.socialLinks.linkedin}
              onChange={(e) => updateSocialLink('linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};