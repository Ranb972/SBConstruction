import { Clock, Users, Shield, HeadphonesIcon, Brain } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Reason {
  icon: LucideIcon;
  title: string;
  tagline: string;
  description: string;
}

export const reasons: Reason[] = [
  {
    icon: Clock,
    title: "Same-Day Service",
    tagline: "Fast solutions so you\u2019re never left waiting",
    description:
      "We understand that a broken garage door can\u2019t wait. Our team responds quickly with same-day service to get you back on track.",
  },
  {
    icon: Users,
    title: "Reliable & Professional",
    tagline: "Honest service you can count on, every time",
    description:
      "From the first call to the final walkthrough, we deliver consistent, trustworthy service with no surprises.",
  },
  {
    icon: Shield,
    title: "Guarantee",
    tagline: "We stand behind our work with long-term accountability",
    description:
      "Every project comes with our quality guarantee. If something isn\u2019t right, we\u2019ll make it right \u2014 no questions asked.",
  },
  {
    icon: HeadphonesIcon,
    title: "Always Available",
    tagline: "Here for you before, during, and after the job",
    description:
      "We don\u2019t disappear after the job is done. We\u2019re always just a call away for follow-ups, questions, or new projects.",
  },
  {
    icon: Brain,
    title: "Deep Industry Expertise",
    tagline: "Not just service \u2014 we train teams and bring construction-level understanding",
    description:
      "Our team brings hands-on expertise that goes beyond basic repair \u2014 from technician training to structural construction work.",
  },
];
