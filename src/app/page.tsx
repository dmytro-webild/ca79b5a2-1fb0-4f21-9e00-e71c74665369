"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import { Clock, Heart, Music, Shield, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSmallSizeMediumTitles"
        background="grid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Waterfront Tavern"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Welcome to Waterfront Tavern"
      description="Your local spot in Khayelitsha. Open every day for good company, great atmosphere, and refreshing drinks."
      testimonials={[
        {
          name: "Local Resident",
          handle: "@khayelitsha",
          testimonial: "The perfect place to relax and meet friends in the neighborhood.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg?_wi=1",
          imageAlt: "warm cozy tavern interior wood",
        },
        {
          name: "Neighborhood Fan",
          handle: "@local",
          testimonial: "Always open, always friendly service. Love this spot!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-citizens-walking-street-with-phones_74855-5066.jpg?_wi=1",
          imageAlt: "tavern storefront exterior local",
        },
        {
          name: "Regular Guest",
          handle: "@regular",
          testimonial: "Great atmosphere and consistently good vibes every day.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg?_wi=2",
          imageAlt: "warm cozy tavern interior wood",
        },
        {
          name: "Happy Customer",
          handle: "@visitor",
          testimonial: "Best tavern in Khayelitsha for a quick drink.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-citizens-walking-street-with-phones_74855-5066.jpg?_wi=2",
          imageAlt: "tavern storefront exterior local",
        },
        {
          name: "Local Patron",
          handle: "@patron",
          testimonial: "Friendly staff, great location, highly recommend.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg?_wi=3",
          imageAlt: "warm cozy tavern interior wood",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg?_wi=4"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/round-table-arrangement-restaurant_23-2147936225.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Join our community of regulars"
      marqueeItems={[
        {
          type: "text",
          text: "Cold Drinks",
        },
        {
          type: "text",
          text: "Friendly Service",
        },
        {
          type: "text",
          text: "Local Vibes",
        },
        {
          type: "text",
          text: "Great Music",
        },
        {
          type: "text",
          text: "Daily Specials",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "About Waterfront Tavern",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/front-view-young-citizens-walking-street-with-phones_74855-5066.jpg",
          alt: "Waterfront Tavern Exterior",
        },
        {
          type: "text",
          content: "Serving the Khayelitsha community with a warm, inviting atmosphere daily. We pride ourselves on being your go-to local meeting place from 11 AM until 11 PM.",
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
      title="Our Impact"
      description="Building a stronger community in Khayelitsha through local connection."
      metrics={[
        {
          id: "1",
          value: "10+",
          title: "Years Served",
          description: "Dedicated to the community.",
          icon: Clock,
        },
        {
          id: "2",
          value: "24/7",
          title: "Service Ethos",
          description: "Always open to you.",
          icon: Heart,
        },
        {
          id: "3",
          value: "500+",
          title: "Happy Guests",
          description: "Local patrons daily.",
          icon: Users,
        },
      ]}
    />
  </div>

  <div id="feature" data-section="feature">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Why Choose Us"
      description="Discover what makes Waterfront Tavern unique in the heart of the city."
      features={[
        {
          icon: Star,
          title: "Local Brews",
          description: "A curated selection of local favorites.",
        },
        {
          icon: Music,
          title: "Live Entertainment",
          description: "Hosting local artists every weekend.",
        },
        {
          icon: Shield,
          title: "Safe Space",
          description: "A secure environment for all.",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Get in Touch"
      description="Located at 28 Kiyane Crescent, Khayelitsha. Call us at +27 (76) 181-3067 for inquiries."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Waterfront Tavern"
      columns={[
        {
          title: "Contact",
          items: [
            {
              label: "+27 (76) 181-3067",
              href: "tel:+27761813067",
            },
            {
              label: "28 Kiyane Crescent, Khayelitsha",
              href: "#",
            },
          ],
        },
        {
          title: "Hours",
          items: [
            {
              label: "Every Day: 11:00 AM – 11:00 PM",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Waterfront Tavern"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
