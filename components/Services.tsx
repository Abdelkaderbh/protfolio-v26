"use client";

import React from "react";
import {
  IconAdjustmentsBolt,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
} from "@tabler/icons-react";
import { Feature } from "./ui/features";

const Services = () => {
  const features = [
    {
      title: "Full Stack Web Development",
      description:
        "Building responsive and modern web applications with both frontend and backend expertise.",
      icon: <IconTerminal2 />,
    },
    {
      title: "API Creation & Integration",
      description:
        "Designing secure and scalable RESTful APIs, tailored to your business needs.",
      icon: <IconRouteAltLeft />,
    },
    {
      title: "WordPress Development",
      description:
        "Custom WordPress themes, plugins, and website optimization for seamless performance.",
      icon: <IconCloud />,
    },
    {
      title: "Bug Fixing & Optimization",
      description:
        "Troubleshooting and enhancing websites or apps to ensure smooth functionality.",
      icon: <IconAdjustmentsBolt />,
    },
    {
      title: "Clear & Quick Communication",
      description:
        "I keep you updated at every stage of the project, ensuring full transparency.",
      icon: <IconEaseInOut />,
    },
    {
      title: "Unlimited Demonstrations",
      description:
        "Regular demos and revisions until the product matches your vision.",
      icon: <IconCurrencyDollar />,
    },
    {
      title: "Post-Delivery Support",
      description:
        "Ongoing assistance and maintenance to keep your product running flawlessly.",
      icon: <IconHelp />,
    },
    {
      title: "Client-Centric Approach",
      description:
        "Your satisfaction is my priority — I adapt to your goals and provide long-term value.",
      icon: <IconHeart />,
    },
  ];

  return (
    <section id="services" className="w-full px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 text-center sm:mb-8">
          <p className="section-kicker">What I can do</p>
          <h2 className="section-heading">Crafted to move your ideas forward.</h2>
          <p className="section-description">
            A thoughtful mix of engineering, design sensibility, and dependable
            delivery — tailored to your project.
          </p>
        </div>
        <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <Feature key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
