import { services } from "../data/services";
import ScrollReveal from "./ScrollReveal";

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Our Services
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              What We Offer
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal
                key={service.title}
                delay={Math.min(index * 0.1, 0.3)}
              >
                <div className="group bg-dark-100 rounded-xl p-6 border border-dark-300 hover:border-gold/40 hover:-translate-y-1 transition-all duration-200 h-full cursor-default">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors duration-200">
                    <Icon size={24} className="text-gold" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
