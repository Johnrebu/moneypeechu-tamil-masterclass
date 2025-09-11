import React, { useState } from "react";
import { Menu, X, Youtube, Instagram, Send, Calendar, Clock, Globe, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({
      title: "Registration Successful! 🎉",
      description: "நீங்கள் வெற்றிகரமாக பதிவு செய்யப்பட்டுள்ளீர்கள். விரைவில் தொடர்பு கொள்வோம்!",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="nav-fixed">
        <div className="container-custom">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-primary">MoneyPeechu</div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <Button className="btn-primary">Register Now</Button>
              <Button className="btn-secondary">Contact Us</Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <div className="space-y-3">
                <Button className="btn-primary w-full">Register Now</Button>
                <Button className="btn-secondary w-full">Contact Us</Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient section-padding pt-32">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Video Container */}
            <div className="animate-fade-in">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="MoneyPeechu Tamil Business Masterclass Preview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

            {/* Event Details */}
            <div className="animate-fade-in-up">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Tamil Business & Investment Masterclass
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                தமிழில் வணிகம் மற்றும் முதலீட்டு உத்திகள்
              </p>

              <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50 mb-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <Calendar className="text-primary" size={24} />
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-semibold">September 15, 2025</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="text-primary" size={24} />
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-semibold">6:00 PM IST</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="text-primary" size={24} />
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-semibold">2 Hours</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Globe className="text-primary" size={24} />
                    <div>
                      <p className="text-sm text-muted-foreground">Language</p>
                      <p className="font-semibold">Tamil</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-secondary rounded-lg">
                  <p className="text-center font-semibold text-secondary-foreground">
                    📍 Live Online Session - Join from Anywhere
                  </p>
                </div>
              </div>

              <Button className="btn-cta w-full lg:w-auto">
                Join Free Masterclass
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Masterclass Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              About this Masterclass
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Join thousands of Tamil investors who have transformed their financial journey with MoneyPeechu. 
              This exclusive masterclass will teach you proven strategies to build wealth through smart investing 
              and business opportunities - all explained in Tamil for better understanding.
            </p>
            <p className="text-lg text-muted-foreground">
              இந்த சிறப்பு பட்டறையில், நீங்கள் பங்குச் சந்தை முதலீடு, செல்வ உருவாக்கம், மற்றும் 
              தமிழகத்தின் சிறந்த வணிக வாய்ப்புகள் பற்றி அறிந்து கொள்வீர்கள்.
            </p>
          </div>
        </div>
      </section>

      {/* Learning Outcomes Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              What You Will Learn From This Session
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Master these essential skills to accelerate your wealth building journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="feature-card text-center">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Stock Market Analysis</h3>
              <p className="text-muted-foreground mb-2">பங்குச் சந்தை பகுப்பாய்வு</p>
              <p className="text-sm text-muted-foreground">
                Learn technical and fundamental analysis techniques to identify winning stocks
              </p>
            </div>

            <div className="feature-card text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Wealth Building</h3>
              <p className="text-muted-foreground mb-2">செல்வ உருவாக்கம்</p>
              <p className="text-sm text-muted-foreground">
                Discover proven strategies to systematically build long-term wealth
              </p>
            </div>

            <div className="feature-card text-center">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Business Opportunities</h3>
              <p className="text-muted-foreground mb-2">வணிக வாய்ப்புகள்</p>
              <p className="text-sm text-muted-foreground">
                Explore lucrative business opportunities in Tamil Nadu's growing economy
              </p>
            </div>

            <div className="feature-card text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-foreground mb-3">Portfolio Management</h3>
              <p className="text-muted-foreground mb-2">முதலீட்டு மேலாண்மை</p>
              <p className="text-sm text-muted-foreground">
                Learn to create and manage a diversified investment portfolio
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Speaker Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Meet Your Instructor
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="speaker-card">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="text-center lg:text-left">
                  <div className="w-48 h-48 bg-gradient-to-br from-primary/20 to-primary/40 rounded-full mx-auto lg:mx-0 mb-6 flex items-center justify-center">
                    <span className="text-6xl">👨‍💼</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                    Anand Srinivasan
                  </h3>
                  <p className="text-lg text-primary font-semibold mb-4">
                    Financial Expert & MoneyPeechu Founder
                  </p>
                  <p className="text-muted-foreground mb-6">
                    With 15+ years in financial markets, Anand has helped thousands of Tamil investors 
                    achieve their financial goals. His YouTube channel has 364K+ subscribers who trust 
                    his practical investment advice and market insights explained in Tamil.
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Youtube className="text-primary" size={20} />
                      <span className="text-sm font-medium">364K+ Subscribers</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">15+ Years Experience</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="section-padding form-gradient">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Reserve Your Free Seat
              </h2>
              <p className="text-xl text-white/90">
                Limited seats available - Register now to secure your spot!
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              {!isSubmitted ? (
                <form onSubmit={handleRegistration} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-foreground">
                      Name / உங்கள் பெயர்
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="உங்கள் பெயர் (Your Name)"
                      className="form-input mt-2"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="form-input mt-2"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="form-input mt-2"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="experience" className="text-sm font-medium text-foreground">
                      Investment Experience
                    </Label>
                    <Select required>
                      <SelectTrigger className="form-input mt-2">
                        <SelectValue placeholder="Choose your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner / புதியவர்</SelectItem>
                        <SelectItem value="intermediate">Intermediate / நடுத்தர</SelectItem>
                        <SelectItem value="advanced">Advanced / மேம்பட்ட</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" className="btn-cta w-full">
                    Register for Free
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By registering, you agree to receive updates about the masterclass via email and WhatsApp.
                  </p>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-6">🎉</div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Registration Successful!
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    வணக்கம்! நீங்கள் வெற்றிகரமாக பதிவு செய்யப்பட்டுள்ளீர்கள். 
                    விரைவில் எங்கள் அணி உங்களை தொடர்பு கொள்ளும்.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Please check your email for joining instructions and WhatsApp for updates.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-white py-12">
        <div className="container-custom">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-2 mb-6">
              <div className="text-2xl font-bold">MoneyPeechu</div>
            </div>
            
            <div className="flex justify-center space-x-6 mb-6">
              <a href="#" className="hover:text-primary transition-colors">
                <Youtube size={24} />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Send size={24} />
              </a>
            </div>
            
            <p className="text-white/80">
              © 2025 MoneyPeechu. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;