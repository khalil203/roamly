import type { Loc, Tour, TourCategory } from "../types";
import { L, img } from "./helpers";
import { destinations } from "./destinations";

type Meta = {
  label: Loc;
  blurb: Loc;
  highlights: Loc[];
  includes: Loc[];
  excludes: Loc[];
  multiplier: number;
};

export const CATEGORY_META: Record<TourCategory, Meta> = {
  adventure: {
    label: L("Adventure Escape", "مغامرة", "Aventure"),
    blurb: L("For travellers who prefer a story to a sun lounger.", "لمن يفضّلون القصة على كرسي الاسترخاء.", "Pour ceux qui préfèrent une histoire à un transat."),
    highlights: [
      L("A local guide who knows the shortcuts", "مرشد محلي يعرف الطرق المختصرة", "Un guide local qui connaît les raccourcis"),
      L("Small group, big adrenaline", "مجموعة صغيرة وأدرينالين كبير", "Petit groupe, grosse adrénaline"),
      L("Photo stops worth the early start", "محطات تصوير تستحق الاستيقاظ مبكرًا", "Des arrêts photo qui valent le réveil"),
      L("A proper local lunch, not a buffet", "غداء محلي حقيقي لا بوفيه", "Un vrai déjeuner local, pas un buffet")
    ],
    includes: [L("Expert local guide", "مرشد محلي خبير", "Guide local expert"), L("All equipment", "جميع المعدات", "Tout l’équipement"), L("Entrance fees", "رسوم الدخول", "Frais d’entrée"), L("Water and snacks", "ماء ووجبات خفيفة", "Eau et encas"), L("Hotel pickup", "الاستقبال من الفندق", "Transfert depuis l’hôtel")],
    excludes: [L("Travel insurance", "تأمين السفر", "Assurance voyage"), L("Personal expenses", "النفقات الشخصية", "Dépenses personnelles"), L("Tips (optional)", "البقشيش (اختياري)", "Pourboires (facultatif)"), L("Alcoholic drinks", "المشروبات الكحولية", "Boissons alcoolisées")],
    multiplier: 0.9
  },
  culture: {
    label: L("Cultural Discovery", "اكتشاف ثقافي", "Découverte culturelle"),
    blurb: L("Museums, neighbourhoods and the stories between them.", "متاحف وأحياء وحكايات بينها.", "Musées, quartiers et histoires entre les deux."),
    highlights: [
      L("Skip-the-line entry to the icons", "دخول دون انتظار إلى المعالم", "Entrée coupe-file aux incontournables"),
      L("A guide who grew up around the corner", "مرشد نشأ في الجوار", "Un guide qui a grandi dans le quartier"),
      L("Time to linger, not just photograph", "وقت للتأمل لا للتصوير فقط", "Du temps pour flâner, pas seulement photographier"),
      L("A neighbourhood lunch with the locals", "غداء شعبي مع السكان", "Un déjeuner de quartier avec les habitants")
    ],
    includes: [L("Licensed local guide", "مرشد محلي معتمد", "Guide local agréé"), L("Museum and site tickets", "تذاكر المتاحف والمواقع", "Billets musées et sites"), L("Lunch at a local restaurant", "غداء في مطعم محلي", "Déjeuner dans un restaurant local"), L("Bottled water", "مياه معبأة", "Eau en bouteille"), L("All transport", "جميع التنقلات", "Tous les transports")],
    excludes: [L("Hotel accommodation", "الإقامة في الفندق", "Hébergement"), L("Personal shopping", "التسوق الشخصي", "Achats personnels"), L("Tips (optional)", "البقشيش (اختياري)", "Pourboires (facultatif)"), L("Travel insurance", "تأمين السفر", "Assurance voyage")],
    multiplier: 0.85
  },
  food: {
    label: L("Street Food Safari", "رحلة طعام", "Safari gourmand"),
    blurb: L("A moving feast through the places locals queue for.", "وليمة متنقلة بين الأماكن التي يصطف لها السكان.", "Un festin itinérant dans les adresses où les locaux font la queue."),
    highlights: [
      L("Six to eight tastings, all hand-picked", "ست إلى ثماني تذوقات مختارة بعناية", "Six à huit dégustations choisies"),
      L("A guide who orders like a regular", "مرشد يطلب كأحد السكان", "Un guide qui commande comme un habitué"),
      L("Recipes and food maps to keep", "وصفات وخرائط طعام لتبقيها", "Recettes et cartes gourmandes à garder"),
      L("Dietary needs handled in advance", "تلبية الاحتياجات الغذائية مسبقًا", "Besoins alimentaires gérés à l’avance")
    ],
    includes: [L("All food tastings", "جميع تذوقات الطعام", "Toutes les dégustations"), L("Local guide and market walk", "مرشد محلي وجولة في السوق", "Guide local et visite du marché"), L("Reusable water bottle", "زجاجة ماء قابلة لإعادة الاستخدام", "Gourde réutilisable"), L("Food map of the city", "خريطة طعام للمدينة", "Carte gourmande de la ville")],
    excludes: [L("Drinks beyond the tasting", "مشروبات خارج التذوق", "Boissons hors dégustation"), L("Hotel pickup", "الاستقبال من الفندق", "Transfert hôtel"), L("Tips (optional)", "البقشيش (اختياري)", "Pourboires (facultatif)")],
    multiplier: 0.6
  },
  nature: {
    label: L("Nature Retreat", "استرخاء في الطبيعة", "Retraite nature"),
    blurb: L("Waterfalls, forests and air you can taste.", "شلالات وغابات وهواء يمكنك تذوقه.", "Cascades, forêts et un air qui se savoure."),
    highlights: [
      L("A full day outdoors, properly paced", "يوم كامل في الهواء الطلق بإيقاع مريح", "Une journée dehors, bien rythmée"),
      L("Hot springs or a waterfall swim", "ينابيع ساخنة أو سباحة في شلال", "Sources chaudes ou baignade sous une cascade"),
      L("Picnic with a view", "نزهة مع إطلالة", "Pique-nique avec vue"),
      L("Small groups only", "مجموعات صغيرة فقط", "Petits groupes uniquement")
    ],
    includes: [L("Local nature guide", "مرشد طبيعة محلي", "Guide nature local"), L("Park entry fees", "رسوم دخول المحمية", "Droits d’entrée du parc"), L("Picnic lunch", "غداء نزهة", "Déjeuner pique-nique"), L("Transport from the city", "النقل من المدينة", "Transport depuis la ville")],
    excludes: [L("Souvenirs", "الهدايا التذكارية", "Souvenirs"), L("Swimwear", "ملابس السباحة", "Maillots de bain"), L("Travel insurance", "تأمين السفر", "Assurance voyage")],
    multiplier: 0.8
  },
  luxury: {
    label: L("Luxury Retreat", "إقامة فاخرة", "Retraite de luxe"),
    blurb: L("The best rooms, the quietest tables, zero rushing.", "أفضل الغرف وأهدأ الطاولات وبلا عجلة.", "Les meilleures chambres, les tables les plus calmes, sans hâte."),
    highlights: [
      L("Five-star stays and private transfers", "إقامة خمس نجوم وتنقلات خاصة", "Hôtels cinq étoiles et transferts privés"),
      L("A private guide, on your schedule", "مرشد خاص حسب جدولك", "Un guide privé, à votre rythme"),
      L("Reserved tables at the good places", "طاولات محجوزة في الأماكن الجيدة", "Tables réservées aux bonnes adresses"),
      L("Spa, sunset and a slow morning", "سبا وغروب وصباح بطيء", "Spa, coucher de soleil et matinée lente")
    ],
    includes: [L("Luxury hotel stay", "إقامة في فندق فاخر", "Séjour en hôtel de luxe"), L("Private guide and driver", "مرشد وسائق خاص", "Guide et chauffeur privés"), L("Breakfast and one signature dinner", "فطور وعشاء مميز", "Petit-déjeuner et un dîner signature"), L("Airport transfers", "تنقلات المطار", "Transferts aéroport"), L("Spa credit", "رصيد سبا", "Crédit spa")],
    excludes: [L("International flights", "الرحلات الدولية", "Vols internationaux"), L("Premium alcohol", "المشروبات الفاخرة", "Alcools premium"), L("Travel insurance", "تأمين السفر", "Assurance voyage"), L("Gratuities", "الإكراميات", "Gratifications")],
    multiplier: 1.9
  },
  family: {
    label: L("Family Adventure", "مغامرة عائلية", "Aventure en famille"),
    blurb: L("Paced for small legs, big curiosity and early dinners.", "بإيقاع يناسب الأقدام الصغيرة والفضول الكبير.", "Au rythme des petites jambes et des grandes curiosités."),
    highlights: [
      L("Kid-friendly guides (and jokes)", "مرشدون لطفاء (ونكات)", "Des guides adaptés aux enfants (et des blagues)"),
      L("Hands-on activities, not long lectures", "أنشطة تفاعلية لا محاضرات طويلة", "Des activités pratiques, pas de longues conférences"),
      L("Snack stops and bathroom breaks planned", "محطات وجبات خفيفة واستراحات مخططة", "Encas et pauses prévus"),
      L("Flexible pace for tired travellers", "إيقاع مرن للمسافرين المتعبين", "Rythme flexible pour les voyageurs fatigués")
    ],
    includes: [L("Family-friendly guide", "مرشد مناسب للعائلات", "Guide familial"), L("All activities and tickets", "جميع الأنشطة والتذاكر", "Toutes les activités et billets"), L("Lunch and snacks", "غداء ووجبات خفيفة", "Déjeuner et encas"), L("Child seats on request", "مقاعد أطفال عند الطلب", "Sièges enfants sur demande")],
    excludes: [L("Stroller rental", "استئجار عربة أطفال", "Location de poussette"), L("Personal expenses", "النفقات الشخصية", "Dépenses personnelles"), L("Travel insurance", "تأمين السفر", "Assurance voyage")],
    multiplier: 0.75
  },
  romantic: {
    label: L("Romantic Escape", "رحلة رومانسية", "Évasion romantique"),
    blurb: L("Two people, a beautiful place, no group chat.", "شخصان ومكان جميل وبلا دردشة جماعية.", "Deux personnes, un lieu magnifique, loin du groupe."),
    highlights: [
      L("Private experiences for two", "تجارب خاصة لشخصين", "Des expériences privées à deux"),
      L("Sunset dinner with a view", "عشاء غروب مع إطلالة", "Dîner au coucher du soleil"),
      L("A photographer for one golden hour", "مصور لساعة ذهبية واحدة", "Un photographe pour une heure dorée"),
      L("Breakfast served late, on purpose", "فطور متأخر عن قصد", "Petit-déjeuner tardif, volontairement")
    ],
    includes: [L("Private guide", "مرشد خاص", "Guide privé"), L("Romantic dinner", "عشاء رومانسي", "Dîner romantique"), L("Couples spa session", "جلسة سبا للأزواج", "Séance spa en couple"), L("Photo session", "جلسة تصوير", "Séance photo"), L("Transfers", "التنقلات", "Transferts")],
    excludes: [L("Flights", "الرحلات الجوية", "Vols"), L("Hotel upgrade", "ترقية الغرفة", "Surclassement"), L("Travel insurance", "تأمين السفر", "Assurance voyage")],
    multiplier: 1.4
  },
  heritage: {
    label: L("Heritage Journey", "رحلة تراثية", "Voyage patrimonial"),
    blurb: L("Old stones, living stories and the people who keep them.", "حجارة قديمة وحكايات حية ومن يحفظونها.", "Vieilles pierres, histoires vivantes et ceux qui les transmettent."),
    highlights: [
      L("UNESCO sites with context, not just photos", "مواقع يونسكو مع السياق لا الصور فقط", "Sites UNESCO avec du contexte, pas seulement des photos"),
      L("Stories from local historians", "حكايات من مؤرخين محليين", "Récits d’historiens locaux"),
      L("Craft and artisan visits", "زيارات للحرفيين", "Visites d’artisans"),
      L("Respectful, unhurried exploration", "استكشاف محترم وغير متعجل", "Exploration respectueuse et sans hâte")
    ],
    includes: [L("Expert heritage guide", "مرشد تراثي خبير", "Guide patrimonial expert"), L("All site tickets", "جميع تذاكر المواقع", "Billets des sites"), L("Local lunch", "غداء محلي", "Déjeuner local"), L("Transport", "التنقل", "Transport")],
    excludes: [L("Donations", "التبرعات", "Dons"), L("Personal expenses", "النفقات الشخصية", "Dépenses personnelles"), L("Travel insurance", "تأمين السفر", "Assurance voyage")],
    multiplier: 0.8
  },
  island: {
    label: L("Island Escape", "هروب إلى الجزر", "Évasion insulaire"),
    blurb: L("Boat, breeze, snorkel, repeat.", "قارب ونسيم وغطس، ثم كرر.", "Bateau, brise, masque et tuba, on recommence."),
    highlights: [
      L("Longtail or speedboat, your choice", "قارب تقليدي أو سريع، الخيار لك", "Longtail ou speedboat, au choix"),
      L("Snorkelling stops with clear water", "محطات غطس في مياه صافية", "Arrêts snorkeling en eau claire"),
      L("Beach lunch away from the crowds", "غداء شاطئي بعيدًا عن الزحام", "Déjeuner de plage loin de la foule"),
      L("Sunset on the return leg", "غروب في طريق العودة", "Coucher de soleil au retour")
    ],
    includes: [L("Boat and captain", "قارب وقبطان", "Bateau et capitaine"), L("Snorkelling gear", "معدات الغطس", "Matériel de snorkeling"), L("Beach lunch", "غداء على الشاطئ", "Déjeuner de plage"), L("Park fees", "رسوم المحمية", "Frais de parc")],
    excludes: [L("Underwater camera", "كاميرا تحت الماء", "Caméra sous-marine"), L("Alcoholic drinks", "المشروبات الكحولية", "Boissons alcoolisées"), L("Tips", "البقشيش", "Pourboires")],
    multiplier: 0.9
  },
  city: {
    label: L("City Discovery", "اكتشاف المدينة", "Découverte urbaine"),
    blurb: L("The neighbourhoods, rooftops and late-night corners.", "الأحياء والأسطح وزوايا الليل.", "Les quartiers, les toits et les coins de nuit."),
    highlights: [
      L("A local’s route through the city", "مسار محلي عبر المدينة", "Un itinéraire de local"),
      L("Rooftop stop at golden hour", "محطة على السطح وقت الغروب", "Halte sur les toits à l’heure dorée"),
      L("Market and food-hall visits", "زيارات للأسواق وقاعات الطعام", "Marchés et halls gourmands"),
      L("Tram, metro or boat — included", "ترام أو مترو أو قارب — مشمول", "Tram, métro ou bateau — inclus")
    ],
    includes: [L("Local guide", "مرشد محلي", "Guide local"), L("Public transport pass", "بطاقة النقل العام", "Pass transports"), L("One drink with a view", "مشروب واحد مع إطلالة", "Un verre avec vue")],
    excludes: [L("Museum entries", "دخول المتاحف", "Entrées musées"), L("Shopping", "التسوق", "Achats"), L("Travel insurance", "تأمين السفر", "Assurance voyage")],
    multiplier: 0.6
  },
  desert: {
    label: L("Desert Adventure", "مغامرة صحراوية", "Aventure désertique"),
    blurb: L("Dunes, stars and the sound of nothing.", "كثبان ونجوم وصوت الصمت.", "Dunes, étoiles et le bruit du rien."),
    highlights: [
      L("Sunset drive across the dunes", "قيادة عند الغروب عبر الكثبان", "Balade dans les dunes au coucher du soleil"),
      L("Bedouin-style dinner under the stars", "عشاء على الطريقة البدوية تحت النجوم", "Dîner bédouin sous les étoiles"),
      L("Stargazing with an expert", "مراقبة النجوم مع خبير", "Observation des étoiles avec un expert"),
      L("Camel or 4x4, as you prefer", "جمل أو سيارة دفع رباعي كما تفضل", "Chameau ou 4x4, selon votre préférence")
    ],
    includes: [L("4x4 and driver", "سيارة دفع رباعي وسائق", "4x4 et chauffeur"), L("Desert dinner", "عشاء صحراوي", "Dîner au désert"), L("Stargazing session", "جلسة رصد نجوم", "Séance d’observation"), L("Pickup from your hotel", "الاستقبال من الفندق", "Transfert depuis l’hôtel")],
    excludes: [L("Alcohol", "الكحول", "Alcool"), L("Quad bike rental", "استئجار دراجة رباعية", "Location de quad"), L("Travel insurance", "تأمين السفر", "Assurance voyage")],
    multiplier: 1.0
  },
  water: {
    label: L("Water Adventure", "متعة المياه", "Aventure aquatique"),
    blurb: L("Dive, paddle or sail — just get in the water.", "غطس أو تجديف أو إبحار — فقط ادخل الماء.", "Plongez, pagayez ou naviguez : entrez dans l’eau."),
    highlights: [
      L("Marine guide and full gear", "مرشد بحري ومعدات كاملة", "Guide marin et matériel complet"),
      L("Two dive or snorkel sites", "موقعا غوص أو غطس", "Deux sites de plongée ou snorkeling"),
      L("Lunch on board", "غداء على متن القارب", "Déjeuner à bord"),
      L("Small groups, big visibility", "مجموعات صغيرة ورؤية واضحة", "Petits groupes, belle visibilité")
    ],
    includes: [L("Boat and crew", "قارب وطاقم", "Bateau et équipage"), L("Snorkel or dive gear", "معدات غطس أو غوص", "Matériel de plongée"), L("Lunch and water", "غداء وماء", "Déjeuner et eau"), L("Marine park fees", "رسوم المحمية البحرية", "Frais de parc marin")],
    excludes: [L("Dive certification course", "دورة شهادة الغوص", "Cours de certification"), L("Underwater photos", "صور تحت الماء", "Photos sous-marines"), L("Tips", "البقشيش", "Pourboires")],
    multiplier: 1.1
  }
};

