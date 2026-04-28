"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import { Clock, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmall"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Services",
          id: "/services",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Vertex Travel"
      button={{
        text: "Apply Now",
        href: "/contact",
      }}
    />
  </div>

  <div id="about-content" data-section="about-content">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Us"
      title="Vertex Travel & Tour"
      description="Vertex Travel & Tour is a trusted travel agency based in Kano, Nigeria, dedicated to helping individuals and families achieve their travel dreams."
      subdescription="We specialize in visa processing, study abroad services, and international travel packages. Our mission is to provide smooth, transparent, and successful travel experiences for our clients."
      icon={Globe}
      imageSrc="http://img.b2bpic.net/free-photo/stressed-angry-business-partners-yelling-each-other-fight_482257-123956.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Our Reach"
      description="Connecting you to the world."
      metrics={[
        {
          id: "a1",
          value: "15+",
          title: "Countries",
          description: "Destinations covered",
          icon: Globe,
        },
        {
          id: "a2",
          value: "10+",
          title: "Years",
          description: "Experience in travel",
          icon: Clock,
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "/about",
            },
            {
              label: "Services",
              href: "/services",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Visa Processing",
              href: "/services",
            },
            {
              label: "Study Abroad",
              href: "/services",
            },
            {
              label: "Tour Packages",
              href: "/services",
            },
          ],
        },
      ]}
      logoText="Vertex Travel & Tour"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
