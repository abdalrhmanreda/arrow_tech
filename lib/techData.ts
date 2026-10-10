import type { IconName } from "@/components/ui/Icon";

export interface HeroData {
  badge: string;
  title: {
    text: string;
    highlight: string;
    end: string;
  };
  description: string;
  backgroundImage: string;
  metrics: Array<{ value: string; label: string }>;
  buttons: Array<{ text: string; href: string; type: "primary" | "secondary" | "white" | "outline" }>;
  floatingCards: Array<{
    title: string;
    text: string;
    class: string;
    iconSvg: string;
  }>;
}

export interface StatItem {
  number: string;
  label: string;
  count: number;
}

export interface AboutData {
  badge: string;
  title: string;
  description: string;
  mission: string;
  values: Array<{
    title: string;
    text: string;
    iconSvg: string;
  }>;
}

export interface ServiceItem {
  title: string;
  description: string;
  features: string[];
  gradient: string;
  iconSvg: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconSvg: string;
}

export interface TechItem {
  iconClass?: string;
  name: string;
}

export interface PortfolioItem {
  icon?: string;
  image?: string;
  category: string;
  title: string;
  description: string;
  bgStyle: string;
  link?: string;
}

export interface ClientCategory {
  title: string;
  iconSvg: string;
}

export interface ContactDetail {
  icon: IconName;
  label: string;
  value: string;
}

export interface TechData {
  hero: HeroData;
  stats: StatItem[];
  about: AboutData;
  services: {
    header: { badge: string; title: string; description: string };
    items: ServiceItem[];
  };
  process: {
    title: string;
    steps: ProcessStep[];
  };
  technologies: {
    header: { badge: string; title: string; description: string };
    items: TechItem[];
  };
  portfolio: {
    header: { badge: string; title: string; description: string };
    items: PortfolioItem[];
  };
  cta: {
    title: string;
    description: string;
    buttons: Array<{ text: string; href: string; type: "primary" | "secondary" | "white" | "outline" }>;
  };
  clients: {
    title: string;
    categories: ClientCategory[];
  };
  schedule: {
    title: string;
    subtitle: string;
    months: string[];
    days: string[];
    timeSlots: string[];
  };
  contact: {
    title: string;
    description: string;
    details: ContactDetail[];
    form: {
      title: string;
      submitText: string;
    };
  };
  footer: {
    about: {
      title: string;
      description: string;
      social: Array<{ icon: string; iconSvg?: string; label: string; href: string }>;
    };
    links: Array<{
      title: string;
      items: Array<{ text: string; href: string }>;
    }>;
    copyright: string;
  };
}

