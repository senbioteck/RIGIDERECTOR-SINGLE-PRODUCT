"use client";

export function Hero() {
  const scrollToPricing = () => {
    const pricingSection = document.getElementById("pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-green-50 to-white pt-16 pb-24 overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              100% Natural Ingredients
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Support Your Body&apos;s{" "}
              <span className="text-primary">Natural Defenses</span>
            </h1>
            <p className="text-xl text-muted max-w-xl mx-auto lg:mx-0">
              Discover RIGIDERECTOR, the premium herbal health supplement
              formulated with powerful natural ingredients to help you feel
              your best every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={scrollToPricing}
                className="btn-primary text-lg px-8 py-4 min-h-[44px]"
                aria-label="Order now - scroll to pricing"
              >
                Order Now
              </button>
              <a
                href="#how-it-works"
                className="btn-secondary text-lg px-8 py-4 min-h-[44px]"
              >
                Learn More
              </a>
            </div>
            <div className="flex items-center gap-6 justify-center lg:justify-start text-sm text-muted">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Free Shipping
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                30-Day Guarantee
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-green-100 rounded-3xl transform rotate-6" />
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-white rounded-3xl shadow-2xl flex items-center justify-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-3/4 h-3/4 flex items-center justify-center">
                  <span className="text-gray-400 text-lg">
                    Product Image
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
