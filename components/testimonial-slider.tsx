"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/site";

export function TestimonialSlider() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const go = (direction: -1 | 1) => {
    setActive(
      (index) =>
        (index + direction + testimonials.length) % testimonials.length,
    );
  };

  return (
    <div className="testimonial-slider">
      <div className="testimonial-slider__stage">
        <span className="testimonial-slider__quote-mark" aria-hidden="true">
          <Quote size={56} strokeWidth={1.4} />
        </span>
        <article
          key={active}
          className={`testimonial-card testimonial-card--${current.tone}`}
          aria-live="polite"
        >
          <div className="testimonial-card__rating" role="img" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                size={15}
                fill="currentColor"
                aria-hidden="true"
              />
            ))}
          </div>
          <blockquote>“{current.quote}”</blockquote>
          <footer>
            <span className="testimonial-card__avatar" aria-hidden="true">
              {current.initials}
            </span>
            <span>
              <strong>{current.name}</strong>
              <small>{current.detail}</small>
            </span>
          </footer>
        </article>
      </div>

      <div className="testimonial-slider__controls">
        <div className="testimonial-slider__dots" aria-label="Choose a review">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              className={index === active ? "is-active" : undefined}
              onClick={() => setActive(index)}
              aria-label={`Show review from ${testimonial.name}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
        <div className="testimonial-slider__arrows">
          <span aria-live="polite">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(testimonials.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