export const techData: TechData = {
  hero: {
    badge: "Arrow Tech Studio",
    title: {
      text: "Build smart ",
      highlight: "software",
      end: " that moves you forward"
    },
    description: "We design and ship high-performance products for startups and enterprises with a focus on speed, usability, and measurable growth.",
    backgroundImage: "/hero-bg.jpg",
    metrics: [
      { value: "20+", label: "Projects Delivered" },
      { value: "40+", label: "Tech Experts" },
      { value: "95%", label: "Client Retention" }
    ],
    buttons: [
      { text: "Book a Discovery Call", href: "#schedule", type: "primary" },
      { text: "Explore Services", href: "#services", type: "secondary" }
    ],
    floatingCards: [
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
        title: "Custom Development",
        text: "Tailored solutions built with the latest technologies",
        class: "floating-card-1"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`,
        title: "Rapid Deployment",
        text: "Fast, efficient delivery without compromising quality",
        class: "floating-card-2"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`,
        title: "Results Driven",
        text: "Measurable outcomes that exceed expectations",
        class: "floating-card-3"
      }
    ]
  },

  stats: [
    { number: "20+", label: "Projects Delivered", count: 20 },
    { number: "20+", label: "Happy Clients", count: 20 },
    { number: "20+", label: "Team Members", count: 20 },
    { number: "98%", label: "Success Rate", count: 98 }
  ],

  about: {
    badge: "Who We Are",
    title: "Building Digital Excellence",
    description: "Arrow Tech is a software development company focused on building custom digital solutions for startups, companies, and entrepreneurs.",
    mission: "Our mission is to help businesses grow by creating technology that works — not just looks good.",
    values: [
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>`,
        title: "Purpose-driven",
        text: "We build with a clear goal in mind."
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
        title: "Easy to scale",
        text: "Solutions that grow with your business."
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
        title: "Built with precision",
        text: "Attention to detail in every line of code."
      }
    ]
  },

  services: {
    header: {
      badge: "Our Services",
      title: "Enterprise Solutions",
      description: "Comprehensive technology services designed to accelerate your digital transformation journey"
    },
    items: [
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
        title: "Custom Software Development",
        description: "Bespoke applications designed and built to solve your unique business challenges.",
        features: ["Enterprise Applications", "API Development", "Microservices Architecture", "Legacy Modernization"],
        gradient: "var(--gradient-primary)"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
        title: "Mobile App Development",
        description: "Native and cross-platform mobile applications that users love.",
        features: ["iOS & Android Development", "React Native & Flutter", "Progressive Web Apps", "App Maintenance"],
        gradient: "var(--gradient-accent)"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
        title: "Cloud Solutions",
        description: "Scalable cloud infrastructure and migration services for modern businesses.",
        features: ["AWS, Azure, GCP", "Cloud Migration", "DevOps & CI/CD", "Infrastructure as Code"],
        gradient: "linear-gradient(135deg, #10B981, #06B6D4)"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`,
        title: "AI & Machine Learning",
        description: "Intelligent solutions powered by cutting-edge artificial intelligence.",
        features: ["Predictive Analytics", "Natural Language Processing", "Computer Vision", "ML Model Development"],
        gradient: "linear-gradient(135deg, #F59E0B, #EF4444)"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
        title: "Web Development",
        description: "Modern, responsive web applications with exceptional user experiences.",
        features: ["React, Vue, Angular", "E-commerce Platforms", "Content Management", "SEO Optimization"],
        gradient: "linear-gradient(135deg, #8B5CF6, #3B82F6)"
      }
    ]
  },

  process: {
    title: "How We Work",
    steps: [
      {
        step: "01",
        title: "Discover",
        description: "Understand your business, goals, and challenges",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`
      },
      {
        step: "02",
        title: "Design",
        description: "Create a clear, user-focused solution",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`
      },
      {
        step: "03",
        title: "Develop",
        description: "Build with clean code and modern architecture",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`
      },
      {
        step: "04",
        title: "Test & Launch",
        description: "Ensure quality, security, and performance",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="M12 15l-3-3a22 22 0 0 1 2-8 12 14.25 14.25 0 0 1 15.86-1.68 22 22 0 0 1-8 2 13 13 0 0 1-6.86-4.28z"></path></svg>`
      },
      {
        step: "05",
        title: "Support",
        description: "Ongoing improvements and maintenance",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>`
      }
    ]
  },

  technologies: {
    header: {
      badge: "Tech Stack",
      title: "Technologies We Master",
      description: "We work with the most powerful and modern technologies in the industry"
    },
    items: [
      { iconClass: "devicon-flutter-plain colored", name: "Flutter" },
      { iconClass: "devicon-react-original colored", name: "React" },
      { iconClass: "devicon-angularjs-plain colored", name: "Angular" },
      { iconClass: "devicon-vuejs-plain colored", name: "Vue.js" },
      { iconClass: "devicon-nodejs-plain-wordmark colored", name: "Node.js" },
      { iconClass: "devicon-python-plain colored", name: "Python" },
      { iconClass: "devicon-java-plain colored", name: "Java" },
      { iconClass: "devicon-dotnetcore-plain colored", name: ".NET" },
      { iconClass: "devicon-typescript-plain colored", name: "TypeScript" },
      { iconClass: "devicon-firebase-plain colored", name: "Firebase" },
      { iconClass: "devicon-fastapi-plain colored", name: "REST APIs" },
      { iconClass: "devicon-laravel-original colored", name: "Laravel" },
      { iconClass: "devicon-postgresql-plain colored", name: "PostgreSQL" }
    ]
  },

  portfolio: {
    header: {
      badge: "Our Work",
      title: "Featured Projects",
      description: "Explore some of our recent success stories and transformative solutions"
    },
    items: [
      {
        image: "/projects/alsafwa.png",
        icon: "🏫",
        category: "EdTech & School Management",
        title: "Al Safwa Platform (منصة الصفوة)",
        description: "تجمع منصة الصفوة إدارة المدرسة كاملة في مكان واحد: القبول والتسجيل، الحضور والانصراف، الدرجات والتقييمات، الواجبات والجداول، النقل المدرسي، الرسوم والمتجر المدرسي، والتواصل مع أولياء الأمور — مع تطبيق مخصص لكل فئة: ولي الأمر، الموظف، وسائق الحافلة.",
        bgStyle: "linear-gradient(135deg, #1E293B 0%, #0F766E 100%)",
        link: "https://api.kmtra.tech/"
      },
      {
        image: "/projects/alfartous.jpg",
        icon: "🌳",
        category: "Mobile App & Social Community",
        title: "Al Fartous Clan (عشائر آل فرطوس)",
        description: "Mobile family hub application featuring interactive family tree navigation, member discovery, news feed, and connection requests to strengthen family bonds.",
        bgStyle: "linear-gradient(135deg, #B8860B 0%, #D4AF37 100%)",
        link: "https://lnkd.in/da-N7NfP"
      },
      {
        image: "/projects/speedservices.jpg",
        icon: "📱",
        category: "Mobile App & Flutter",
        title: "Speed Service",
        description: "Cross-platform Flutter mobile application bringing all essential home services—appliance repair, cleaning, maintenance, remodeling, and custom special requests—into one seamless platform.",
        bgStyle: "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)"
      },
      {
        image: "/projects/osdecorations.jpg",
        icon: "🏛️",
        category: "Interior Design & Architecture",
        title: "OS Decorations",
        description: "Modern, elegant web store and showcase for OS Decorations, highlighting architectural vision, luxury interior finishing, and turn-key decoration solutions.",
        bgStyle: "linear-gradient(135deg, #D4AF37 0%, #AA7C11 100%)",
        link: "https://osdecorations.store/"
      },
      {
        image: "/projects/alahmadi.jpg",
        icon: "🚛",
        category: "Logistics & Transport",
        title: "Al Ahmadi Transport",
        description: "Official website for Al Ahmadi Transport, specialized in furniture moving, logistics, and professional packaging solutions across Saudi Arabia.",
        bgStyle: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
        link: "https://alahmaditransport.com/"
      },
      {
        image: "/projects/fikrwahsib.png",
        icon: "🧩",
        category: "EdTech & Special Education",
        title: "Fikr w Ahsib (فكر واحسب)",
        description: "Inclusive educational Flutter application built in cooperation with Syntax for children, including children with special needs, making thinking and calculation engaging through interactive stories, sounds, and animations.",
        bgStyle: "linear-gradient(135deg, #10B981 0%, #059669 100%)"
      }
    ]
  },

  cta: {
    title: "Ready to Transform Your Business?",
    description: "Let's discuss how our expertise can help you achieve your digital goals and drive innovation.",
    buttons: [
      { text: "Schedule a Consultation", href: "#schedule", type: "white" },
      { text: "View More Projects", href: "#portfolio", type: "outline" }
    ]
  },

  clients: {
    title: "Who We Work With",
    categories: [
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="M12 15l-3-3a22 22 0 0 1 2-8 12 14.25 14.25 0 0 1 15.86-1.68 22 22 0 0 1-8 2 13 13 0 0 1-6.86-4.28z"></path></svg>`,
        title: "Startups"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
        title: "Small & Medium Businesses"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
        title: "Enterprises"
      },
      {
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
        title: "Entrepreneurs & Founders"
      }
    ]
  },

  schedule: {
    title: "Schedule Your Free Consultation",
    subtitle: "Choose a time that works for you to discuss your project.",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    days: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    timeSlots: ["10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"]
  },

  contact: {
    title: "Let's Build Something Great Together",
    description: "Have a project in mind? We'd love to hear from you. Get in touch and let's start the conversation.",
    details: [
      { icon: "mail", label: "Email", value: "arrows.info.company@gmail.com" },
      { icon: "mapPin", label: "Office", value: "6 Octobar, Giza, Egypt" }
    ],
    form: {
      title: "Send Message",
      submitText: "Send Message"
    }
  },

  footer: {
    about: {
      title: "Arrow Tech",
      description: "We're a team of passionate developers, designers, and strategists committed to building exceptional digital experiences.",
      social: [
        {
          icon: "f",
          iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
          label: "Facebook",
          href: "https://www.facebook.com/Arrow4Tech/"
        },
        {
          icon: "📷",
          iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
          label: "Instagram",
          href: "https://www.instagram.com/arrow.tec7/"
        },
        {
          icon: "in",
          iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/arrow-info/"
        }
      ]
    },
    links: [
      {
        title: "Company",
        items: [
          { text: "Home", href: "/#home" },
          { text: "Who We Are", href: "/#about" },
          { text: "Careers", href: "/careers" },
          { text: "Process", href: "/#process" },
          { text: "Schedule", href: "/#schedule" }
        ]
      },
      {
        title: "Services",
        items: [
          { text: "Custom Software", href: "/#services" },
          { text: "Mobile Apps", href: "/#services" },
          { text: "Cloud Solutions", href: "/#services" },
          { text: "AI & Machine Learning", href: "/#services" }
        ]
      },
      {
        title: "Contact",
        items: [
          { text: "Get a Consultation", href: "/#schedule" },
          { text: "Send a Message", href: "/#contact" },
          { text: "arrows.info.company@gmail.com", href: "mailto:arrows.info.company@gmail.com" }
        ]
      }
    ],
    copyright: "© 2026 Arrow Tech. All rights reserved. Building the future, one line of code at a time."
  }
};
