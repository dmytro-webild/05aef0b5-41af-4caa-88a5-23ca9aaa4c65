"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="grid"
        cardStyle="layered-gradient"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Collection",
          id: "products",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="COSMIC LUXE"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Luxury Replicated, Cosmic Quality."
      description="Discover 1:1 premium replicas of top-tier brands including Baccarat, Hellstar, AirPods Max, and Rayban Meta. Fast US shipping."
      buttons={[
        {
          text: "Explore Catalog",
          href: "#products",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=0hsm41"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=o56ytr",
          alt: "Customer portrait",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=tykrk6",
          alt: "Customer portrait",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ed00hj",
          alt: "Customer portrait",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=o7kx4h",
          alt: "Customer portrait",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=bz10xp",
          alt: "Customer portrait",
        },
      ]}
      avatarText="Join 1,000+ satisfied collectors"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "1:1 Quality Assurance",
          description: "Every item is rigorously inspected to ensure perfect parity with original luxury counterparts.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=tdhhur&_wi=1",
          imageAlt: "Quality check symbol",
        },
        {
          title: "Secure US Shipping",
          description: "Fast domestic shipping from US warehouses, arriving within 3-5 business days.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dpksvv&_wi=1",
          imageAlt: "Shipping logistics",
        },
        {
          title: "Complete Sets",
          description: "Items arrive with authentic packaging, receipts, and accessories as noted per vendor.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=niaiu2&_wi=1",
          imageAlt: "Premium packaging",
        },
      ]}
      title="Why Choose Us"
      description="We specialize in high-end 1:1 replicas that deliver authenticity, style, and luxury without the astronomical price tags."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Baccarats Rouge 540",
          price: "Request Price",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=tdhhur&_wi=2",
        },
        {
          id: "p2",
          name: "AirPods Max 1:1",
          price: "Request Price",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dpksvv&_wi=2",
        },
        {
          id: "p3",
          name: "Hellstar Streetwear",
          price: "Request Price",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=niaiu2&_wi=2",
        },
        {
          id: "p4",
          name: "Rayban Meta Gen 2",
          price: "Request Price",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=h4zw40",
        },
        {
          id: "p5",
          name: "Bape Collection",
          price: "Request Price",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=j7vt2x",
        },
        {
          id: "p6",
          name: "Luxury Fragrance Kit",
          price: "Request Price",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=0azrqr",
        },
      ]}
      title="Premium Collection"
      description="Browse our hand-picked selection of luxury replicas."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "1000+",
          title: "Items Delivered",
          items: [
            "Successfully shipped",
            "Happy customers",
            "Global reach",
          ],
        },
        {
          id: "m2",
          value: "4.8/5",
          title: "Customer Rating",
          items: [
            "Top reviews",
            "High satisfaction",
            "Quality focus",
          ],
        },
      ]}
      title="Verified Performance"
      description="Our numbers reflect our commitment to excellence."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alex R.",
          role: "Collector",
          testimonial: "The Baccarats arrived with authentic receipts, totally worth it.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=o56ytr",
        },
        {
          id: "t2",
          name: "Sarah L.",
          role: "Fashionista",
          testimonial: "Amazing Hellstar quality, couldn't tell the difference.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=tykrk6",
        },
        {
          id: "t3",
          name: "Mike J.",
          role: "Tech Enthusiast",
          testimonial: "AirPods Max sound and feel just like the originals. Great store.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ed00hj",
        },
        {
          id: "t4",
          name: "Elena V.",
          role: "Designer",
          testimonial: "Prompt shipping and professional packaging every time.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=o7kx4h",
        },
        {
          id: "t5",
          name: "Chris P.",
          role: "Retailer",
          testimonial: "The Rayban Meta gen 2 are perfect, fully functional.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=bz10xp",
        },
      ]}
      title="Client Experiences"
      description="See what our community thinks about our 1:1 replicas."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "What does 1:1 mean?",
          content: "1:1 refers to high-quality replicas designed to mirror the look, feel, and function of the original luxury products.",
        },
        {
          id: "f2",
          title: "Are these real products?",
          content: "These are 1:1 replicas, not authenticated luxury items. They are carefully curated for their high quality.",
        },
        {
          id: "f3",
          title: "Shipping times?",
          content: "We offer fast 3-5 business day shipping from US-based warehouses.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about our sourcing."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      title="Style Insights"
      description="Stay updated on the latest trends in luxury replicas."
      blogs={[
        {
          id: "b1",
          category: "Fashion",
          title: "Why 1:1 Replicas are Trending",
          excerpt: "The shift in luxury shopping is changing rapidly.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dukaiv",
          authorName: "Admin",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=os10b4",
          date: "Oct 2025",
        },
        {
          id: "b2",
          category: "Tech",
          title: "Spotting Quality Replicas",
          excerpt: "How we determine which vendors get our seal of approval.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=siw917",
          authorName: "Admin",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=l03bq6",
          date: "Sep 2025",
        },
        {
          id: "b3",
          category: "Lifestyle",
          title: "Accessorizing with Luxury",
          excerpt: "Elevate your style without the extreme costs.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=fi4bzn",
          authorName: "Admin",
          authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8ck52q",
          date: "Aug 2025",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get in touch"
      title="Need a Full Catalog?"
      description="Disclaimer: All items are 1:1 replicas for entertainment and personal use. Reach out for the full list of available luxury collections."
      buttons={[
        {
          text: "Request Catalog",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "All Products",
              href: "#products",
            },
            {
              label: "New Arrivals",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Shipping Info",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Disclaimer",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="COSMIC LUXE"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
