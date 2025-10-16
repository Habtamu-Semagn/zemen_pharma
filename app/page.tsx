"use client";
import { useState, useEffect } from "react";
import NavBar from "@/components/NavBar";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import SecurityFeatures from "@/components/SecurityFeatures";
import Pricing from "@/components/Pricing";
export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      setIsOpen(false);
    }
  };
  return (
    <div className="min-h-screen bg-emerald-50 px-4 py-10">
      <NavBar
        isOpen={isOpen}
        scrolled={scrolled}
        setIsOpen={setIsOpen}
        setScrolled={setScrolled}
        handleScrollToSection={handleScrollToSection}
      />
      {/* Hero Section with framer-motion */}
      <Hero handleScrollToSection={handleScrollToSection} />
      {/* Features Section */}
      <Features />

      {/* AI-Powered Solutions Section */}
      <Solutions />

      {/* Security Features Section */}
      <SecurityFeatures />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Benefits Section */}
      <Benefits />

      {/* Pricing Section */}
      <Pricing />

      {/* CTA Section */}
      <CTA />
    </div>
  );
}

function Hero({
  handleScrollToSection,
}: {
  handleScrollToSection: (id: string) => void;
}) {
  return (
    <section
      className="flex flex-col items-center justify-center h-screen text-center"
      id="hero"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-5xl font-extrabold text-emerald-700 mb-4">
          Zemen Pharma
        </h1>
        <h2 className="text-2xl font-semibold text-emerald-900 mb-6">
          End-to-End AI-Powered Pharmacy Management
        </h2>
        <p className="text-lg text-gray-700 mb-8 max-w-2xl">
          Multi-tenant CMS and management system for pharmacies. AI-powered
          insights, real-time dashboards, and seamless medicine search for
          owners, staff, and customers.
        </p>
        <Button onClick={() => handleScrollToSection("features")}>
          Explore Features
        </Button>
      </motion.div>
    </section>
  );
}

function Features() {
  return (
    <section
      id="features"
      className="h-screen flex flex-col justify-center max-w-5xl mx-auto"
    >
      <h3 className="text-2xl font-bold text-emerald-700 mb-12 text-center">
        Who is Zemen Pharma for?
      </h3>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full"
      >
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 2000,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="gap-6">
            {" "}
            {/* adds space between cards */}
            {/* 1. Pharmacy Owners */}
            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
              <Card className="h-full flex flex-col bg-white">
                <CardContent className="text-left p-6">
                  <h3 className="text-xl font-semibold mb-2 text-emerald-900">
                    For Pharmacy Owners
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Zemen Pharma helps you stay in control of your entire
                    operation — from inventory and branch performance to
                    supplier management — all powered by AI-driven dashboards
                    and real-time forecasting.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
            {/* 2. Cashiers & Sales Staff */}
            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
              <Card className="h-full flex flex-col bg-white">
                <CardContent className="text-left p-6">
                  <h3 className="text-xl font-semibold mb-2 text-emerald-900">
                    For Cashiers & Sales Staff
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Process daily transactions effortlessly using our intuitive
                    POS system — complete with support for cash, card, and
                    digital payments, plus automatic receipts and end-of-day
                    reporting.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
            {/* 3. Customers */}
            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
              <Card className="h-full flex flex-col bg-white">
                <CardContent className="text-left p-6">
                  <h3 className="text-xl font-semibold mb-2 text-emerald-900">
                    For Customers
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Customers can easily browse and order medicines online,
                    discover nearby pharmacies, and track deliveries — creating
                    a seamless and accessible healthcare shopping experience.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
            {/* 4. Managers & Executives */}
            <CarouselItem className="md:basis-1/2 lg:basis-1/3">
              <Card className="h-full flex flex-col bg-white">
                <CardContent className="text-left p-6">
                  <h3 className="text-xl font-semibold mb-2 text-emerald-900">
                    For Managers & Executives
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Gain complete business insight through AI-powered analytics
                    that predict stock shortages, identify sales trends, and
                    enhance decision-making across all branches and departments.
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
          </CarouselContent>

          {/* Optional: Navigation arrows */}
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </motion.div>
    </section>
  );
}

