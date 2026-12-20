import {
  ClipboardList,
  Clock3,
  Globe2,
  Hand,
  HeartHandshake,
  HeartPulse,
  Lightbulb,
  MessageCircle,
  Milk,
  ShieldCheck,
  Sparkles,
  Sprout,
  Users,
  Wheat,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "Muhammad Zulfiqar",
  role: "Dairy Farm Assistant",
  experienceYears: 5,
  experienceLabel: "5 Years",
  availability: "Available for International Opportunities",
  availabilityShort: "Open to international roles",
  seoDescription:
    "Portfolio of Muhammad Zulfiqar, a Dairy Farm Assistant with 5 years of hands-on experience in cattle care, milking, feeding, calf management, hygiene, and daily dairy farm operations. Open to international opportunities.",
  contact: {
    email: "muhammadzulfiqar4u2020@gmail.com",
    phone: "+92 314 4779181",
    whatsapp: "+92 314 4779181",
  },
  creditsPath: "/credits.txt",
  video: {
    src: "",
    poster: "",
    caption: "",
  },
  copyrightYear: "2026",
};

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const heroHighlights = [
  { value: "5 Years", label: "Hands-on dairy farm experience" },
  { value: "9 Core Skills", label: "Practical, everyday farm capabilities" },
  { value: "International", label: "Open to relocation and new teams" },
];

export const aboutContent = {
  eyebrow: "About Muhammad",
  title: "Dairy farming is more than a job. It is a daily responsibility.",
  paragraphs: [
    "For the past five years, I have worked with dairy cattle through the full rhythm of farm life: preparing feed, supporting milking routines, watching for changes in animal behaviour, and keeping spaces clean and organized.",
    "I believe healthy, productive animals come from consistency. That means arriving on time, following protocols carefully, handling every cow calmly, and communicating clearly with the people around me.",
    "I am now looking to bring that same reliability to an international dairy farm, where I can contribute from day one and continue to learn and grow.",
  ],
  quote: "Healthy animals come from consistent, attentive care — every single day.",
  highlights: [
    "Calm, low-stress animal handling",
    "Clean and organized workspaces",
    "Reliable routines and clear communication",
  ],
  imageCaption: "Illustrative stock photo — not Muhammad or his workplace.",
};

export type ExpertiseItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const expertiseContent = {
  eyebrow: "What I Do",
  title: "Nine core areas of hands-on dairy care.",
  description:
    "From the milking parlour to the calf pens, every task plays a part in animal health, milk quality, and the smooth running of the farm.",
  items: [
    {
      icon: Milk,
      title: "Milking & Parlour Routine",
      description:
        "Comfortable with daily machine milking routines, careful udder preparation, and clean parlour habits that support milk quality.",
    },
    {
      icon: Wheat,
      title: "Cattle Feeding & Water",
      description:
        "Preparing and distributing feed, monitoring intake, and making sure fresh water is always available to the herd.",
    },
    {
      icon: HeartPulse,
      title: "Animal Health Monitoring",
      description:
        "Watching appetite, behaviour, and appearance closely to spot early signs of discomfort and report them promptly.",
    },
    {
      icon: Sprout,
      title: "Calf Care & Young Stock",
      description:
        "Feeding calves, keeping bedding clean, and paying close attention to the needs of young stock as they grow.",
    },
    {
      icon: ShieldCheck,
      title: "Hygiene & Biosecurity",
      description:
        "Maintaining clean stalls, milking areas, and equipment while following the farm’s hygiene and biosecurity practices.",
    },
    {
      icon: Hand,
      title: "Calm Cattle Handling",
      description:
        "Moving, guiding, and restraining cattle gently to reduce stress and keep both animals and people safe.",
    },
    {
      icon: Wrench,
      title: "Equipment & Facility Care",
      description:
        "Routine cleaning, checks, and basic upkeep of milking, feeding, and farm equipment, with faults reported when needed.",
    },
    {
      icon: ClipboardList,
      title: "Record Keeping & Reporting",
      description:
        "Keeping simple, accurate daily records and passing clear updates to supervisors and the wider farm team.",
    },
    {
      icon: Users,
      title: "Teamwork & Farm Support",
      description:
        "Working alongside farm staff, following instructions, and stepping in wherever the day’s workload requires a hand.",
    },
  ] satisfies ExpertiseItem[],
};

export type Principle = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const experienceContent = {
  eyebrow: "Experience",
  title: "Five years of consistent, hands-on farm work.",
  description:
    "A practical foundation built on daily responsibility. Here is a snapshot of the role and the work I am used to handling.",
  role: "Dairy Farm Assistant",
  duration: "5 Years",
  workType: "Hands-on farm role",
  detailsNote: "Employer and location details are available on request.",
  summary:
    "A role shaped by routine, observation, and animal-first care. My daily work has centred on supporting the herd, keeping facilities clean, and helping the farm team stay on schedule.",
  responsibilities: [
    "Supported daily milking routines and kept parlour areas clean.",
    "Prepared and distributed feed while monitoring cattle intake.",
    "Fed calves and maintained clean, comfortable young-stock housing.",
    "Observed herd behaviour and reported possible health concerns.",
    "Helped maintain barns, equipment, and general farm cleanliness.",
    "Coordinated with the farm team to complete daily tasks on time.",
  ],
  principlesTitle: "How I Work",
  principles: [
    {
      icon: Clock3,
      title: "Consistency",
      description:
        "Animals do not wait, and neither do I. Daily tasks get done properly, every day.",
    },
    {
      icon: HeartHandshake,
      title: "Gentle handling",
      description:
        "A calm animal is easier to manage, safer to be around, and healthier overall.",
    },
    {
      icon: Sparkles,
      title: "Clean habits",
      description:
        "Clean workspaces and equipment protect animals, milk quality, and people.",
    },
    {
      icon: MessageCircle,
      title: "Clear communication",
      description:
        "I follow instructions carefully and speak up early when something needs attention.",
    },
  ] satisfies Principle[],
};

