"use client";

interface PricingTier {
  name: string;
  price: number;
  originalPrice?: number;
  savings?: string;
  bottles: number;
  features: string[];
  popular?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: 49,
    originalPrice: 59,
    savings: "Save $10",
    bottles: 1,
    features: [
      "1 bottle (30-day supply)",
      "Free shipping",
      "30-day guarantee",
    ],
  },
  {
    name: "Best Value",
    price: 79,
    originalPrice: 99,
    savings: "Save $20",
    bottles: 2,
    features: [
      "2 bottles (60-day supply)",
      "Free shipping",
      "30-day guarantee",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Family Pack",
    price: 139,
    originalPrice: 179,
    savings: "Save $40",
    bottles: 4,
    features: [
      "4 bottles (120-day supply)",
      "Free shipping",
      "30-day guarantee",
      "Priority support",
      "Exclusive discounts",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-secondary">
      <div className="section-container">
        <h2 className="section-title">Choose Your Package</h2>
        <p className="section-subtitle">
          Invest in your health with our multi-bottle bundles and save more.
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-2xl p-6 shadow-sm ${
                tier.popular
                  ? "ring-2 ring-primary scale-105"
                  : ""
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {tier.name}
                </h3>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-4xl font-bold text-foreground">
                    ${tier.price}
                  </span>
                  {tier.originalPrice && (
                    <span className="text-lg text-muted line-through">
                      ${tier.originalPrice}
                    </span>
                  )}
                </div>
                {tier.savings && (
                  <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                    {tier.savings}
                  </span>
                )}
              </div>
              <ul className="space-y-3 mb-6">
                {tier.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <svg
                      className="w-5 h-5 text-primary flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 px-6 rounded-full font-semibold transition-colors min-h-[44px] ${
                  tier.popular
                    ? "bg-primary text-white hover:bg-primary-hover"
                    : "bg-secondary text-foreground hover:bg-border"
                }`}
                aria-label={`Order ${tier.name} package`}
              >
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
