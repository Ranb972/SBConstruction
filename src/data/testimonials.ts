export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Michael R.",
    location: "Queens",
    rating: 5,
    text: "Had an emergency with my garage door at 7 AM — Shaked was here by 9 and fixed it on the spot. Incredible service.",
  },
  {
    name: "David K.",
    location: "Long Island",
    rating: 5,
    text: "We needed 3 commercial garage doors installed for our warehouse. The team was professional, on time, and the work was flawless.",
  },
  {
    name: "Sarah T.",
    location: "Manhattan",
    rating: 5,
    text: "Called on a Sunday expecting to leave a message. Shaked picked up immediately and had someone here within 2 hours. That\u2019s real reliability.",
  },
];
