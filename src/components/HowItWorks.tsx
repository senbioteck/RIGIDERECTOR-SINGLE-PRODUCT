"use client";

const steps = [
  {
    number: "1",
    title: "Take Daily",
    description:
      "Simply take two capsules each morning with water as part of your daily wellness routine.",
  },
  {
    number: "2",
    title: "Natural Absorption",
    description:
      "Our proprietary blend of herbal ingredients is designed for optimal absorption in your body.",
  },
  {
    number: "3",
    title: "Feel the Difference",
    description:
      "With consistent use, experience the supportive benefits of natural herbs for your overall health.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20">
      <div className="section-container">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          RIGIDERECTOR uses a time-tested approach to harness the power of
          nature for your wellness.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative inline-flex items-center justify-center w-16 h-16 bg-primary text-white text-2xl font-bold rounded-full mb-6">
                {step.number}
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-border" />
              )}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted max-w-sm mx-auto">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
