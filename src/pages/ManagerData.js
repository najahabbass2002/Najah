// ManagerData.js
// بيانات تجريبية لتقارير المتضررين - تستخدم للاختبار والتطوير
// تحتوي على نماذج لتقارير بحالات مختلفة (معلقة، مقبولة، مرفوضة)

export const dummyReports = [
  {
    id: 1732123456001,
    email: "ahmad.hussein@example.com",
    username: "ahmad_h",
    firstName: "أحمد",
    fatherName: "حسين",
    lastName: "الموسوي",
    phone: "+961 76 123 456",
    city: "صور",
    address: "حي الحوش، شارع الشهداء، بناية رقم 12",
    houseStatus: "متضرر",
    repairStatus: "لم أتمكن من إصلاح المنزل بعد",
    damageDescription: "يوجد 6 شبابيك متضررة بالكامل، طول الشباك 1.8 متر وعرضه 1.2 متر. تشققات كبيرة في الجدار الشمالي بطول 4 أمتار وعرض 15 سم. السقف في غرفة المعيشة متضرر ويوجد تسريب للمياه. الباب الرئيسي بحاجة إلى استبدال كامل.",
    damageImages: [
      "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=400",
      "https://images.unsplash.com/photo-1635274992524-635d6dd44b5e?w=400",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456002,
    email: "fatima.ali@example.com",
    username: "fatima_ali",
    firstName: "فاطمة",
    fatherName: "علي",
    lastName: "حمود",
    phone: "+961 70 234 567",
    city: "النبطية",
    address: "حي الفوقا، شارع المدرسة، بناية رقم 8",
    houseStatus: "متضرر",
    repairStatus: "قمت بإصلاح المنزل",
    damageDescription: "تم إصلاح 3 شبابيك مكسورة وإعادة تأهيل الجدران المتشققة. تكلفة الإصلاح كانت 4500 دولار أمريكي شملت الشبابيك والدهان وإصلاح السقف.",
    beforeImages: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
      "https://images.unsplash.com/photo-1635274992524-635d6dd44b5e?w=400"
    ],
    invoiceImages: [
      "https://images.unsplash.com/photo-1554224311-beee2b73c628?w=400"
    ],
    afterImages: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456003,
    email: "hassan.khalil@example.com",
    username: "hassan_k",
    firstName: "حسن",
    fatherName: "خليل",
    lastName: "فضل الله",
    phone: "+961 71 345 678",
    city: "بنت جبيل",
    address: "وسط البلد، قرب المسجد الكبير، بناية رقم 25",
    houseStatus: "مهدم",
    damageDescription: "المنزل مهدم بالكامل بسبب القصف المباشر. كان المنزل مكون من طابقين ومساحته 200 متر مربع. لدي وثائق الملكية وصور قبل الهدم.",
    damageImages: [
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400",
      "https://images.unsplash.com/photo-1635274992524-635d6dd44b5e?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456004,
    email: "zahra.nasrallah@example.com",
    username: "zahra_n",
    firstName: "زهراء",
    fatherName: "محمد",
    lastName: "نصر الله",
    phone: "+961 76 456 789",
    city: "مارون الراس",
    address: "حي السوق، شارع الجنوب، بناية رقم 5",
    houseStatus: "متضرر",
    repairStatus: "قمت بإصلاح المنزل",
    damageDescription: "أضرار في المطبخ والحمام، تم استبدال البلاط والخزائن. إصلاح 4 شبابيك وباب واحد. التكلفة الإجمالية 3800 دولار.",
    beforeImages: [
      "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=400",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"
    ],
    invoiceImages: [
      "https://images.unsplash.com/photo-1554224311-beee2b73c628?w=400",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400"
    ],
    afterImages: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456005,
    email: "ali.ibrahim@example.com",
    username: "ali_ibr",
    firstName: "علي",
    fatherName: "إبراهيم",
    lastName: "بزي",
    phone: "+961 70 567 890",
    city: "صور",
    address: "حي البراد، شارع البحر، بناية رقم 18",
    houseStatus: "مطلوب كشف من مهندس",
    damageDescription: "يوجد تشققات كبيرة في الأعمدة والجدران الحاملة. أخشى من انهيار المبنى ونحتاج كشف عاجل من مهندس إنشائي لتقييم سلامة البناء.",
    damageImages: [
      "https://images.unsplash.com/photo-1635274992524-635d6dd44b5e?w=400",
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456006,
    email: "maryam.saad@example.com",
    username: "maryam_s",
    firstName: "مريم",
    fatherName: "سعد",
    lastName: "حيدر",
    phone: "+961 76 678 901",
    city: "النبطية",
    address: "حي التحتا، قرب المستشفى، بناية رقم 30",
    houseStatus: "متضرر",
    repairStatus: "لم أتمكن من إصلاح المنزل بعد",
    damageDescription: "الطابق العلوي متضرر بشكل كبير، 8 شبابيك محطمة، السقف به ثقوب، جميع الأبواب الداخلية تحتاج استبدال. تقدر التكلفة بحوالي 6000 دولار ولا أملك المبلغ حالياً.",
    damageImages: [
      "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=400",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
      "https://images.unsplash.com/photo-1635274992524-635d6dd44b5e?w=400",
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456007,
    email: "hussein.younes@example.com",
    username: "hussein_y",
    firstName: "حسين",
    fatherName: "يونس",
    lastName: "شحادة",
    phone: "+961 71 789 012",
    city: "بنت جبيل",
    address: "حي النور، شارع الحرية، بناية رقم 7",
    houseStatus: "مهدم",
    damageDescription: "المنزل دُمر بالكامل، كان مكون من 3 طوابق. العائلة حالياً نازحة عند الأقارب. المنزل كان ملكنا منذ 40 سنة.",
    damageImages: [
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400",
      "https://images.unsplash.com/photo-1635274992524-635d6dd44b5e?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456008,
    email: "amina.hamza@example.com",
    username: "amina_h",
    firstName: "أمينة",
    fatherName: "حمزة",
    lastName: "عواضة",
    phone: "+961 70 890 123",
    city: "صور",
    address: "حي الباسطة، شارع المدينة، بناية رقم 22",
    houseStatus: "متضرر",
    repairStatus: "قمت بإصلاح المنزل",
    damageDescription: "تم إصلاح 5 شبابيك، صبغ المنزل من الداخل والخارج، إصلاح الأبواب. التكلفة 2900 دولار.",
    beforeImages: [
      "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=400",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"
    ],
    invoiceImages: [
      "https://images.unsplash.com/photo-1554224311-beee2b73c628?w=400"
    ],
    afterImages: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456009,
    email: "mohammed.hasan@example.com",
    username: "mohammed_h",
    firstName: "محمد",
    fatherName: "حسن",
    lastName: "قاسم",
    phone: "+961 76 901 234",
    city: "مارون الراس",
    address: "حي الجامع، شارع الصفا، بناية رقم 14",
    houseStatus: "متضرر",
    repairStatus: "لم أتمكن من إصلاح المنزل بعد",
    damageDescription: "دمار كبير في الواجهة الأمامية، 7 شبابيك، الباب الرئيسي، وجزء من السور الخارجي. الأضرار تقدر بـ 5200 دولار.",
    damageImages: [
      "https://images.unsplash.com/photo-1635274992524-635d6dd44b5e?w=400",
      "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=400",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"
    ],
    status: "pending"
  },
  {
    id: 1732123456010,
    email: "layla.mahmoud@example.com",
    username: "layla_m",
    firstName: "ليلى",
    fatherName: "محمود",
    lastName: "درويش",
    phone: "+961 71 012 345",
    city: "النبطية",
    address: "حي السوق القديم، شارع الجمهورية، بناية رقم 9",
    houseStatus: "مطلوب كشف من مهندس",
    damageDescription: "شروخ خطيرة في الهيكل الإنشائي، انحناء في السقف، نحتاج تقييم فوري لسلامة المبنى قبل اتخاذ أي قرار بالإصلاح أو الهدم.",
    damageImages: [
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400",
      "https://images.unsplash.com/photo-1635274992524-635d6dd44b5e?w=400"
    ],
    status: "pending"
  }
];
