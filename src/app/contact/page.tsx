"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import { Calendar, MapPin } from "lucide-react";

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

  <div id="contact-section" data-section="contact-section">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Ready to Travel?"
      description="Phone: +2348162850398. Located at Hamisu Abba Sumaila Plaza, Taroni, Kano State."
      buttons={[
        {
          text: "Chat on WhatsApp",
          href: "https://wa.me/2348162850398",
        },
      ]}
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Visit Us"
      description="We are ready to assist you."
      metrics={[
        {
          id: "c1",
          value: "Mon-Sat",
          title: "Open Hours",
          description: "9:00 AM - 6:00 PM",
          icon: Calendar,
        },
        {
          id: "c2",
          value: "Kano",
          title: "Main Office",
          description: "Taroni Plaza",
          icon: MapPin,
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
