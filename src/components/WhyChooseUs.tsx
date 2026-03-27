import { reasons } from "../data/whyChooseUs";
import ScrollReveal from "./ScrollReveal";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-dark-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Why Choose Us
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              The SB Difference
            </h2>
          </div>
        </ScrollReveal>

        {/* Bento grid: 3 top + 2 bottom centered */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            // Center the last 2 items on desktop
            const isLastRow = index >= 3;
            return (
              <ScrollReveal
                key={reason.title}
                delay={Math.min(index * 0.1, 0.4)}
                className={
                  isLastRow && index === 3
                    ? "lg:col-start-1 lg:col-end-2 lg:justify-self-end lg:w-full lg:max-w-sm lg:ml-auto"
                    : isLastRow && index === 4
                      ? "lg:col-start-3 lg:col-end-4 lg:justify-self-start lg:w-full lg:max-w-sm lg:mr-auto"
                      : ""
                }
              >
                <div className="group relative bg-dark-200 rounded-xl p-8 border border-dark-300 hover:border-gold/30 transition-all duration-200 h-full overflow-hidden">
                  {/* Large decorative number */}
                  <span className="absolute top-4 right-6 font-heading text-6xl font-bold text-gold/[0.07] group-hover:text-gold/[0.12] transition-colors duration-200 select-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-200">
                      <Icon size={28} className="text-gold" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-white mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-gold/80 text-sm font-medium mb-3 italic">
                      "{reason.tagline}"
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