const GALLERY_EXTRA: Record<string, string[]> = {
  bangkok: ["hotels/mandarin-bangkok.webp", "dest/chiang-mai.webp"],
  phuket: ["hotels/sri-panwa.webp", "dest/krabi.webp"],
  krabi: ["dest/phuket.webp", "hotels/sri-panwa.webp"],
  "chiang-mai": ["dest/bangkok.webp", "hotels/mandarin-bangkok.webp"],
  paris: ["hotels/four-seasons-paris.webp", "dest/nice.webp"],
  nice: ["hotels/negresco.webp", "dest/lyon.webp"],
  lyon: ["dest/paris.webp", "hotels/four-seasons-paris.webp"],
  dubai: ["hotels/burj-al-arab.webp", "dest/abu-dhabi.webp"],
  "abu-dhabi": ["hotels/qasr-al-sarab.webp", "dest/dubai.webp"],
  riyadh: ["dest/alula.webp", "hotels/habitas-alula.webp"],
  alula: ["hotels/habitas-alula.webp", "dest/riyadh.webp"],
  jeddah: ["dest/riyadh.webp", "dest/alula.webp"],
  kyoto: ["hotels/hoshinoya-kyoto.webp", "dest/paris.webp"],
  maldives: ["hotels/soneva-jani.webp", "dest/phuket.webp"],
  zermatt: ["hotels/chalet-zermatt.webp", "dest/paris.webp"],
  marrakech: ["hotels/riad-marrakech.webp", "dest/jeddah.webp"],
  amalfi: ["hotels/il-san-pietro.webp", "dest/nice.webp"],
  istanbul: ["dest/nice.webp", "hotels/il-san-pietro.webp"]
};

