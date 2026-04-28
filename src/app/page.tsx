"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { CheckCircle, GraduationCap, MapPin, Shield, ThumbsUp } from "lucide-react";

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

  <div id="home-hero" data-section="home-hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Travel the World Without Stress"
      description="We help you secure visas, study abroad, and explore top destinations like Canada, UK, UAE, and Europe—fast, reliable, and hassle-free."
      buttons={[
        {
          text: "Apply Now",
          href: "/contact",
        },
        {
          text: "Chat on WhatsApp",
          href: "https://wa.me/2348162850398",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-luxurious-hotel-interior-space_23-2150683467.jpg?_wi=1",
          imageAlt: "Luxury office",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-aerial-view-beach-sea-with-coconut-palm-tree_74190-2204.jpg?_wi=1",
          imageAlt: "Beach resort",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-working-as-travel-agent_23-2150433364.jpg?_wi=1",
          imageAlt: "Travel visa",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Visa Processing",
          description: "Fast and reliable visa assistance for multiple countries.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/holiday-canceled-due-covid19_23-2148570676.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/visa-application-form-laptop_23-2149117780.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/view-luxurious-hotel-interior-space_23-2150683467.jpg?_wi=2",
          imageAlt: "passport visa stamps",
        },
        {
          title: "Study Abroad",
          description: "Admission + visa support for students worldwide.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-asian-student-university-campus-with-laptop_231208-1862.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/man-woman-students-together_23-2147657194.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-aerial-view-beach-sea-with-coconut-palm-tree_74190-2204.jpg?_wi=2",
          imageAlt: "passport visa stamps",
        },
        {
          title: "Tour Packages",
          description: "Luxury and budget travel packages.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/full-shot-women-looking-sea_23-2148687074.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/back-view-traveller-walking-down-bridge_23-2148588541.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-working-as-travel-agent_23-2150433364.jpg?_wi=2",
          imageAlt: "passport visa stamps",
        },
        {
          title: "Travel Consultation",
          description: "Expert guidance for your journey.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/laptop-notebook-wood-table_23-2148255950.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/travel-agent-offering-trip-planning-clients_23-2149079444.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/skilled-leader-meeting-strategizing-with-stakeholders-discuss-ideas_482257-118713.jpg?_wi=1",
          imageAlt: "passport visa stamps",
        },
      ]}
      showStepNumbers={true}
      title="Our Services"
      description="Premium travel solutions for every need."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Expertise"
      title="Why Choose Vertex Travel & Tour?"
      description="At Vertex Travel & Tour, we make international travel simple, secure, and successful."
      subdescription="Trusted service, fast processing, and high success rates."
      icon={Shield}
      imageSrc="http://img.b2bpic.net/free-photo/skilled-leader-meeting-strategizing-with-stakeholders-discuss-ideas_482257-118713.jpg?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Aisha M.",
          role: "Traveler",
          testimonial: "Vertex helped me get my visa to Canada without stress. Highly recommended!",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-girl-traveler-has-exploration-trip-wears-rucksack-stands-beside-stream-smiles-broadly_273609-25973.jpg",
        },
        {
          id: "2",
          name: "Musa S.",
          role: "Traveler",
          testimonial: "Very professional and fast service. I traveled to Dubai smoothly.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-happy-female-student-woman-sits-bench-with-backpack-phone-pointing-finger_1258-206019.jpg",
        },
        {
          id: "3",
          name: "Amara K.",
          role: "Student",
          testimonial: "Admission process was seamless, thank you Vertex team!",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-stylish-woman-writing-notebook_23-2148777591.jpg",
        },
        {
          id: "4",
          name: "John D.",
          role: "Tourist",
          testimonial: "Great tour packages, very luxury and affordable.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-asian-happy-woman-blogger-tourist-silk-suit-scarf-sunglasses-vacation-travel-around-thailand-asian-boat-khao-sok-national-park_343596-1133.jpg",
        },
        {
          id: "5",
          name: "Sarah P.",
          role: "Client",
          testimonial: "Expert guidance every step of the way.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-sitting-back-car-talking-phone_1303-20471.jpg",
        },
      ]}
      title="Client Testimonials"
      description="Hear from our successful travelers."
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Our Impact"
      description="Helping thousands of travelers reach their destinations."
      tag="Milestones"
      metrics={[
        {
          id: "m1",
          value: "500+",
          title: "Visas Approved",
          description: "Successful visa applications",
          icon: CheckCircle,
        },
        {
          id: "m2",
          value: "200+",
          title: "Students Placed",
          description: "Successfully enrolled globally",
          icon: GraduationCap,
        },
        {
          id: "m3",
          value: "100+",
          title: "Tours Planned",
          description: "Customized luxury journeys",
          icon: MapPin,
        },
        {
          id: "m4",
          value: "98%",
          title: "Success Rate",
          description: "High client satisfaction rate",
          icon: ThumbsUp,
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
