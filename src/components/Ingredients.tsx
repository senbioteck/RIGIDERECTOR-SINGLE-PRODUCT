"use client";

interface Ingredient {
  name: string;
  description: string;
  benefit: string;
}

const ingredients: Ingredient[] = [
  {
    name: "Ashwagandha Root",
    description:
      "A powerful adaptogenic herb used in traditional wellness practices for centuries.",
    benefit: "Supports stress resistance and promotes calmness",
  },
  {
    name: "Turmeric Extract",
    description:
      "Contains curcumin, a naturally occurring compound with antioxidant properties.",
    benefit: "Supports joint comfort and overall mobility",
  },
  {
    name: "Ginger Root",
    description:
      "A warming herb known for its supportive effects on digestive health.",
    benefit: "Promotes healthy digestion and circulation",
  },
  {
    name: "Green Tea Extract",
    description:
      "Rich in polyphenols and catechins for natural wellness support.",
    benefit: "Provides antioxidant support and sustained energy",
  },
  {
    name: "Garlic Bulb Extract",
    description:
      "Used traditionally for its beneficial compounds that support heart health.",
    benefit: "Supports cardiovascular function and immunity",
  },
];

export function Ingredients() {
  return (
    <section id="ingredients" className="py-20 bg-secondary">
      <div className="section-container">
        <h2 className="section-title">What&apos;s Inside</h2>
        <p className="section-subtitle">
          We believe in transparency. Every capsule contains a carefully
          selected blend of premium herbal ingredients.
        </p>
        <div className="space-y-6 max-w-3xl mx-auto">
          {ingredients.map((ingredient, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {ingredient.name}
                  </h3>
                  <p className="text-muted mb-2">{ingredient.description}</p>
                  <p className="text-sm text-primary font-medium">
                    {ingredient.benefit}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
