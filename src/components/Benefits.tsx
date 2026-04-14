"use client";

import React from "react";

interface Benefit {
  icon: (
    props: React.SVGProps<SVGSVGElement> & {
      "aria-hidden"?: boolean | "true" | "false";
    }
  ) => React.JSX.Element;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: (props) => (
      <svg
        {...props}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    title: "Supports Heart Health",
    description:
      "Formulated with herbs known for their cardiovascular supportive properties to help maintain a healthy heart.",
  },
  {
    icon: (props) => (
      <svg
        {...props}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "100% Natural Formula",
    description:
      "Made with carefully selected herbal ingredients, free from artificial additives and preservatives.",
  },
  {
    icon: (props) => (
      <svg
        {...props}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "Boosts Daily Energy",
    description:
      "Helps you feel more energized and ready to take on your day with natural vitality support.",
  },
  {
    icon: (props) => (
      <svg
        {...props}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Sustained Release",
    description:
      "Advanced formula designed for gradual absorption to provide lasting benefits throughout the day.",
  },
  {
    icon: (props) => (
      <svg
        {...props}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Quality Assured",
    description:
      "Manufactured in FDA-registered facilities with rigorous quality control and testing.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-secondary">
      <div className="section-container">
        <h2 className="section-title">Why Choose RIGIDERECTOR?</h2>
        <p className="section-subtitle">
          Experience the power of nature&apos;s finest herbs, carefully
          formulated to support your overall wellness.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <benefit.icon
                  className="w-6 h-6 text-primary"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
