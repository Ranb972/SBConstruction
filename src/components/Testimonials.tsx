import { Star, Quote } from "lucide-react";
import { testimonials } from "../data/testimonials";
import ScrollReveal from "./ScrollReveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-dark-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Testimonials
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              What Our Clients Say
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal
              key={testimonial.name}
              delay={Math.min(index * 0.15, 0.3)}
            >
              <div className="group bg-dark-200 rounded-xl p-8 border border-dark-300 hover:border-gold/30 transition-all duration-200 h-full flex flex-col">
                {/* Quote icon */}
                <Quote
                  size={32}
                  className="text-gold/30 mb-4 fill-gold/10"
                />

                {/* Testimonial text */}
                <p className="text-gray-300 leading-relaxed italic flex-grow mb-6 text-base">
                  "{testimonial.text}"
                </p>

                {/* Star rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="text-gold fill-gold"
                    />
                  ))}
                </div>

                {/* Author */}
                <div>
                  <p className="text-white font-semibold">
                    {testimonial.name}
                  </p>
                  <p className="text-gold text-sm">{testimonial.location}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
