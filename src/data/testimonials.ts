// From the previous redhivedigital.com site. Only publish real quotes, with the client's permission.
// `url` can be the client's site, a Clutch review or the case study on this site.
export type Testimonial = { name: string; role: string; quote: string; company?: string; url?: string };

export const testimonials: Testimonial[] = [
  {
    name: "Daniel Carter",
    role: "Founder",
    company: "Videeo",
    url: "/work/videeo",
    quote:
      "Red Hive Digital helped us turn our streaming platform idea into a fully functional product. The team understood exactly what we needed for both viewers and content creators. From the mobile app to the creator dashboard, everything came together beautifully. We're excited about what we can build next.",
  },
  {
    name: "Michael Anderson",
    role: "Founder",
    company: "SBH",
    url: "/work/sbh-ehr-portal",
    quote:
      "Managing our healthcare operations across different facilities used to be complicated. Red Hive Digital helped us bring everything into one organized platform. The resident records, medication tracking, and staff management features have made our daily workflows much easier. Their attention to detail really impressed us.",
  },
  {
    name: "Ryan Mitchell",
    role: "Founder",
    company: "Printgraphi",
    url: "/work/printgraphi",
    quote:
      "Red Hive Digital brought our printing marketplace vision to life. They made a complex ordering process feel simple and intuitive. We couldn't be happier with the result.",
  },
  {
    name: "James Bennett",
    role: "Founder",
    company: "StockFlow Pro",
    url: "/work/stockflow-pro",
    quote:
      "We needed a platform that could manage multiple businesses without making operations more complicated. Red Hive Digital understood the challenge from day one. They brought inventory, purchasing, sales, and reporting together in one place. Communication was excellent throughout development. The final platform exceeded our expectations.",
  },
  {
    name: "Alex Morgan",
    role: "Founder",
    company: "Flubr",
    url: "/work/flubr",
    quote:
      "Building a marketplace that works for both brands and influencers wasn't easy. Red Hive Digital made the entire process feel manageable. They delivered an intuitive platform with campaign management, messaging, and secure payments. The final product is exactly what we envisioned.",
  },
  {
    name: "Ethan Brooks",
    role: "Founder",
    company: "Chat Portal AI",
    url: "/work/chat-portal-ai",
    quote:
      "Red Hive Digital helped us turn a complex AI concept into a practical product. The conversation analysis and reporting features work exactly as we needed. Their technical expertise made all the difference.",
  },
  {
    name: "Christopher Reed",
    role: "Founder",
    company: "Project Management Tool",
    url: "/work/project-management-tool",
    quote:
      "We wanted to create more than just another task management tool. Red Hive Digital helped us build a complete platform with workspaces, time tracking, analytics, and subscription management. Their team was professional, responsive, and thoughtful throughout development. We're proud of what we've built together.",
  },
  {
    name: "Oliver James",
    role: "Founder",
    company: "SpendShift",
    url: "/work/spendshift",
    quote:
      "We wanted to make personal finance insights accessible without asking users to connect their bank accounts. Red Hive Digital understood our vision and created a clean, easy-to-use experience. We're really happy with how everything turned out.",
  },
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
