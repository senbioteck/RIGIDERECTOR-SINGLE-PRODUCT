"use client";

import { useState, useEffect } from "react";

export function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("benefits");
      if (heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        setIsVisible(heroBottom < 0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 md:hidden z-50 shadow-lg"
      role="complementary"
      aria-label="Mobile call to action"
    >
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <p className="font-semibold text-foreground">Best Value</p>
          <p className="text-sm text-muted">2 bottles + free shipping</p>
        </div>
        <a
          href="#pricing"
          className="btn-primary px-6 py-3 min-h-[44px]"
          onClick={() => {
            const pricingSection = document.getElementById("pricing");
            if (pricingSection) {
              pricingSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          Order Now
        </a>
      </div>
    </div>
  );
}
