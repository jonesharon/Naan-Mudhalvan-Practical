import { useState } from "react";
import { ThemeCustomizer } from "@/components/ThemeCustomizer";
import { ThemePreview } from "@/components/ThemePreview";
import { ThemeProvider } from "@/components/ThemeProvider";

export interface ThemeSettings {
  siteName: string;
  tagline: string;
  logo: string;
  primaryColor: string;
  buttonColor: string;
  fontFamily: string;
  backgroundImage: string;
  isDarkMode: boolean;
  titleFontSize: number;
  headerText: string;
  footerText: string;
  socialLinks: {
    facebook: string;
    twitter: string;
    linkedin: string;
  };
}

const defaultSettings: ThemeSettings = {
  siteName: "Theme Customizer Demo",
  tagline: "WordPress Live Customization",
  logo: "",
  primaryColor: "#3b82f6",
  buttonColor: "#1d4ed8",
  fontFamily: "Roboto",
  backgroundImage: "",
  isDarkMode: false,
  titleFontSize: 48,
  headerText: "Welcome to Our Amazing Website",
  footerText: "© 2024 Theme Customizer Demo. All rights reserved.",
  socialLinks: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com"
  }
};

const Index = () => {
  const [settings, setSettings] = useState<ThemeSettings>(defaultSettings);

  const updateSetting = (key: keyof ThemeSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const updateSocialLink = (platform: keyof ThemeSettings['socialLinks'], url: string) => {
    setSettings(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [platform]: url
      }
    }));
  };

  return (
    <ThemeProvider settings={settings}>
      <div className="min-h-screen bg-background">
        <div className="flex h-screen">
          {/* Customizer Panel */}
          <div className="w-80 border-r border-border bg-card overflow-y-auto">
            <ThemeCustomizer 
              settings={settings}
              updateSetting={updateSetting}
              updateSocialLink={updateSocialLink}
            />
          </div>
          
          {/* Live Preview */}
          <div className="flex-1 overflow-y-auto">
            <ThemePreview settings={settings} />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Index;