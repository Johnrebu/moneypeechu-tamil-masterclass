import React, { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Youtube, Instagram, Send, Calendar, Clock, Globe, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from '@/contexts/AuthContext';
import { UserMenu } from '@/components/navigation/UserMenu';
import { useCreateRegistration, useRegistrations } from '@/hooks/useRegistrations';
import { useForm } from 'react-hook-form';
interface RegistrationFormData {
  full_name: string;
  email: string;
  phone: string;
  investment_experience: 'beginner' | 'intermediate' | 'advanced';
}
const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {
    user,
    loading
  } = useAuth();
  const navigate = useNavigate();
  const createRegistration = useCreateRegistration();
  const {
    data: userRegistrations
  } = useRegistrations();
  const {
    toast
  } = useToast();
  const {
    register,
    handleSubmit,
    formState: {
      errors
    },
    reset,
    setValue
  } = useForm<RegistrationFormData>();
  const isAlreadyRegistered = userRegistrations && userRegistrations.length > 0;
  const handleRegistration = (data: RegistrationFormData) => {
    if (!user) {
      navigate('/auth');
      return;
    }
    createRegistration.mutate(data, {
      onSuccess: () => {
        reset();
      }
    });
  };
  const handleRegisterClick = () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    // Scroll to registration form
    const element = document.getElementById('registration-form');
    element?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="nav-fixed">
        <div className="container-custom">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-primary">MoneyPechu</div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              {loading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              ) : user ? (
                <>
                  <Button
                    className="btn-primary"
                    onClick={handleRegisterClick}
                    disabled={isAlreadyRegistered}
                  >
                    {isAlreadyRegistered
                      ? "Already Registered"
                      : "Register Now"}
                  </Button>
                  <UserMenu />
                </>
              ) : (
                <>
                  <Button
                    className="btn-primary"
                    onClick={() => navigate("/auth")}
                  >
                    Register Now
                  </Button>
                  <Link to="/auth">
                    <Button className="btn-secondary">Sign In</Button>
                  </Link>
                </>
              )}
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
                {loading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
                ) : user ? (
                  <>
                    <Button
                      className="btn-primary w-full"
                      onClick={handleRegisterClick}
                      disabled={isAlreadyRegistered}
                    >
                      {isAlreadyRegistered
                        ? "Already Registered"
                        : "Register Now"}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      className="btn-primary w-full"
                      onClick={() => navigate("/auth")}
                    >
                      Register Now
                    </Button>
                    <Button
                      className="btn-secondary w-full"
                      onClick={() => navigate("/auth")}
                    >
                      Sign In
                    </Button>
                  </>
                )}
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
                  src="https://www.youtube.com/embed/XPwPS4fIMGA?si=kys7tAEUEXmJV7xB"
                  title="MoneyPechu Tamil Business Masterclass Preview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full aspect-video rounded-xl shadow-lg"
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

              <Button
                className="btn-cta w-full lg:w-auto"
                onClick={handleRegisterClick}
                disabled={isAlreadyRegistered}
              >
                {isAlreadyRegistered
                  ? "Already Registered"
                  : "Join Free Masterclass"}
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
              Join thousands of Tamil investors who have transformed their
              financial journey with MoneyPechu. This exclusive masterclass will
              teach you proven strategies to build wealth through smart
              investing and business opportunities - all explained in Tamil for
              better understanding.
            </p>
            <p className="text-lg text-muted-foreground">
              இந்த சிறப்பு பட்டறையில், நீங்கள் பங்குச் சந்தை முதலீடு, செல்வ
              உருவாக்கம், மற்றும் தமிழகத்தின் சிறந்த வணிக வாய்ப்புகள் பற்றி
              அறிந்து கொள்வீர்கள்.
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
              Master these essential skills to accelerate your wealth building
              journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="feature-card text-center">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Stock Market Analysis
              </h3>
              <p className="text-muted-foreground mb-2">
                பங்குச் சந்தை பகுப்பாய்வு
              </p>
              <p className="text-sm text-muted-foreground">
                Learn technical and fundamental analysis techniques to identify
                winning stocks
              </p>
            </div>

            <div className="feature-card text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Wealth Building
              </h3>
              <p className="text-muted-foreground mb-2">செல்வ உருவாக்கம்</p>
              <p className="text-sm text-muted-foreground">
                Discover proven strategies to systematically build long-term
                wealth
              </p>
            </div>

            <div className="feature-card text-center">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Business Opportunities
              </h3>
              <p className="text-muted-foreground mb-2">வணிக வாய்ப்புகள்</p>
              <p className="text-sm text-muted-foreground">
                Explore lucrative business opportunities in Tamil Nadu's growing
                economy
              </p>
            </div>

            <div className="feature-card text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Portfolio Management
              </h3>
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
                    Financial Expert & MoneyPechu Founder
                  </p>
                  <p className="text-muted-foreground mb-6">
                    With 15+ years in financial markets, Anand has helped
                    thousands of Tamil investors achieve their financial goals.
                    His YouTube channel has 364K+ subscribers who trust his
                    practical investment advice and market insights explained in
                    Tamil.
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Youtube className="text-primary" size={20} />
                      <span className="text-sm font-medium">
                        364K+ Subscribers
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">
                        15+ Years Experience
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section id="registration-form" className="section-padding form-gradient">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                {isAlreadyRegistered
                  ? "Registration Confirmed!"
                  : "Reserve Your Free Seat"}
              </h2>
              <p className="text-xl text-white/90">
                {isAlreadyRegistered
                  ? "You are all set for the masterclass!"
                  : "Limited seats available - Register now to secure your spot!"}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              {!user ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-6">
                    Please sign in to register for the masterclass
                  </p>
                  <Button
                    onClick={() => navigate("/auth")}
                    className="btn-primary px-8 py-3 text-lg font-semibold rounded-lg"
                  >
                    Sign In to Register
                  </Button>
                </div>
              ) : isAlreadyRegistered ? (
                <div className="text-center py-8">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="text-6xl mb-4">🎉</div>
                    <h3 className="text-2xl font-bold text-green-800 mb-4">
                      You're All Set!
                    </h3>
                    <p className="text-green-700 mb-2">
                      You have successfully registered for the Tamil Business &
                      Investment Masterclass on September 15, 2025.
                    </p>
                    <p className="text-green-700">
                      Check your email for the joining link and event details.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(handleRegistration)}
                  className="space-y-6"
                >
                  <div>
                    <Label
                      htmlFor="full_name"
                      className="text-sm font-medium text-foreground"
                    >
                      Name / உங்கள் பெயர்
                    </Label>
                    <Input
                      id="full_name"
                      type="text"
                      placeholder="உங்கள் பெயர் (Your Name)"
                      className="form-input mt-2"
                      {...register("full_name", {
                        required: "Name is required",
                      })}
                    />
                    {errors.full_name && (
                      <p className="text-sm text-red-600 mt-1">
                        {errors.full_name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground"
                    >
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="form-input mt-2"
                      defaultValue={user?.email || ""}
                      {...register("email", {
                        required: "Email is required",
                      })}
                    />
                    {errors.email && (
                      <p className="text-sm text-red-600 mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="phone"
                      className="text-sm font-medium text-foreground"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="form-input mt-2"
                      {...register("phone", {
                        required: "Phone number is required",
                      })}
                    />
                    {errors.phone && (
                      <p className="text-sm text-red-600 mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="investment_experience"
                      className="text-sm font-medium text-foreground"
                    >
                      Investment Experience
                    </Label>
                    <Select
                      onValueChange={(value) =>
                        setValue(
                          "investment_experience",
                          value as "beginner" | "intermediate" | "advanced"
                        )
                      }
                    >
                      <SelectTrigger className="form-input mt-2">
                        <SelectValue placeholder="Choose your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">
                          Beginner / புதியவர்
                        </SelectItem>
                        <SelectItem value="intermediate">
                          Intermediate / நடுத்தர
                        </SelectItem>
                        <SelectItem value="advanced">
                          Advanced / மேம்பட்ட
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.investment_experience && (
                      <p className="text-sm text-red-600 mt-1">
                        {errors.investment_experience.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="btn-cta w-full"
                    disabled={createRegistration.isPending}
                  >
                    {createRegistration.isPending
                      ? "Registering..."
                      : "Register for Free"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By registering, you agree to receive updates about the
                    masterclass via email and WhatsApp.
                  </p>
                </form>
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
              <div className="text-2xl font-bold">MoneyPechu</div>
            </div>

            <div className="flex justify-center space-x-6 mb-6">
              <a
                href="https://www.youtube.com/@MoneyPechu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Youtube size={24} />
              </a>
              <a
                href="https://instagram.com/moneypechu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://t.me/moneypechu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Send size={24} />
              </a>
            </div>

            <p className="text-white/80">
              © 2025 MoneyPechu. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Index;