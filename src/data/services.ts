import {
  Wrench,
  DoorOpen,
  Cable,
  Settings,
  ShieldCheck,
  Zap,
  HardHat,
  GraduationCap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Wrench,
    title: "Garage Door Repair",
    description:
      "Fast, reliable residential and commercial garage door repair services.",
  },
  {
    icon: DoorOpen,
    title: "New Garage Door Installation",
    description:
      "Professional installation of premium garage doors tailored to your property.",
  },
  {
    icon: Cable,
    title: "Spring & Cable Replacement",
    description:
      "Expert replacement of torsion springs, extension springs, and cables.",
  },
  {
    icon: Settings,
    title: "Opener Repair & Installation",
    description:
      "Smart and traditional garage door opener repair, setup, and installation.",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Maintenance",
    description:
      "Scheduled maintenance to extend the life and safety of your garage door.",
  },
  {
    icon: Zap,
    title: "Emergency Same-Day Service",
    description:
      "Urgent repairs when you need them most — fast response, same-day solutions.",
  },
  {
    icon: HardHat,
    title: "Construction & Structural Work",
    description:
      "General construction and structural services beyond garage doors.",
  },
  {
    icon: GraduationCap,
    title: "Team & Technician Training",
    description:
      "Professional training programs for teams and technicians in the industry.",
  },
];
