import React, { useState, useEffect, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import {
  CheckCircle,
  Star,
  Phone,
  MapPin,
  Home as HomeIcon,
  Building2,
  Map,
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Users,
  Award,
  Clock,
  Shield,
  Sparkles,
  Menu,
  X,
  Banknote,
  HeartPulse,
  Briefcase,
  Heart,
  AlertTriangle,
  TrendingDown } from
"lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
"@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger } from
"@/components/ui/accordion";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Consultant Data
const CONSULTANT = {
  name: "Acharya Lavbhushan",
  photo: "https://alb-web-assets.s3.ap-south-1.amazonaws.com/acharyalavbhushan/uploads/profileImage/8eb6bb04-195b-4b6c-8386-15553aa16d90",
  experience: "15+",
  livesTransformed: "20 Lakh+",
  consultations: "30,000+",
  whatsapp: "919876543210" // Placeholder - can be updated
};

// Sticky WhatsApp Button
const WhatsAppButton = () => {
  const handleClick = () => {
    const message = encodeURIComponent("नमस्ते, मुझे Vastu Consultation के बारे में जानकारी चाहिए।");
    window.open(`https://wa.me/${CONSULTANT.whatsapp}?text=${message}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      data-testid="whatsapp-sticky-btn"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl z-50 hover:scale-110 transition-transform animate-bounce-subtle"
      aria-label="Chat on WhatsApp">

      <MessageCircle className="w-7 h-7" />
    </button>);

};

// Navigation Header
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-40 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-3">
            <img
              src={CONSULTANT.photo}
              alt={CONSULTANT.name}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-amber-500" />

            <span className="font-heading font-bold text-lg md:text-xl text-slate-900">
              Acharya Lavbhushan
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('services')} className="text-slate-600 hover:text-amber-600 transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollTo('process')} className="text-slate-600 hover:text-amber-600 transition-colors font-medium">
              Process
            </button>
            <button onClick={() => scrollTo('testimonials')} className="text-slate-600 hover:text-amber-600 transition-colors font-medium">
              Reviews
            </button>
            <button onClick={() => scrollTo('faq')} className="text-slate-600 hover:text-amber-600 transition-colors font-medium">
              FAQ
            </button>
            <Button
              onClick={() => scrollTo('lead-form')}
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 rounded-full"
              data-testid="header-cta-btn">Vastu Check


            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu">

            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen &&
        <nav className="md:hidden py-4 border-t border-slate-100">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollTo('services')} className="text-left py-2 text-slate-600 hover:text-amber-600">
                Services
              </button>
              <button onClick={() => scrollTo('process')} className="text-left py-2 text-slate-600 hover:text-amber-600">
                Process
              </button>
              <button onClick={() => scrollTo('testimonials')} className="text-left py-2 text-slate-600 hover:text-amber-600">
                Reviews
              </button>
              <button onClick={() => scrollTo('faq')} className="text-left py-2 text-slate-600 hover:text-amber-600">
                FAQ
              </button>
              <Button
              onClick={() => scrollTo('lead-form')}
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full mt-2">

                Free Vastu Check
              </Button>
            </div>
          </nav>
        }
      </div>
    </header>);

};

// Hero Section
const HeroSection = () => {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen pt-20 md:pt-0 flex items-center grain-bg overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
          alt="Modern Home"
          className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/85 to-slate-50/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <p className="text-amber-600 font-semibold uppercase tracking-widest text-sm mb-4">
              Scientific Vastu Expert
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Transform Your Home's Energy for
              <span className="text-amber-600"> Health, Wealth</span> & 
              <span className="!text-[#D97706]"> Harmony</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8">
              Align your home or office energy in the right direction. Get prosperity, 
              peace and positive results through Scientific Vastu.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full border border-slate-200">
                <Award className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium">{CONSULTANT.experience} Years Experience</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full border border-slate-200">
                <Users className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium">{CONSULTANT.livesTransformed} Lives Transformed</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full border border-slate-200">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium">Online Consultations</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={scrollToForm}
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-6 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                data-testid="hero-cta-btn">
                Get Vastu Check

                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-semibold py-6 px-8 rounded-full transition-all"
                data-testid="hero-secondary-btn">

                View Services
              </Button>
            </div>
          </div>

          {/* Right - Consultant Photo */}
          <div className="hidden md:flex justify-center animate-fade-in-up delay-200">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-amber-200 to-emerald-200 rounded-3xl blur-2xl opacity-30"></div>
              <img
                src={CONSULTANT.photo}
                alt={CONSULTANT.name}
                className="relative w-80 h-96 object-cover rounded-3xl shadow-2xl border-4 border-white" />

              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) =>
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-900">{CONSULTANT.consultations}+ Consultations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

// Problems Section
const ProblemsSection = () => {
  const problems = [
    { 
      icon: Banknote, 
      title: "Financial Blockages", 
      desc: "Constant money flow issues and unexpected financial obstacles",
      bgImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80"
    },
    { 
      icon: HeartPulse, 
      title: "Health Issues", 
      desc: "Recurring health problems affecting family members",
      bgImage: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&q=80"
    },
    { 
      icon: Briefcase, 
      title: "Career Delays", 
      desc: "No career growth, delayed promotions despite hard work",
      bgImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80"
    },
    { 
      icon: Heart, 
      title: "Marriage Delays", 
      desc: "Delay in marriage or tension in relationships",
      bgImage: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80"
    },
    { 
      icon: AlertTriangle, 
      title: "Stress & Conflicts", 
      desc: "Lack of peace at home, frequent arguments",
      bgImage: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80"
    },
    { 
      icon: TrendingDown, 
      title: "Business Not Growing", 
      desc: "No business results despite putting in effort",
      bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-50 grain-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-amber-600 font-semibold uppercase tracking-[3px] text-sm mb-4">
            Are You Facing These?
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            These Common Problems?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            If you're experiencing any of these issues, your space might be working against you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => {
            const IconComponent = problem.icon;
            return (
              <div
                key={index}
                className="relative bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-amber-200 transition-all duration-300 overflow-hidden"
                data-testid={`problem-card-${index}`}
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 opacity-[0.08] bg-cover bg-center"
                  style={{ backgroundImage: `url(${problem.bgImage})` }}
                />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-5">
                    <IconComponent className="w-7 h-7 text-amber-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-slate-900 mb-2">{problem.title}</h3>
                  <p className="text-slate-600">{problem.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-xl md:text-2xl font-heading font-semibold text-slate-900">
            <ArrowRight className="w-6 h-6 inline mr-2 text-amber-600" />
            Your space may be working <span className="text-red-500">against</span> you.
          </p>
        </div>
      </div>
    </section>
  );
};

// Authority Section
const AuthoritySection = () => {
  const stats = [
  { value: CONSULTANT.experience, label: "Years Experience", suffix: "+" },
  { value: CONSULTANT.livesTransformed, label: "Lives Transformed", suffix: "" },
  { value: CONSULTANT.consultations, label: "Consultations Done", suffix: "+" }];


  return (
    <section className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Stats */}
          <div>
            <p className="text-amber-400 font-semibold uppercase tracking-widest text-sm mb-4">
              Why Choose Us
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
              India's Most Trusted Vastu Expert
            </h2>
            
            <div className="grid grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) =>
              <div key={index} className="text-center md:text-left">
                  <p className="font-heading text-3xl md:text-4xl font-bold text-amber-400">
                    {stat.value}{stat.suffix}
                  </p>
                  <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                <p className="text-slate-300">Celebrity Astrologer - Featured on major TV channels</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                <p className="text-slate-300">Scientific approach with proven remedies</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                <p className="text-slate-300">Online + On-site consultations available worldwide</p>
              </div>
            </div>
          </div>

          {/* Consultant Card */}
          <div className="flex justify-center">
            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 max-w-md">
              <img
                src={CONSULTANT.photo}
                alt={CONSULTANT.name}
                className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-amber-500 object-cover" />

              <h3 className="font-heading text-2xl font-bold text-center mb-2">{CONSULTANT.name}</h3>
              <p className="text-amber-400 text-center mb-4">Astrologer, Numerologist & Vastu Expert</p>
              <p className="text-slate-400 text-center text-sm leading-relaxed">
                Helping families achieve prosperity through the ancient wisdom of Vastu Shastra, 
                combined with modern scientific understanding.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

// Animated Card for Services
const AnimatedServiceCard = ({ children, index, isPopular, isVisible }) => {
  const baseDelay = 0.2 + index * 0.15;
  const scale = isPopular ? 1 : 0.96;
  const translateY = isPopular ? -12 : 0;
  const translateX = index === 0 ? 16 : index === 2 ? -16 : 0;

  return (
    <div
      style={{
        transform: isVisible ?
        `translateY(${translateY}px) translateX(${translateX}px) scale(${scale})` :
        "translateY(40px) scale(0.95)",
        opacity: isVisible ? 1 : 0,
        transition: `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${baseDelay}s`,
        transformOrigin: index === 0 ? "right center" : index === 2 ? "left center" : "center"
      }} className="!bg-[rgba(255,255,255,0)]">

      {children}
    </div>);

};

// Services Section
const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
  {
    name: "Residential Vastu",
    icon: HomeIcon,
    description: "Flat, Villa, Rented house - Online + On-site consultation",
    features: ["Complete energy analysis", "Room-wise corrections", "Remedy report", "30-day follow-up"],
    isPopular: true,
    bgImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80"
  },
  {
    name: "Business / Office Vastu",
    icon: Building2,
    description: "Shops, Offices, Factories - Boost your business growth",
    features: ["Space optimization", "Employee productivity", "Client attraction", "Financial growth tips"],
    isPopular: false,
    bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80"
  },
  {
    name: "Plot Selection",
    icon: Map,
    description: "Pre-construction Vastu for new plots and buildings",
    features: ["Direction analysis", "Shape assessment", "Best orientation", "Construction guidance"],
    isPopular: false,
    bgImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80"
  }];


  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-16 md:py-24"
      style={{ background: "linear-gradient(180deg, #FFFDF7 0%, #FFF9EB 100%)" }}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="text-center mb-14"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease-out 0.1s"
          }}>

          <p className="text-sm font-semibold tracking-[3px] uppercase text-amber-600 mb-3">

          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-base text-gray-500 max-w-lg mx-auto">
            Simple packages designed for your specific needs
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <AnimatedServiceCard
                key={index}
                index={index}
                isPopular={service.isPopular}
                isVisible={isVisible}>

                <div
                  className={`bg-white rounded-2xl p-10 relative flex flex-col min-h-[480px] transition-all duration-300 cursor-default overflow-hidden ${
                  service.isPopular ?
                  'border-[2.5px] border-amber-400 shadow-[0_8px_32px_rgba(245,166,35,0.15),0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(245,166,35,0.22),0_4px_12px_rgba(0,0,0,0.06)]' :
                  'border border-gray-200 shadow-sm hover:shadow-lg'} hover:-translate-y-1`
                  }
                  data-testid={`service-card-${index}`}>

                  {/* Popular Badge - positioned at top-center outside card */}
                  {service.isPopular &&
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full px-5 py-2 shadow-lg">
                      <Star className="w-4 h-4 fill-white text-white" />
                      <span className="text-sm font-semibold text-white">Most Popular</span>
                    </div>
                  }

                  {/* Background Image */}
                  <div 
                    className="absolute inset-0 opacity-[0.06] bg-cover bg-center"
                    style={{ backgroundImage: `url(${service.bgImage})` }}
                  />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col flex-1">
                    {/* Icon */}
                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                      service.isPopular ?
                      'bg-gradient-to-br from-amber-100 to-amber-200' :
                      'bg-gray-100'}`
                      }>

                      <IconComponent
                        className={`w-8 h-8 ${service.isPopular ? 'text-amber-600' : 'text-gray-500'}`}
                        strokeWidth={1.8} />

                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      {service.name}
                    </h3>

                    {/* Description */}
                    <p className="text-base text-gray-500 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="flex-1">
                      <ul className="space-y-4 !py-[15px]">
                        {service.features.map((feature, idx) =>
                        <li key={idx} className="flex items-center text-base !my-[9px] !pt-[6px] !pb-[6px] !gap-[9px] text-gray-700">
                            <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                            service.isPopular ?
                            'bg-gradient-to-br from-amber-400 to-amber-600' :
                            'bg-gray-200'}`
                            }>

                              <CheckCircle
                              className={`w-4 h-4 ${service.isPopular ? 'text-white' : 'text-gray-500'}`}
                              strokeWidth={2.5} />

                            </div>
                            {feature}
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Button */}
                    <button
                      onClick={scrollToForm}
                      className={`w-full py-4 px-6 rounded-full text-base font-semibold mt-8 transition-all duration-300 ${
                      service.isPopular ?
                      'bg-gradient-to-r from-amber-400 to-amber-600 text-white shadow-[0_4px_16px_rgba(230,126,34,0.3)] hover:shadow-[0_6px_24px_rgba(230,126,34,0.4)] hover:-translate-y-0.5' :
                      'bg-transparent text-gray-700 border-2 border-gray-300 hover:border-amber-600 hover:text-amber-600'}`
                      }>

                      Check Eligibility
                    </button>
                  </div>
                </div>
              </AnimatedServiceCard>);

          })}
        </div>
      </div>
    </section>);

};

// Process Section
const ProcessSection = () => {
  const steps = [
  { step: "01", title: "Fill the Form", desc: "Share your basic details and property type" },
  { step: "02", title: "Share Floor Plan", desc: "Send your floor plan or location on WhatsApp" },
  { step: "03", title: "Energy Analysis", desc: "Complete Vastu mapping of your space" },
  { step: "04", title: "Receive Report", desc: "Detailed personalized Vastu correction report" },
  { step: "05", title: "Follow-up Support", desc: "30-day support for implementing remedies" }];


  return (
    <section id="process" className="py-16 md:py-24 bg-slate-50 grain-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-amber-600 font-semibold uppercase tracking-[3px] text-sm mb-4">
            How It Works
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Simple 5-Step Process
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Easy process - Get consultation from home
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-slate-200"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4">
            {steps.map((step, index) =>
            <div key={index} className="relative text-center" data-testid={`process-step-${index}`}>
                <div className="relative z-10 w-12 h-12 md:w-16 md:h-16 bg-amber-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg md:text-xl">
                  {step.step}
                </div>
                <h3 className="font-heading text-lg md:text-xl font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm">{step.desc}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
  {
    name: "Rajesh Sharma",
    location: "Mumbai",
    text: "Business revenue increased by 40% in just 4 months after Vastu corrections. Acharya Ji's guidance was spot on!",
    rating: 5
  },
  {
    name: "Priya Gupta",
    location: "Delhi",
    text: "My son's health improved significantly after implementing the remedies. Forever grateful!",
    rating: 5
  },
  {
    name: "Amit Patel",
    location: "Ahmedabad",
    text: "Marriage got fixed within 8 months of Vastu correction. Thank you Acharya Ji!",
    rating: 5
  },
  {
    name: "Sunita Verma",
    location: "Jaipur",
    text: "Finally peace at home after years of conflicts. The remedies were simple and effective.",
    rating: 5
  }];


  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white grain-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-amber-600 font-semibold uppercase tracking-[3px] text-sm mb-4">
            Real Results
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Client's  Testimonials

          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Real Stories From Real People

          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) =>
          <div
            key={index}
            className="bg-slate-50 p-6 md:p-8 rounded-2xl border-l-4 border-amber-500 relative"
            data-testid={`testimonial-card-${index}`}>

              <div className="quote-icon-bg">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) =>
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                )}
                </div>
                <p className="text-slate-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                    <span className="font-bold text-slate-600">{testimonial.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

// Lead Magnet / Form Section
const LeadFormSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    property_type: '',
    whatsapp: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.city || !formData.property_type || !formData.whatsapp) {
      toast.error("Please fill all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/leads`, formData);
      if (response.data.success) {
        setIsSubmitted(true);
        toast.success("🎉 Thank you! We'll contact you within 24 hours.");
        setFormData({ name: '', city: '', property_type: '', whatsapp: '', message: '' });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="lead-form" className="py-16 md:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <span className="inline-block bg-amber-500/20 text-amber-400 text-sm font-bold px-4 py-2 rounded-full mb-6">Vastu Audit

            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Check Your Home's 
              <span className="text-amber-400">Energy</span>...
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Get your Top 3 Vastu defects identified within 24 hours. No obligation, no cost.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-slate-300">Direction Analysis</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-slate-300">Top 3 Vastu Defects Identified</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-slate-300">Personalized Remedy Suggestions</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100">
            {isSubmitted ?
            <div className="text-center py-8">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-slate-900 mb-2">Thank You!</h3>
                <p className="text-slate-600">We'll contact you within 24 hours on WhatsApp.</p>
              </div> :

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Your Name *
                  </label>
                  <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500 py-3"
                  data-testid="form-name-input"
                  required />

                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    City *
                  </label>
                  <Input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Enter your city"
                  className="w-full bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500 py-3"
                  data-testid="form-city-input"
                  required />

                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Property Type *
                  </label>
                  <select
                  value={formData.property_type}
                  onChange={(e) => setFormData({ ...formData, property_type: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md h-12 px-4 text-sm focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none cursor-pointer"
                  data-testid="form-property-select"
                  required>

                    <option value="">Select property type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial / Office</option>
                    <option value="plot">Plot</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    WhatsApp Number *
                  </label>
                  <Input
                  type="tel"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="w-full bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500 py-3"
                  data-testid="form-whatsapp-input"
                  required />

                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Message (Optional)
                  </label>
                  <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your concerns..."
                  className="w-full bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500"
                  rows={3}
                  data-testid="form-message-input" />

                </div>

                <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                data-testid="form-submit-btn">

                  {isSubmitting ? "Submitting..." : "Get Free Vastu Check"}
                  {!isSubmitting && <ArrowRight className="ml-2 w-5 h-5" />}
                </Button>

                <p className="text-center text-xs text-slate-500">
                  <Shield className="w-4 h-4 inline mr-1" />
                  Your details are 100% confidential
                </p>
              </form>
            }
          </div>
        </div>
      </div>
    </section>);

};

// FAQ Section
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
  {
    question: "Do I need to break walls for Vastu corrections?",
    answer: "No! Most Vastu defects can be corrected without any structural changes. We use remedies like placement corrections, colors, mirrors, and energy balancing techniques."
  },
  {
    question: "Is Vastu consultation expensive?",
    answer: "Our consultations are affordable and designed to give you maximum value. The investment is minimal compared to the positive changes you'll experience in health, wealth, and relationships."
  },
  {
    question: "Can rented homes be corrected?",
    answer: "Absolutely! We provide non-structural remedies that work perfectly for rented properties. Simple changes like furniture placement, colors, and small additions can create big positive shifts."
  },
  {
    question: "Is online Vastu consultation effective?",
    answer: "Yes! With your floor plan and photos, we can accurately analyze your space. Online consultations have helped thousands of families across India and worldwide with excellent results."
  },
  {
    question: "How long before I see results?",
    answer: "Many clients report feeling positive changes within weeks. Major improvements in health, relationships, and finances are typically noticed within 3-6 months of implementing the remedies."
  }];


  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-slate-50 grain-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-amber-600 font-semibold uppercase tracking-[3px] text-sm mb-4">
            Common Questions
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions (FAQs)
          </h2>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) =>
          <div
            key={index}
            data-testid={`faq-item-${index}`}
            className="overflow-hidden">

              {/* Capsule-shaped Question Button */}
              <button
              onClick={() => toggleFaq(index)}
              className={`w-full flex items-center justify-between px-6 md:px-8 py-5 md:py-6 rounded-full transition-all duration-300 ${
              openIndex === index ?
              'bg-amber-500 text-white shadow-lg' :
              'bg-white text-slate-900 hover:bg-amber-50 border border-slate-200 hover:border-amber-300'}`
              }>

                <p className={`font-semibold text-base md:text-lg text-left pr-4 ${openIndex === index ? 'text-white' : 'text-slate-900'}`}>
                  {faq.question}
                </p>
                <div
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                openIndex === index ?
                'bg-white/20 rotate-180' :
                'bg-amber-100'}`
                }>

                  <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                  openIndex === index ? 'text-white' : 'text-amber-600'}`
                  } />

                </div>
              </button>

              {/* Answer Panel */}
              <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
              openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`
              }>

                <div className="px-6 md:px-8 py-5 bg-white mx-4 rounded-b-2xl border-x border-b border-slate-200 shadow-sm">
                  <p className="text-slate-600 leading-relaxed text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

// Scarcity Section
const ScarcitySection = () => {
  const [slotsLeft] = useState(8);

  return (
    <section className="py-12 md:py-16 bg-amber-50 border-y border-amber-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full mb-6">
          <Clock className="w-5 h-5" />
          <span className="font-semibold">Limited Availability</span>
        </div>
        
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
          Only <span className="text-amber-600">{slotsLeft}</span> consultation slots available this month
        </h2>
        <p className="text-slate-600 mb-6 max-w-xl mx-auto">
          To ensure personal attention and quality guidance, we limit our consultations. 
          Book now before slots fill up!
        </p>
        
        <Button
          onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
          size="lg"
          className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-6 px-10 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
          data-testid="scarcity-cta-btn">

          Reserve Your Slot Now
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </section>);

};

// Final CTA Section
const FinalCTASection = () => {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 md:py-24 bg-slate-900 text-white text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Sparkles className="w-12 h-12 text-amber-400 mx-auto mb-6" />
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Your home can either <span className="text-emerald-400">support</span> your destiny or <span className="text-red-400">block</span> it.
        </h2>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          आज ही अपने घर की energy को सही दिशा दें। Let's align your space for success, health, and prosperity.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-6 px-10 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            data-testid="final-cta-btn">

            Book Free Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.open(`https://wa.me/${CONSULTANT.whatsapp}`, "_blank")}
            className="border-2 border-white text-white hover:bg-white hover:text-slate-900 font-semibold py-6 px-10 rounded-full transition-all"
            data-testid="final-whatsapp-btn">

            <MessageCircle className="mr-2 w-5 h-5" />
            WhatsApp Now
          </Button>
        </div>
      </div>
    </section>);

};

// Footer
const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={CONSULTANT.photo}
                alt={CONSULTANT.name}
                className="w-12 h-12 rounded-full border-2 border-amber-500 object-cover" />

              <div>
                <h3 className="font-heading font-bold text-lg">{CONSULTANT.name}</h3>
                <p className="text-slate-400 text-sm">Vastu Expert</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Helping families achieve prosperity through the ancient wisdom of Vastu Shastra, 
              combined with modern scientific understanding.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Residential Vastu</li>
              <li>Business / Office Vastu</li>
              <li>Plot Selection</li>
              <li>Online Consultations</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                <span>WhatsApp Available</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>India + Worldwide (Online)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} {CONSULTANT.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Shield className="w-4 h-4" />
              <span>Your details are 100% confidential</span>
            </div>
          </div>
        </div>
      </div>
    </footer>);

};

// Main Home Component
const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ProblemsSection />
        <AuthoritySection />
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <LeadFormSection />
        <FAQSection />
        <ScarcitySection />
        <FinalCTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>);

};

function App() {
  return (
    <div className="App">
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>);

}

export default App;