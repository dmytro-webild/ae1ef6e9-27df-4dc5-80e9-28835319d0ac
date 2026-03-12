"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Shield, Zap, Hammer, Cog, Star, Home } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumLarge"
      background="noiseDiagonalGradient"
      cardStyle="gradient-radial"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Rigsby Roofing"
          navItems={[
            { name: "Why Us", id: "why-us" },
            { name: "Services", id: "services" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Process", id: "process" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Get Free Inspection", href: "contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Roofing Done Right — Every Time"
          description="Trusted local roofing built on quality, honesty, and hard work. Owner-supervised projects with fast response times and beautiful results."
          tag="Premium Local Roofing"
          tagIcon={Shield}
          tagAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          buttons={[
            { text: "Get a Free Roof Inspection", href: "contact" },
            { text: "Call Now", href: "tel:+1-800-RIGSBY-1" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/new-brick-house-with-modular-chimney-stone-coated-metal-roof-tile-plastic-windows-rain-gutter_1253-1543.jpg?_wi=1",              imageAlt: "Beautiful new roof on luxury home"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/low-angle-smiley-senior-couple-with-coffee-cups_23-2149455012.jpg?_wi=1",              imageAlt: "Professional roof replacement completed"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-wearing-helmets_23-2149343655.jpg?_wi=1",              imageAlt: "Professional roofing crew at work"
            }
          ]}
          mediaAnimation="slide-up"
        />
      </div>

      <div id="why-us" data-section="why-us">
        <FeatureCardThree
          title="Why Homeowners Choose Rigsby Roofing"
          description="We combine premium craftsmanship with genuine care. Every roof, every project, every detail."
          tag="Our Commitment"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="default"
          features={[
            {
              id: "01",              title: "Owner Supervised Projects",              description: "Tim Rigsby personally oversees every roofing job to ensure the highest standards and attention to detail.",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-wearing-helmets_23-2149343655.jpg?_wi=2",              imageAlt: "Owner supervising roof project"
            },
            {
              id: "02",              title: "Fast Response Times",              description: "Customers never wait long for inspections, repairs, or updates. We prioritize your time and peace of mind.",              imageSrc: "http://img.b2bpic.net/free-photo/new-brick-house-with-modular-chimney-stone-coated-metal-roof-tile-plastic-windows-rain-gutter_1253-1543.jpg?_wi=2",              imageAlt: "Quick professional response"
            },
            {
              id: "03",              title: "High Quality Craftsmanship",              description: "Every roof is built to protect homes and look beautiful. Quality materials and expert installation every time.",              imageSrc: "http://img.b2bpic.net/free-photo/low-angle-smiley-senior-couple-with-coffee-cups_23-2149455012.jpg?_wi=2",              imageAlt: "High quality roof installation"
            },
            {
              id: "04",              title: "Friendly Professional Crew",              description: "Respectful, hardworking team that treats every home with care and maintains the highest standards of professionalism.",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-wearing-helmets_23-2149343655.jpg?_wi=3",              imageAlt: "Professional friendly roofing crew"
            }
          ]}
          animationType="slide-up"
          useInvertedBackground={false}
          gridVariant="four-items-2x2-equal-grid"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Tim Rigsby is the best choice when needing any type of roof work done. His crew is friendly, fast, and the work is top quality. Tim stays on site until the job is finished. I highly recommend Rigsby Roofing for any roofing project."
          rating={5}
          author="Satisfied Homeowner"
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3831.jpg",              alt: "Customer testimonial"
            },
            {
              src: "http://img.b2bpic.net/free-photo/elderly-business-woman-office-isolated_1303-21368.jpg",              alt: "Customer testimonial"
            },
            {
              src: "http://img.b2bpic.net/free-photo/portrait-outdoors-business-man-smiles_23-2148763856.jpg",              alt: "Customer testimonial"
            },
            {
              src: "http://img.b2bpic.net/free-photo/beautiful-classy-woman-blue-suit_1303-22637.jpg",              alt: "Customer testimonial"
            }
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="services" data-section="services">
        <ProductCardThree
          title="Professional Roofing Services"
          description="Complete roofing solutions to protect your home and ensure lasting peace of mind."
          tag="Expert Services"
          tagIcon={Hammer}
          tagAnimation="slide-up"
          textboxLayout="default"
          products={[
            {
              id: "1",              name: "Roof Repair",              price: "Free Inspection",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-wearing-helmets_23-2149343655.jpg?_wi=4",              imageAlt: "Professional roof repair service"
            },
            {
              id: "2",              name: "Roof Replacement",              price: "Custom Quote",              imageSrc: "http://img.b2bpic.net/free-photo/low-angle-smiley-senior-couple-with-coffee-cups_23-2149455012.jpg?_wi=3",              imageAlt: "Complete roof replacement service"
            },
            {
              id: "3",              name: "Roof Inspections",              price: "Free Estimate",              imageSrc: "http://img.b2bpic.net/free-photo/new-brick-house-with-modular-chimney-stone-coated-metal-roof-tile-plastic-windows-rain-gutter_1253-1543.jpg?_wi=3",              imageAlt: "Professional roof inspection"
            },
            {
              id: "4",              name: "Storm Damage Repair",              price: "Emergency Service",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-roof-house-made-wooden-tiles_169016-24747.jpg",              imageAlt: "Storm damage repair service"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="process" data-section="process">
        <FeatureCardThree
          title="Our Simple, Professional Roofing Process"
          description="From consultation to completion, we ensure transparency and quality at every step."
          tag="Our Process"
          tagIcon={Cog}
          tagAnimation="slide-up"
          textboxLayout="default"
          features={[
            {
              id: "1",              title: "Free Roof Inspection",              description: "We thoroughly assess your roof's condition and discuss all options with complete honesty.",              imageSrc: "http://img.b2bpic.net/free-photo/new-brick-house-with-modular-chimney-stone-coated-metal-roof-tile-plastic-windows-rain-gutter_1253-1543.jpg?_wi=4",              imageAlt: "Professional roof inspection"
            },
            {
              id: "2",              title: "Clear Honest Estimate",              description: "Transparent pricing with no surprises. We explain exactly what needs to be done and why.",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-wearing-helmets_23-2149343655.jpg?_wi=5",              imageAlt: "Detailed estimate discussion"
            },
            {
              id: "3",              title: "Fast Professional Installation",              description: "Our skilled crew works efficiently while maintaining the highest quality standards on every project.",              imageSrc: "http://img.b2bpic.net/free-photo/low-angle-smiley-senior-couple-with-coffee-cups_23-2149455012.jpg?_wi=4",              imageAlt: "Professional installation in progress"
            },
            {
              id: "4",              title: "Final Inspection & Cleanup",              description: "We inspect every detail of the work and leave your property spotless and perfectly finished.",              imageSrc: "http://img.b2bpic.net/free-photo/low-angle-smiley-senior-couple-with-coffee-cups_23-2149455012.jpg?_wi=5",              imageAlt: "Final roof inspection"
            }
          ]}
          animationType="slide-up"
          useInvertedBackground={true}
          gridVariant="four-items-2x2-equal-grid"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Rigsby Roofing by the Numbers"
          description="Proven excellence in residential roofing with trusted results."
          tag="Our Impact"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          metrics={[
            {
              id: "1",              value: "500+",              description: "Roofs Successfully Completed"
            },
            {
              id: "2",              value: "4.9★",              description: "Average Customer Rating"
            },
            {
              id: "3",              value: "20+",              description: "Years of Excellence"
            },
            {
              id: "4",              value: "100%",              description: "Customer Satisfaction"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Protect Your Home"
          tagIcon={Home}
          tagAnimation="slide-up"
          title="Protect Your Home With a Roof You Can Trust"
          description="Schedule your free roof inspection today. Limited availability for inspections this week."
          buttons={[
            { text: "Get My Free Roof Inspection", href: "tel:+1-800-RIGSBY-1" },
            { text: "Request a Quote", href: "#" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Rigsby Roofing"
          copyrightText="© 2025 Rigsby Roofing | Quality Roofing. Honest Work. Done Right."
          columns={[
            {
              title: "Services",              items: [
                { label: "Roof Repair", href: "#services" },
                { label: "Roof Replacement", href: "#services" },
                { label: "Inspections", href: "#services" },
                { label: "Storm Damage", href: "#services" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#why-us" },
                { label: "Our Process", href: "#process" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Call Us", href: "tel:+1-800-RIGSBY-1" },
                { label: "Email", href: "mailto:info@rigsby-roofing.com" },
                { label: "Service Area", href: "#" },
                { label: "Emergency Service", href: "tel:+1-800-RIGSBY-1" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
