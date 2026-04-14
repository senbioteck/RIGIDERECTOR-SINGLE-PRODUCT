"use client";

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    location: "Austin, TX",
    rating: 5,
    text: "I've been taking RIGIDERECTOR for three months now and I genuinely feel more energized throughout the day. The all-natural formula gives me peace of mind.",
  },
  {
    name: "Robert K.",
    location: "Denver, CO",
    rating: 5,
    text: "As someone who's cautious about supplements, I did my research and was impressed by the ingredient list. The quality is evident from day one.",
  },
  {
    name: "Jennifer L.",
    location: "Phoenix, AZ",
    rating: 5,
    text: "My husband and I both use this product. It's become an essential part of our morning routine. Great value for the quality you get.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="section-container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Join thousands of satisfied customers who have made RIGIDERECTOR
          part of their daily wellness routine.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-sm border border-border"
            >
              <StarRating rating={testimonial.rating} />
              <p className="mt-4 text-foreground italic">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
