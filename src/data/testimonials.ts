// From the previous redhivedigital.com site. Only publish real quotes, with the client's permission.
// Add `company` (and `url`: company site or Clutch review) once each client confirms how to be credited.
export type Testimonial = { name: string; role: string; quote: string; company?: string; url?: string };

export const testimonials: Testimonial[] = [
  {
    name: "Jessica Turner",
    role: "Client",
    quote:
      "Red Hive Digital transformed our website with their exceptional web development skills. The process was smooth, and the result exceeded our expectations. Highly recommend!",
  },
  {
    name: "Tina Brown",
    role: "Founder",
    quote:
      "Absolutely impressed with their expertise! From branding to development, they've transformed our vision into reality with creativity and precision. Their dedication and attention to detail truly set them apart in the digital realm.",
  },
  {
    name: "Michael Adams",
    role: "Client",
    quote:
      "Exactly what we needed to elevate our brand. Their attention to detail and creativity truly set them apart. We're thrilled with the outcome!",
  },
  {
    name: "Laura Martinez",
    role: "Client",
    quote:
      "They brought our vision to life in a way we couldn't have imagined. Their team was professional and delivered top-notch quality.",
  },
];