export type ValueItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const valuesContent = {
  eyebrow: "Why Work With Me",
  title: "Dependable by nature. Careful by habit.",
  description:
    "International farms need people who can be trusted with the animals, the routine, and the details. That is the standard I hold myself to.",
  items: [
    {
      icon: Clock3,
      title: "Reliable & Punctual",
      description:
        "I understand that animals depend on routine. I arrive ready to work and follow the day’s schedule.",
    },
    {
      icon: HeartHandshake,
      title: "Calm Around Cattle",
      description:
        "I handle animals gently and consistently, because low-stress handling is better for the herd and the team.",
    },
    {
      icon: Sparkles,
      title: "Clean & Organized",
      description:
        "Hygiene and tidiness are daily habits, not occasional tasks. I keep my work area clean as I go.",
    },
    {
      icon: Lightbulb,
      title: "Quick to Learn",
      description:
        "Every farm has its own routines and standards. I listen, ask questions, and adapt without needing to be told twice.",
    },
    {
      icon: Users,
      title: "Team Player",
      description:
        "I communicate clearly, support my colleagues, and step in wherever the team needs a hand.",
    },
    {
      icon: Globe2,
      title: "Ready to Relocate",
      description:
        "I am open to international opportunities and ready to respect local culture, rules, and farm protocols.",
    },
  ] satisfies ValueItem[],
};

export type GalleryItem = {
  src: string;
  alt: string;
  category: string;
  caption: string;
  position: string;
};

export const galleryContent = {
  eyebrow: "Illustrative Gallery",
  title: "A closer look at dairy life.",
  description:
    "The everyday settings of dairy work — housing, milking, feeding, calf care, equipment, and herd observation.",
  notice:
    "All images in this gallery are royalty-free stock photographs used for illustration. They do not depict Muhammad Zulfiqar or his previous workplaces, and should be replaced with real farm photos.",
  items: [
    {
      src: "/media/gallery-housing.jpg",
      alt: "Illustrative stock photo of Holstein cows standing in rows inside a clean, modern dairy barn",
      category: "Herd Housing",
      caption:
        "Clean, well-ventilated housing supports cow comfort and steadier routines.",
      position: "center 55%",
    },
    {
      src: "/media/gallery-milking.jpg",
      alt: "Illustrative stock photo of Jersey cows lined up in a clean milking parlour",
      category: "Milking Routine",
      caption:
        "Consistent milking starts with calm handling and a clean parlour.",
      position: "center 45%",
    },
    {
      src: "/media/gallery-feeding.jpg",
      alt: "Illustrative stock photo of a herd of dairy cows in a barn",
      category: "Feeding & Water",
      caption:
        "Steady routines around feed and water keep the herd content.",
      position: "center 38%",
    },
    {
      src: "/media/gallery-calf-care.jpg",
      alt: "Illustrative stock photo of a calf drinking milk from a bottle",
      category: "Calf Care",
      caption:
        "Patient feeding and clean bedding give young stock a healthy start.",
      position: "center 50%",
    },
    {
      src: "/media/gallery-equipment.jpg",
      alt: "Illustrative stock photo of a milking cluster attached to a dairy cow",
      category: "Equipment Hygiene",
      caption:
        "Clean, well-maintained milking equipment is essential for milk quality.",
      position: "center 48%",
    },
    {
      src: "/media/gallery-herd-observation.jpg",
      alt: "Illustrative stock photo of a brown dairy cow looking toward the camera in a barn",
      category: "Herd Observation",
      caption:
        "Watching behaviour and appetite helps catch small changes early.",
      position: "center 38%",
    },
  ] satisfies GalleryItem[],
};

export const contactContent = {
  eyebrow: "Get in Touch",
  title: "Looking for a dependable hand on your dairy farm?",
  description:
    "I am open to full-time Dairy Farm Assistant roles with international farms. If my experience could be a good fit for your team, I would be glad to hear from you.",
  emptyStateNote:
    "Direct contact details are being finalized and will be added here once confirmed.",
  focusTitle: "Open to the right opportunity",
  focusItems: [
    "Full-time Dairy Farm Assistant roles",
    "International farms and relocation",
    "Hands-on herd care and daily farm operations",
  ],
  quickFacts: [
    { label: "Experience", value: "5 years on a dairy farm" },
    { label: "Role", value: "Dairy Farm Assistant" },
    { label: "Availability", value: "International opportunities" },
  ],
  quote: "Steady routines. Healthy animals. Better results.",
};

export const footerContent = {
  description:
    "Dairy Farm Assistant with five years of hands-on experience in animal care, milking, feeding, and daily farm operations.",
  disclaimer:
    "Imagery on this site is illustrative royalty-free stock photography, not photos of Muhammad or his workplaces.",
};
