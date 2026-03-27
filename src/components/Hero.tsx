import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageSquare } from "lucide-react";
import logo from "../assets/SB_Logo.png";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: "easeOut" as const, delay },
        };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Animated blueprint grid background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="blueprint-grid"
              x="0"
              y="0"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="rgba(200, 164, 90, 0.06)"
                strokeWidth="1"
              />
            </pattern>
            <pattern
              id="blueprint-grid-lg"
              x="0"
              y="0"
              width="300"
              height="300"
              patternUnits="userSpaceOnUse"
            >
              <rect width="300" height="300" fill="url(#blueprint-grid)" />
              <path
                d="M 300 0 L 0 0 0 300"
                fill="none"
                stroke="rgba(200, 164, 90, 0.1)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blueprint-grid-lg)" />
        </svg>
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0a0a0a_70%)]" />
      </div>

      {/* Floating gold accent orbs */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl"
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-gold/3 blur-3xl"
            animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <motion.img
          src={logo}
          alt="SB Construction Solutions LLC"
          className="w-28 sm:w-40 mx-auto mb-8"
          {...fadeUp(0)}
        />

        <motion.h1
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          {...fadeUp(0.2)}
        >
          Professional Garage Door{" "}
          <span className="text-gold">Solutions</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          {...fadeUp(0.4)}
        >
          Fast. Professional. Same-Day Service Across New York & Long Island
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          {...fadeUp(0.6)}
        >
          <a
            href="tel:+16463129557"
            className="inline-flex items-center gap-2 bg-gold text-dark font-semibold px-8 py-4 rounded-lg hover:bg-gold-light hover:scale-[1.02] transition-all duration-200 text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Phone size={20} />
            Call Now - (646) 312-9557
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-gold text-gold font-semibold px-8 py-4 rounded-lg hover:bg-gold/10 hover:scale-[1.02] transition-all duration-200 text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <MessageSquare size={20} />
            Get a Free Quote
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gold/50 rounded-full" />
          </div>
        </motion.div>
      )}
    </section>
  );
}
