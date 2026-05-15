// data/services.js
// بيانات الخدمات مستخرجة من SafeHaven_Security_Data.xlsx

export const SERVICES = [
  {
    id: 1,
    name: "باقة الحماية المتكاملة للفيلا",
    category: "باقات كاملة",
    price: 25000,
    techNote: "تحتاج واجهة تعرض 4 كاميرات مع نظام إنذار مركزي.",
    icon: "villa",
    featured: true,
  },
  {
    id: 2,
    name: "نظام المراقبة الذكي للشقق",
    category: "مراقبة",
    price: 8500,
    techNote: "تصميم بسيط يعرض حالة الكاميرات والحساسات في الوقت الفعلي.",
    icon: "camera",
    featured: false,
  },
  {
    id: 3,
    name: "قفل الباب البيومتري الذكي",
    category: "تحكم بالدخول",
    price: 4200,
    techNote: "واجهة لإدارة بصمات الأصابع والأكواد السرية عن بعد.",
    icon: "fingerprint",
    featured: false,
  },
  {
    id: 4,
    name: "جهاز إنذار الحريق والدخان المتطور",
    category: "إنذار",
    price: 1500,
    techNote: "تنبيهات دفع (Push Notifications) فورية على الواجهة.",
    icon: "alarm",
    featured: false,
  },
  {
    id: 5,
    name: "نظام التحكم في الدخول للمكاتب",
    category: "مكاتب",
    price: 12000,
    techNote: "نظام سجل دخول (Logs) يعرض الأوقات والأسماء.",
    icon: "office",
    featured: true,
  },
  {
    id: 6,
    name: "مستشعر كسر الزجاج والاهتزاز",
    category: "حماية نوافذ",
    price: 800,
    techNote: "تكامل مع واجهة التنبيهات الصوتية في الموقع.",
    icon: "sensor",
    featured: false,
  },
  {
    id: 7,
    name: "كاميرا جرس الباب اللاسلكية",
    category: "أمان أبواب",
    price: 3200,
    techNote: "عرض بث مباشر للفيديو مع زر للتحدث (Two-way audio).",
    icon: "doorbell",
    featured: false,
  },
  {
    id: 8,
    name: "لوحة تحكم مركزية باللمس",
    category: "تحكم مركزي",
    price: 5500,
    techNote: "تصميم Dashboard سهل الاستخدام لكبار السن والأطفال.",
    icon: "panel",
    featured: true,
  },
  {
    id: 9,
    name: "إضاءة أمنية بمستشعر حركة",
    category: "إضاءة",
    price: 1200,
    techNote: "لوحة تحكم لجدولة أوقات العمل والحساسية.",
    icon: "light",
    featured: false,
  },
  {
    id: 10,
    name: "خدمة الربط مع تطبيق الجوال",
    category: "برمجيات",
    price: 2000,
    techNote: "أيقونات واضحة لسهولة التحميل من المتاجر.",
    icon: "mobile",
    featured: false,
  },
];

export const STATS = [
  { value: "10+",   label: "سنوات خبرة"       },
  { value: "500+",  label: "مشروع منجز"        },
  { value: "98%",   label: "رضا العملاء"       },
  { value: "24/7",  label: "دعم فني متواصل"    },
];

export const FEATURES = [
  {
    title: "مراقبة فورية",
    desc:  "متابعة مستمرة لكاميرات الأمان في الوقت الحقيقي من أي مكان.",
    icon:  "eye",
  },
  {
    title: "إنذار ذكي",
    desc:  "تنبيهات فورية على هاتفك عند أي حركة مشبوهة أو خطر.",
    icon:  "bell",
  },
  {
    title: "تحكم عن بُعد",
    desc:  "إدارة كاملة لأنظمة الدخول والإضاءة والأمان من تطبيق واحد.",
    icon:  "remote",
  },
  {
    title: "تشفير عالي",
    desc:  "حماية بيانات بتشفير AES-256 ضد أي اختراق إلكتروني.",
    icon:  "lock",
  },
  {
    title: "ذكاء اصطناعي",
    desc:  "تحليل ذكي للصور والأنماط للكشف المبكر عن التهديدات.",
    icon:  "ai",
  },
  {
    title: "تكامل كامل",
    desc:  "يعمل مع أليكسا وGoogle Home وجميع أجهزة المنزل الذكي.",
    icon:  "integrate",
  },
];
