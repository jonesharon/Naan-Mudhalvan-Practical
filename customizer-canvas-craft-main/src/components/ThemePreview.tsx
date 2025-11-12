import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Facebook, Twitter, Linkedin } from "lucide-react";
import { ThemeSettings } from "@/pages/Index";

interface ThemePreviewProps {
  settings: ThemeSettings;
}

export const ThemePreview = ({ settings }: ThemePreviewProps) => {
  const fontFamilyStyle = {
    fontFamily: settings.fontFamily === 'Roboto' ? "'Roboto', sans-serif" :
                settings.fontFamily === 'Georgia' ? "'Georgia', serif" :
                settings.fontFamily === 'Arial' ? "'Arial', sans-serif" :
                settings.fontFamily === 'Helvetica' ? "'Helvetica', sans-serif" :
                settings.fontFamily === 'Times New Roman' ? "'Times New Roman', serif" :
                'inherit'
  };

  const backgroundStyle = settings.backgroundImage 
    ? { 
        backgroundImage: `url(${settings.backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }
    : {};

  return (
    <div 
      className="min-h-screen bg-background text-foreground transition-all duration-300"
      style={{ ...fontFamilyStyle, ...backgroundStyle }}
    >
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {settings.logo && (
                <img 
                  src={settings.logo} 
                  alt="Logo" 
                  className="w-12 h-12 object-contain rounded-md"
                />
              )}
              <div>
                <h1 
                  className="font-bold text-foreground"
                  style={{ 
                    color: `hsl(var(--theme-primary))`,
                    fontSize: `${Math.max(16, Math.min(24, settings.titleFontSize * 0.5))}px`
                  }}
                >
                  {settings.siteName}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {settings.tagline}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                style={{ 
                  borderColor: `hsl(var(--theme-primary))`,
                  color: `hsl(var(--theme-primary))`
                }}
              >
                About
              </Button>
              <Button 
                style={{ 
                  backgroundColor: `hsl(var(--theme-button))`,
                  color: 'white',
                  border: 'none'
                }}
                className="hover:opacity-90 transition-opacity"
              >
                Contact
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <h1 
            className="font-bold mb-6 text-foreground"
            style={{ 
              fontSize: `${settings.titleFontSize}px`,
              color: `hsl(var(--theme-primary))`
            }}
          >
            {settings.headerText}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the power of live theme customization with WordPress Customizer API. 
            Change colors, fonts, and content in real-time.
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg"
              style={{ 
                backgroundColor: `hsl(var(--theme-button))`,
                color: 'white',
                border: 'none'
              }}
              className="hover:opacity-90 transition-opacity"
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              style={{ 
                borderColor: `hsl(var(--theme-primary))`,
                color: `hsl(var(--theme-primary))`
              }}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-muted/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            WordPress Customizer Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `hsl(var(--theme-primary) / 0.1)` }}
                >
                  <span 
                    className="text-2xl font-bold"
                    style={{ color: `hsl(var(--theme-primary))` }}
                  >
                    1
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Live Preview</h3>
                <p className="text-muted-foreground">
                  See changes instantly without refreshing the page
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `hsl(var(--theme-primary) / 0.1)` }}
                >
                  <span 
                    className="text-2xl font-bold"
                    style={{ color: `hsl(var(--theme-primary))` }}
                  >
                    2
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Easy Branding</h3>
                <p className="text-muted-foreground">
                  Upload logos, change colors, and customize fonts effortlessly
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `hsl(var(--theme-primary) / 0.1)` }}
                >
                  <span 
                    className="text-2xl font-bold"
                    style={{ color: `hsl(var(--theme-primary))` }}
                  >
                    3
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Professional Results</h3>
                <p className="text-muted-foreground">
                  Create beautiful, professional websites without coding
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                Powerful Customization Tools
              </h2>
              <p className="text-muted-foreground mb-6">
                WordPress Customizer provides an intuitive interface for theme customization. 
                Perfect for training sessions and demonstrations.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: `hsl(var(--theme-primary))` }}
                  ></div>
                  Real-time color changes
                </li>
                <li className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: `hsl(var(--theme-primary))` }}
                  ></div>
                  Font family switching
                </li>
                <li className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: `hsl(var(--theme-primary))` }}
                  ></div>
                  Logo and background uploads
                </li>
                <li className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: `hsl(var(--theme-primary))` }}
                  ></div>
                  Dark mode toggle
                </li>
              </ul>
            </div>
            <div className="bg-muted rounded-lg p-8 text-center">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">Live Demonstration</h3>
              <p className="text-muted-foreground">
                Perfect for showcasing WordPress capabilities in training environments
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              Connect With Us
            </h3>
            <div className="flex justify-center gap-4">
              {settings.socialLinks.facebook && (
                <Button 
                  variant="outline" 
                  size="icon"
                  className="rounded-full"
                  style={{ 
                    borderColor: `hsl(var(--theme-primary))`,
                    color: `hsl(var(--theme-primary))`
                  }}
                  onClick={() => window.open(settings.socialLinks.facebook, '_blank')}
                >
                  <Facebook className="w-4 h-4" />
                </Button>
              )}
              {settings.socialLinks.twitter && (
                <Button 
                  variant="outline" 
                  size="icon"
                  className="rounded-full"
                  style={{ 
                    borderColor: `hsl(var(--theme-primary))`,
                    color: `hsl(var(--theme-primary))`
                  }}
                  onClick={() => window.open(settings.socialLinks.twitter, '_blank')}
                >
                  <Twitter className="w-4 h-4" />
                </Button>
              )}
              {settings.socialLinks.linkedin && (
                <Button 
                  variant="outline" 
                  size="icon"
                  className="rounded-full"
                  style={{ 
                    borderColor: `hsl(var(--theme-primary))`,
                    color: `hsl(var(--theme-primary))`
                  }}
                  onClick={() => window.open(settings.socialLinks.linkedin, '_blank')}
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
          
          <div className="text-center border-t border-border pt-8">
            <p className="text-muted-foreground">
              {settings.footerText}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};