const LANGS: Record<string, string[]> = {
  thailand: ["en", "ar", "fr", "th"],
  france: ["en", "ar", "fr"],
  "united arab emirates": ["en", "ar", "fr"],
  "saudi arabia": ["en", "ar"],
  japan: ["en", "ar", "ja"],
  maldives: ["en", "ar", "fr"],
  switzerland: ["en", "ar", "fr", "de"],
  morocco: ["en", "ar", "fr"],
  italy: ["en", "ar", "fr", "it"],
  türkiye: ["en", "ar", "fr", "tr"]
};

const SPECS: [string, TourCategory, number, number, "group" | "private", Tour["badge"]?, number?][] = [
  ["bangkok", "culture", 3, 890, "group", "bestseller"],
  ["bangkok", "food", 1, 110, "group", "bestseller"],
  ["bangkok", "city", 2, 260, "private"],
  ["phuket", "island", 1, 180, "group", "bestseller"],
  ["phuket", "luxury", 4, 1290, "private", undefined, 1490],
  ["krabi", "adventure", 3, 540, "group"],
  ["krabi", "island", 1, 150, "group"],
  ["chiang-mai", "nature", 3, 480, "group", "new"],
  ["chiang-mai", "family", 3, 560, "private"],
  ["chiang-mai", "culture", 2, 320, "group"],
  ["paris", "romantic", 4, 1480, "private", "bestseller", 1680],
  ["paris", "food", 1, 190, "group"],
  ["paris", "culture", 3, 690, "group"],
  ["nice", "luxury", 3, 980, "private"],
  ["lyon", "food", 2, 420, "group"],
  ["dubai", "luxury", 4, 1590, "private", "bestseller", 1790],
  ["dubai", "desert", 1, 150, "group"],
  ["abu-dhabi", "heritage", 2, 380, "group"],
  ["abu-dhabi", "family", 2, 460, "private"],
  ["riyadh", "heritage", 2, 360, "group"],
  ["alula", "desert", 3, 920, "group", "new"],
  ["jeddah", "food", 1, 140, "group"],
  ["kyoto", "culture", 5, 1580, "group", "bestseller"],
  ["kyoto", "food", 2, 420, "group"],
  ["maldives", "luxury", 4, 2890, "private", "offer", 3290],
  ["maldives", "water", 3, 1690, "group"],
  ["zermatt", "adventure", 4, 1890, "group"],
  ["marrakech", "culture", 4, 780, "group"],
  ["amalfi", "romantic", 4, 1690, "private", "offer", 1890],
  ["istanbul", "heritage", 3, 690, "group"],
  ["istanbul", "food", 1, 140, "group", "bestseller"]
];