function Solutions() {
  return (
    <section
      id="ai-solutions"
      className="md:h-screen flex flex-col justify-center max-w-5xl mx-auto"
    >
      <h3 className="text-2xl font-bold text-emerald-700 mb-12 text-center mt-20">
        AI-Powered Solutions
      </h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Smart Inventory Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              AI predicts stock shortages before they happen and alerts you
              about expiring medicines, ensuring you never run out of essential
              medications.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Intelligent Sales Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Get automated insights on top-selling products, revenue trends,
              and customer preferences to make data-driven business decisions.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Smart Medicine Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Customers can search medicines using text descriptions or even
              images, with intelligent matching to find exactly what they need.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Automated Customer Support
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              AI chatbot helps customers find medicines, locate nearby
              pharmacies, and get instant answers to their questions 24/7.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Real-time Business Dashboards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Monitor your entire pharmacy operation in real-time with
              customizable dashboards that show key performance indicators at a
              glance.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Multi-Branch Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Seamlessly manage multiple pharmacy locations from a single
              platform with centralized control and individual branch insights.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="md:h-screen py-30 flex flex-col justify-center max-w-4xl mx-auto"
    >
      <h3 className="text-2xl font-bold text-emerald-700 mb-12 text-center">
        How Zemen Pharma Works
      </h3>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-emerald-700">1</span>
          </div>
          <h4 className="text-xl font-semibold text-emerald-900 mb-3">
            Setup & Integration
          </h4>
          <p className="text-gray-700">
            Quick setup with your existing pharmacy data. Integrate with your
            suppliers and payment systems seamlessly.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-emerald-700">2</span>
          </div>
          <h4 className="text-xl font-semibold text-emerald-900 mb-3">
            AI Optimization
          </h4>
          <p className="text-gray-700">
            Our AI analyzes your operations and starts providing insights,
            predictions, and automated recommendations.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-emerald-700">3</span>
          </div>
          <h4 className="text-xl font-semibold text-emerald-900 mb-3">
            Grow & Scale
          </h4>
          <p className="text-gray-700">
            Expand your business with confidence using real-time data,
            multi-branch support, and continuous AI improvements.
          </p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section
      id="benefits"
      className="h-screen flex flex-col justify-center max-w-5xl mx-auto"
    >
      <h3 className="text-2xl font-bold text-emerald-700 mb-12 text-center">
        Why Choose Zemen Pharma?
      </h3>
      <div className="grid md:grid-cols-2 gap-8">
        <Card className="bg-white border-l-4 border-l-emerald-500">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Increased Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Automate routine tasks, reduce manual errors, and streamline
              operations across all your pharmacy locations.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-l-4 border-l-emerald-500">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Better Decision Making
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Make informed decisions with AI-powered insights and real-time
              data about your business performance.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-l-4 border-l-emerald-500">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Enhanced Customer Experience
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Provide seamless shopping experiences with online ordering,
              medicine search, and delivery tracking.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-l-4 border-l-emerald-500">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Cost Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Reduce waste with smart inventory management and optimize staffing
              with sales pattern analysis.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section
      id="cta"
      className="h-screen flex flex-col justify-center text-center max-w-2xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-2xl font-bold text-emerald-700 mb-4">
          Ready to Transform Your Pharmacy?
        </h3>
        <p className="text-lg text-gray-700 mb-8">
          Join the future of pharmacy management with Zemen Pharma's AI-powered
          platform. Schedule a demo to see how we can help your business grow.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700"
            onClick={() => (window.location.hash = "#contact")}
          >
            Schedule a Demo
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
          >
            Download Brochure
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
