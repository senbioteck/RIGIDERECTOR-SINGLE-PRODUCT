"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: "How long does it take to see results?",
    answer:
      "While some customers report feeling more energized within the first week, we recommend taking RIGIDERECTOR consistently for at least 30 days to experience the full benefits. Individual results may vary based on lifestyle and overall health.",
  },
  {
    question: "Are there any side effects?",
    answer:
      "RIGIDERECTOR is made from 100% natural ingredients and is generally well-tolerated. However, as with any supplement, we recommend consulting with your healthcare provider before starting, especially if you are pregnant, nursing, taking medications, or have a known medical condition.",
  },
  {
    question: "How should I take RIGIDERECTOR?",
    answer:
      "Take two capsules daily with water, preferably in the morning with your first meal. For best results, maintain a consistent daily routine.",
  },
  {
    question: "What if I'm not satisfied with the product?",
    answer:
      "We offer a 30-day satisfaction guarantee. If you're not completely satisfied with RIGIDERECTOR, simply contact our customer support team within 30 days of purchase for a full refund—no questions asked.",
  },
  {
    question: "Is RIGIDERECTOR safe to take with other medications?",
    answer:
      "While RIGIDERECTOR contains natural ingredients, we always recommend consulting with your healthcare provider before combining any supplement with prescription medications.",
  },
  {
    question: "Where is RIGIDERECTOR manufactured?",
    answer:
      "RIGIDERECTOR is proudly manufactured in the United States in an FDA-registered facility that follows Good Manufacturing Practices (GMP).",
  },
  {
    question: "How long will shipping take?",
    answer:
      "We offer free standard shipping on all orders within the United States. Standard shipping typically takes 5-7 business days. Express shipping options are available at checkout for faster delivery.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Currently, we ship within the United States only. We're working on expanding our shipping capabilities to serve international customers in the future.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20">
      <div className="section-container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">
          Find answers to common questions about RIGIDERECTOR.
        </p>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between min-h-[44px]"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="font-semibold text-foreground pr-4">
                  {item.question}
                </span>
                <svg
                  className={`w-5 h-5 text-muted flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                id={`faq-answer-${index}`}
                className={`px-6 overflow-hidden transition-all duration-200 ease-in-out ${
                  openIndex === index ? "pb-4 max-h-96" : "max-h-0 pb-0"
                }`}
              >
                <p className="text-muted">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