const allTours: Tour[] = SPECS.filter(([destId]) => destinations.some((d) => d.id === destId)).map(([destId, category, days, price, groupType, badge, oldPrice], i) => {
  const d = destinations.find((x) => x.id === destId)!;
  const meta = CATEGORY_META[category];
  const title: Loc = {
    en: `${d.name.en} ${meta.label.en}`,
    ar: `${meta.label.ar} في ${d.name.ar}`,
    fr: `${d.name.fr} · ${meta.label.fr}`
  };
  const extra = GALLERY_EXTRA[destId] || [];
  return {
    id: `tour-${String(i + 1).padStart(2, "0")}`,
    slug: `${destId}-${category}-${i + 1}`,
    title,
    destinationId: destId,
    category,
    image: d.image,
    gallery: [d.image, ...extra.map((p) => img(p))],
    days,
    price,
    oldPrice,
    rating: Math.min(5, Math.round((4.5 + ((i * 7) % 5) / 10) * 10) / 10),
    reviews: 48 + ((i * 137) % 900),
    capacity: groupType === "private" ? 8 : 14,
    groupType,
    languages: LANGS[d.country.en.toLowerCase()] || ["en", "ar", "fr"],
    featured: [0, 1, 3, 4, 6, 8].includes(i),
    badge,
    published: true,
    createdAt: new Date(2026, 0, 4 + i * 3).toISOString()
  };
});

export const tours = allTours.filter((t) => destinations.some((d) => d.id === t.destinationId));
export const tourBySlug = (slug: string) => tours.find((t) => t.slug === slug);

export function tourTitle(t: Tour, lang: "ar" | "fr" | "en") {
  return t.title[lang];
}

export function tourMeetingPoint(t: Tour, lang: "ar" | "fr" | "en") {
  const d = destinations.find((x) => x.id === t.destinationId)!;
  if (lang === "ar") return `نقطة التجمع في وسط ${d.name.ar}، وتُرسل التفاصيل مع تأكيد الحجز.`;
  if (lang === "fr") return `Point de rendez-vous au centre de ${d.name.fr}; les détails sont envoyés avec la confirmation.`;
  return `Central meeting point in ${d.name.en}; full details are sent with your confirmation.`;
}
