import {
  Hammer,
  Home,
  Wrench,
  Building2,
  DoorOpen,
  Settings,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const galleryItems = [
  { icon: DoorOpen, label: "Residential Installation" },
  { icon: Building2, label: "Commercial Project" },
  { icon: Wrench, label: "Repair & Maintenance" },
  { icon: Hammer, label: "Construction Work" },
  { icon: Settings, label: "Opener Installation" },
  { icon: Home, label: "Custom Build" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              Our Work
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              Project Gallery
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={item.label}
                delay={Math.min(index * 0.1, 0.3)}
              >
                <div className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-dark-300 hover:border-gold/40 transition-all duration-300 cursor-default">
                  {/* Background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-dark-200 to-dark-300 group-hover:from-dark-100 group-hover:to-dark-200 transition-all duration-300" />

                  {/* Icon */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/15 group-hover:scale-110 transition-all duration-300">
                      <Icon
                        size={36}
                        className="text-gold/30 group-hover:text-gold/50 transition-colors duration-300"
                      />
                    </div>
                    <p className="text-gold/30 text-sm font-medium group-hover:text-gold/50 transition-colors duration-300">
                      Project Photo Coming Soon
                    </p>
                  </div>

                  {/* Bottom label overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark/90 to-transparent p-4 pt-8">
                    <p className="text-white text-sm font-semibold">
                      {item.label}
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
