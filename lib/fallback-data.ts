import type { PageData } from "./types"

export const fallbackData: PageData = {
  siteSettings: {
    siteName: "ILC MENA",
    heroTitle: "الدبلوم الإحترافي لإعداد قيادات الدبلوماسية والتعاون الدولي",
    heroSubtitle: "نحو تميز في التدريب والتطوير المهني من خلال برامج متخصصة تواكب أحدث المعايير الدولية",
    heroCTA: "اقرأ المزيد",
    heroImageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80"
  },
  aboutSection: {
    title: "من نحن",
    description: "المركز الدولي للقيادة هو مركز متخصص في التدريب والتطوير المهني، نسعى لتقديم برامج تدريبية عالية الجودة",
    vision: "رؤيتنا",
    visionDescription: "نسعى لأن نكون المركز الرائد في تقديم برامج التدريب والتطوير المهني على المستوى الإقليمي والدولي",
    visionImageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    mission: "رسالتنا",
    missionDescription: "تقديم برامج تدريبية متميزة تساهم في تطوير الكوادر البشرية وتحقيق التنمية المستدامة",
    missionImageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    values: "قيمنا",
    valuesDescription: "الالتزام بالجودة والتميز والابتكار في جميع برامجنا التدريبية",
    valuesImageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80"
  },
  services: [
    { _id: "1", title: "التدريب العملي", description: "برامج تدريبية عملية ومكثفة", icon: "briefcase" },
    { _id: "2", title: "التدريب الدولي", description: "شراكات مع مؤسسات دولية", icon: "globe" },
    { _id: "3", title: "الدبلومات", description: "دبلومات معتمدة دولياً", icon: "award" },
    { _id: "4", title: "الاستشارات", description: "خدمات استشارية متخصصة", icon: "users" },
    { _id: "5", title: "المؤتمرات الدولية", description: "تنظيم مؤتمرات وفعاليات دولية", icon: "calendar" },
    { _id: "6", title: "الدكتوراه", description: "برامج الدكتوراه المهنية", icon: "graduation-cap" }
  ],
  stats: [
    { _id: "1", number: 18, label: "سنوات الخبرة" },
    { _id: "2", number: 1364, label: "خريج ناجح" },
    { _id: "3", number: 421, label: "البرامج" },
    { _id: "4", number: 32, label: "دولة" }
  ],
  programs: [
    { 
      _id: "1", 
      title: "الدبلوم المهني في القيادة", 
      description: "برنامج متكامل لتطوير المهارات القيادية والإدارية للقادة الطموحين. يشمل البرنامج محاور متعددة في القيادة الاستراتيجية وإدارة الفرق وصنع القرار.", 
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80", 
      images: [
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80",
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
      ],
      category: "دبلومات", 
      featured: true,
      duration: "6 أشهر",
      location: "الرياض"
    },
    { 
      _id: "2", 
      title: "إدارة الموارد البشرية", 
      description: "تأهيل متخصصين في إدارة الموارد البشرية وفق أحدث المعايير الدولية. يتضمن البرنامج التوظيف والتدريب وتقييم الأداء.", 
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80", 
      images: [
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
      ],
      category: "تدريب", 
      featured: true,
      duration: "3 أشهر",
      location: "دبي"
    },
    { 
      _id: "3", 
      title: "التخطيط الاستراتيجي", 
      description: "مهارات التخطيط والتفكير الاستراتيجي للمؤسسات. تعلم كيفية وضع الأهداف وتحليل البيئة وصياغة الاستراتيجيات.", 
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80", 
      images: [
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80"
      ],
      category: "ورش عمل", 
      featured: false,
      duration: "5 أيام",
      location: "القاهرة"
    },
    { 
      _id: "4", 
      title: "الدبلوماسية الدولية", 
      description: "فهم العلاقات الدولية والدبلوماسية والبروتوكول. برنامج شامل يغطي المفاوضات الدولية والعلاقات الدبلوماسية.", 
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", 
      images: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
      ],
      category: "دبلومات", 
      featured: true,
      duration: "12 شهر",
      location: "جنيف"
    },
    { 
      _id: "5", 
      title: "إدارة المشاريع", 
      description: "أساسيات إدارة المشاريع الاحترافية PMP. تعلم منهجيات إدارة المشاريع وأدوات التخطيط والمتابعة.", 
      imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80", 
      images: [
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80"
      ],
      category: "تدريب", 
      featured: false,
      duration: "2 أشهر",
      location: "عمّان"
    }
  ],
  testimonials: [
    {
      _id: "1",
      name: "سارة محمد",
      role: "مديرة مشاريع",
      content: "تجربة رائعة مع المركز الدولي للقيادة. البرامج التدريبية كانت عملية ومفيدة جداً في تطوير مهاراتي القيادية والإدارية.",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80"
    },
    {
      _id: "2",
      name: "أحمد العلي",
      role: "مدير تنفيذي",
      content: "استفدت كثيراً من برنامج الدبلوم المهني. المحتوى كان غنياً والمدربون على مستوى عالٍ من الاحترافية.",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80"
    }
  ],
  consultants: [
    { _id: "1", name: "د. محمد الأحمد", title: "خبير في القيادة الاستراتيجية", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
    { _id: "2", name: "د. فاطمة السيد", title: "مستشارة تطوير مؤسسي", imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
    { _id: "3", name: "د. عبدالله الخالد", title: "خبير في الدبلوماسية الدولية", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
    { _id: "4", name: "د. نورة العتيبي", title: "مستشارة موارد بشرية", imageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80" }
  ],
  contactInfo: {
    email: "info@ilcmena.com",
    phone: "+966 123 456 789",
    address: "الرياض، المملكة العربية السعودية",
    socialLinks: {
      facebook: "https://facebook.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com"
    }
  },
  navigation: {
    items: [
      { label: "الرئيسية", href: "#home" },
      { label: "من نحن", href: "#about" },
      { label: "الخدمات", href: "#services" },
      { label: "البرامج التدريبية", href: "#programs" },
      { label: "المستشارين", href: "#consultants" },
      { label: "اتصل بنا", href: "#contact" }
    ]
  }
}
