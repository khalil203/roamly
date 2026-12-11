import type { Destination } from "../types";
import { L, img } from "./helpers";

const allDestinations: Destination[] = [
  {
    id: "bangkok", name: L("Bangkok", "بانكوك", "Bangkok"), country: L("Thailand", "تايلاند", "Thaïlande"),
    region: "asia", style: ["culture", "food", "city"],
    tagline: L("Temples, tuk-tuks and midnight noodles.", "معابد وتوك توك ونودلز منتصف الليل.", "Temples, tuk-tuks et nouilles de minuit."),
    description: L(
      "Bangkok runs on contradiction: gilded temples beside glass towers, canal boats racing the skytrain, and the best meal of your trip served on a plastic stool. Stay for the river at dusk, when the city turns gold and the night markets wake up.",
      "بانكوك مدينة التناقضات: معابد ذهبية بجانب أبراج زجاجية، وقوارب في الأنهار تسابق القطارات، وأشهى وجبة في رحلتك تُقدَّم على كرسي بلاستيكي. ابقَ حتى الغروب حين يتحول المدينة إلى الذهب وتستيقظ الأسواق الليلية.",
      "Bangkok vit de contrastes : temples dorés face aux tours de verre, bateaux sur les canaux et le meilleur repas du voyage servi sur un tabouret en plastique. Restez au coucher du soleil, quand la ville se pare d’or et que les marchés de nuit s’éveillent."
    ),
    bestTime: L("November to February", "نوفمبر إلى فبراير", "De novembre à février"),
    attractions: [L("Wat Arun", "وات أرون", "Wat Arun"), L("Grand Palace", "القصر الكبير", "Le Grand Palais"), L("Chatuchak Market", "سوق تشاتوتشاك", "Marché de Chatuchak")],
    activities: ["temples", "streetFood", "boats", "nightlife", "markets", "wellness"],
    image: img("dest/bangkok.webp"), coords: [13.7563, 100.5018], rating: 4.8, priceFrom: 890, featured: true
  },
  {
    id: "phuket", name: L("Phuket", "بوكيت", "Phuket"), country: L("Thailand", "تايلاند", "Thaïlande"),
    region: "asia", style: ["beach", "luxury", "family"],
    tagline: L("Turquoise bays and barefoot luxury.", "خلجان فيروزية ورفاهية حافية.", "Baies turquoise et luxe pieds nus."),
    description: L(
      "Phuket is the island that has everything: long white beaches, hidden coves, hilltop villas and an old town of pastel shophouses. Sail out at sunrise, eat seafood by the water, and let the Andaman Sea set the pace.",
      "بوكيت جزيرة تملك كل شيء: شواطئ بيضاء طويلة، وخلجان خفية، وفيلات على التلال، وبلدة قديمة بمنازل ملونة. أبحر عند الفجر، وتناول المأكولات البحرية بجوار الماء، ودع بحر أندامان يحدد إيقاعك.",
      "Phuket a tout : de longues plages blanches, des criques cachées, des villas sur les hauteurs et une vieille ville aux maisons pastel. Partez en mer à l’aube, dînez de fruits de mer et laissez la mer d’Andaman donner le rythme."
    ),
    bestTime: L("November to April", "نوفمبر إلى أبريل", "De novembre à avril"),
    attractions: [L("Phi Phi Islands", "جزر بي بي", "Îles Phi Phi"), L("Old Town", "البلدة القديمة", "Vieille ville"), L("Promthep Cape", "رأس برومثيب", "Cap Promthep")],
    activities: ["beaches", "islands", "diving", "boats", "streetFood", "wellness"],
    image: img("dest/phuket.webp"), coords: [7.8804, 98.3923], rating: 4.7, priceFrom: 940, featured: true
  },
  {
    id: "krabi", name: L("Krabi", "كرابي", "Krabi"), country: L("Thailand", "تايلاند", "Thaïlande"),
    region: "asia", style: ["beach", "adventure", "nature"],
    tagline: L("Limestone cliffs and emerald water.", "منحدرات جيرية ومياه زمردية.", "Falaises calcaires et eau émeraude."),
    description: L(
      "Krabi is Thailand’s adventure playground, where limestone karsts rise straight from the sea and hidden lagoons wait behind cliffs. Rock climb at Railay, kayak through mangroves, then watch the sun drop behind the islands.",
      "كرابي هي ساحة المغامرات في تايلاند، حيث ترتفع صخور الجير من البحر وتختبئ البحيرات خلف المنحدرات. تسلّق الصخور في رايلي، وجدف بين أشجار المانغروف، ثم شاهد الشمس تغيب خلف الجزر.",
      "Krabi est le terrain de jeu de la Thaïlande : falaises calcaires surgies de la mer et lagunes cachées. Escaladez à Railay, pagayez dans la mangrove et regardez le soleil disparaître derrière les îles."
    ),
    bestTime: L("November to March", "نوفمبر إلى مارس", "De novembre à mars"),
    attractions: [L("Railay Beach", "شاطئ رايلي", "Plage de Railay"), L("Tiger Cave Temple", "معبد كهف النمر", "Temple de la Grotte du Tigre"), L("Emerald Pool", "البحيرة الزمردية", "Piscine d’émeraude")],
    activities: ["beaches", "hiking", "islands", "diving", "adventure", "photography"],
    image: img("dest/krabi.webp"), coords: [8.0863, 98.9063], rating: 4.8, priceFrom: 760, featured: true
  },
  {
    id: "chiang-mai", name: L("Chiang Mai", "شيانغ ماي", "Chiang Mai"), country: L("Thailand", "تايلاند", "Thaïlande"),
    region: "asia", style: ["culture", "nature", "family"],
    tagline: L("Mountain air and temple bells.", "هواء الجبال وأجراس المعابد.", "Air des montagnes et cloches des temples."),
    description: L(
      "Chiang Mai is Thailand’s northern soul: walled old town, hundreds of temples, and misty mountains an hour away. Wake early for monks collecting alms, spend the afternoon with elephants, and finish at a night market full of northern curry.",
      "شيانغ ماي هي روح تايلاند الشمالية: بلدة قديمة مسوَّرة ومئات المعابد وجبال ضبابية على بعد ساعة. استيقظ مبكرًا لصدقات الرهبان، واقضِ العصر مع الأفيال، واختم في سوق ليلي مليء بكاري الشمال.",
      "Chiang Mai est l’âme du Nord thaïlandais : vieille ville fortifiée, des centaines de temples et des montagnes brumeuses. Levez-vous pour les moines, passez l’après-midi avec les éléphants et finissez au marché de nuit."
    ),
    bestTime: L("November to February", "نوفمبر إلى فبراير", "De novembre à février"),
    attractions: [L("Doi Suthep", "دوي سوتيب", "Doi Suthep"), L("Old City", "المدينة القديمة", "Vieille ville"), L("Night Bazaar", "البازار الليلي", "Bazar de nuit")],
    activities: ["temples", "elephants", "hiking", "markets", "coffee", "wellness"],
    image: img("dest/chiang-mai.webp"), coords: [18.7883, 98.9853], rating: 4.9, priceFrom: 620, featured: true
  },
  {
    id: "paris", name: L("Paris", "باريس", "Paris"), country: L("France", "فرنسا", "France"),
    region: "europe", style: ["romantic", "culture", "luxury"],
    tagline: L("The city that invented the long lunch.", "المدينة التي اخترعت الغداء الطويل.", "La ville qui a inventé le déjeuner qui dure."),
    description: L(
      "Paris is best when you stop trying to see everything: a morning in one museum, a long lunch, an aimless walk along the Seine. Let the light do the work, and save room for a croissant you will think about for years.",
      "باريس تكون أجمل عندما تتوقف عن محاولة رؤية كل شيء: صباح في متحف واحد، وغداء طويل، ونزهة بلا هدف على ضفاف السين. دع الضوء يفعل الباقي، واحتفظ بمساحة لكرواسان ستتذكره لسنوات.",
      "Paris est plus belle quand on cesse de tout voir : une matinée dans un musée, un long déjeuner, une balade sans but le long de la Seine. Laissez la lumière faire le reste et gardez de la place pour un croissant inoubliable."
    ),
    bestTime: L("April to June, September to October", "أبريل إلى يونيو، سبتمبر إلى أكتوبر", "D’avril à juin, de septembre à octobre"),
    attractions: [L("Eiffel Tower", "برج إيفل", "Tour Eiffel"), L("Louvre Museum", "متحف اللوفر", "Musée du Louvre"), L("Montmartre", "مونمارتر", "Montmartre")],
    activities: ["museums", "art", "foodMarkets", "shopping", "architecture", "coffee"],
    image: img("dest/paris.webp"), coords: [48.8566, 2.3522], rating: 4.8, priceFrom: 1250, featured: true
  },
  {
    id: "nice", name: L("Nice", "نيس", "Nice"), country: L("France", "فرنسا", "France"),
    region: "europe", style: ["beach", "luxury", "romantic"],
    tagline: L("Riviera light, Mediterranean appetite.", "ضوء الريفييرا وشهية البحر المتوسط.", "Lumière de la Riviera, appétit méditerranéen."),
    description: L(
      "Nice is the Riviera without the attitude: a pebble beach in the middle of town, a morning market full of olives and flowers, and ochre buildings that glow at sunset. Use it as a base for Cannes, Monaco and the hill villages.",
      "نيس هي الريفييرا بلا تكلف: شاطئ حصى في وسط المدينة، وسوق صباحي مليء بالزيتون والزهور، ومبانٍ بلون المغرة تتوهج عند الغروب. اجعلها قاعدة لزيارة كان وموناكو وقرى التلال.",
      "Nice, c’est la Riviera sans chichis : une plage de galets en centre-ville, un marché matinal d’olives et de fleurs, et des façades ocre qui s’embrasent au coucher du soleil. Base idéale pour Cannes, Monaco et les villages perchés."
    ),
    bestTime: L("May to June, September", "مايو إلى يونيو، سبتمبر", "De mai à juin, septembre"),
    attractions: [L("Promenade des Anglais", "ممشى الإنجليز", "Promenade des Anglais"), L("Old Town", "البلدة القديمة", "Vieille ville"), L("Castle Hill", "تل القلعة", "Colline du Château")],
    activities: ["beaches", "foodMarkets", "museums", "boats", "photography", "coffee"],
    image: img("dest/nice.webp"), coords: [43.7102, 7.262], rating: 4.6, priceFrom: 980
  },
  {
    id: "lyon", name: L("Lyon", "ليون", "Lyon"), country: L("France", "فرنسا", "France"),
    region: "europe", style: ["food", "culture", "city"],
    tagline: L("France’s capital of appetite.", "عاصمة الشهية في فرنسا.", "La capitale française de l’appétit."),
    description: L(
      "Lyon is where France goes to eat. Between the bouchons, the covered food halls and the Beaujolais vineyards next door, it is a city best explored with a fork and a tram ticket. The old town climbs a hill; the views repay the stairs.",
      "ليون هي وجهة فرنسا لتناول الطعام. بين مطاعم البوشون وأسواق الطعام المغطاة وكروم بوجوليه المجاورة، أفضل طريقة لاكتشافها هي بالشوكة وتذكرة الترام. البلدة القديمة تتسلق تلًا، والإطلالات تستحق الدرج.",
      "Lyon est la destination gastronomique de la France. Entre bouchons, halles couvertes et vignobles du Beaujolais, la ville se découvre avec une fourchette et un ticket de tram. La vieille ville grimpe une colline : la vue mérite l’effort."
    ),
    bestTime: L("May to October", "مايو إلى أكتوبر", "De mai à octobre"),
    attractions: [L("Vieux Lyon", "ليون القديمة", "Vieux Lyon"), L("Les Halles Paul Bocuse", "أسواق بول بوكوز", "Halles Paul Bocuse"), L("Fourvière Basilica", "بازيليك فورفيير", "Basilique de Fourvière")],
    activities: ["foodMarkets", "museums", "architecture", "history", "coffee", "shopping"],
    image: img("dest/lyon.webp"), coords: [45.764, 4.8357], rating: 4.7, priceFrom: 890
  },
  {
    id: "dubai", name: L("Dubai", "دبي", "Dubaï"), country: L("United Arab Emirates", "الإمارات العربية المتحدة", "Émirats arabes unis"),
    region: "middle-east", style: ["luxury", "city", "family"],
    tagline: L("Skyline drama, desert silence.", "دراما الأفق وصمت الصحراء.", "Drame vertical, silence du désert."),
    description: L(
      "Dubai does everything at full volume: the world’s tallest tower, a indoor ski slope, gold markets and beach clubs. Then, forty minutes away, the desert goes quiet and the city feels like a rumour. Do both in one trip.",
      "دبي تفعل كل شيء بأعلى صوت: أطول برج في العالم، ومنحدر تزلج داخلي، وأسواق ذهب، ونوادٍ شاطئية. وعلى بعد أربعين دقيقة يصمت الصحراء فتبدو المدينة كأنها شائعة. جرّب الاثنين في رحلة واحدة.",
      "Dubaï vit à plein volume : la plus haute tour du monde, une piste de ski indoor, des souks d’or et des beach clubs. À quarante minutes, le désert se fait silencieux et la ville devient une rumeur. Faites les deux."
    ),
    bestTime: L("November to March", "نوفمبر إلى مارس", "De novembre à mars"),
    attractions: [L("Burj Khalifa", "برج خليفة", "Burj Khalifa"), L("Dubai Creek", "خور دبي", "Crique de Dubaï"), L("Desert Reserve", "محمية الصحراء", "Réserve du désert")],
    activities: ["shopping", "desert", "beaches", "architecture", "nightlife", "wellness"],
    image: img("dest/dubai.webp"), coords: [25.2048, 55.2708], rating: 4.8, priceFrom: 990, featured: true
  },
  {
    id: "abu-dhabi", name: L("Abu Dhabi", "أبوظبي", "Abou Dabi"), country: L("United Arab Emirates", "الإمارات العربية المتحدة", "Émirats arabes unis"),
    region: "middle-east", style: ["culture", "luxury", "family"],
    tagline: L("The capital, calmly magnificent.", "العاصمة، بعظمة هادئة.", "La capitale, calmement majestueuse."),
    description: L(
      "Abu Dhabi is Dubai’s quieter, more cultural sibling: the white marble of the Grand Mosque, the Louvre’s woven dome, and mangroves where flamingos feed at dawn. A city that rewards an unhurried itinerary.",
      "أبوظبي هي الشقيقة الأكثر هدوءًا وثقافة: رخام المسجد الكبير الأبيض، وقبة اللوفر المنسوجة، وأشجار المانغروف حيث تتغذى طيور الفلامنغو عند الفجر. مدينة تكافئ البرنامج غير المتعجل.",
      "Abou Dabi est la sœur calme et cultivée de Dubaï : marbre blanc de la Grande Mosquée, dôme tressé du Louvre et mangroves où les flamants se nourrissent à l’aube. Une ville qui récompense les itinéraires sans hâte."
    ),
    bestTime: L("November to March", "نوفمبر إلى مارس", "De novembre à mars"),
    attractions: [L("Sheikh Zayed Grand Mosque", "مسجد الشيخ زايد الكبير", "Grande Mosquée Cheikh Zayed"), L("Louvre Abu Dhabi", "لوفر أبوظبي", "Louvre Abou Dabi"), L("Mangrove Reserve", "محمية المانغروف", "Réserve de mangrove")],
    activities: ["architecture", "museums", "family", "desert", "photography", "wellness"],
    image: img("dest/abu-dhabi.webp"), coords: [24.4539, 54.3773], rating: 4.7, priceFrom: 870
  },
  {
    id: "riyadh", name: L("Riyadh", "الرياض", "Riyad"), country: L("Saudi Arabia", "المملكة العربية السعودية", "Arabie saoudite"),
    region: "middle-east", style: ["heritage", "culture", "city"],
    tagline: L("Old forts, new horizons.", "حصون قديمة وآفاق جديدة.", "Vieux forts, nouveaux horizons."),
    description: L(
      "Riyadh is changing faster than almost any capital on earth. The mud-brick fort at its heart still stands, while futuristic towers rise around it. Explore the museums, the old souks and the canyon-edge views of the Tuwaiq escarpment.",
      "الرياض تتغير أسرع من أي عاصمة تقريبًا. لا يزال حصن الطين في قلبها قائمًا بينما ترتفع حوله الأبراج المستقبلية. استكشف المتاحف والأسواق القديمة وإطلالات حافة وادي تويع.",
      "Riyad change plus vite que presque toutes les capitales. Le fort en terre demeure au centre, entouré de tours futuristes. Explorez les musées, les vieux souks et les panoramas de l’escarpement de Tuwaiq."
    ),
    bestTime: L("November to March", "نوفمبر إلى مارس", "De novembre à mars"),
    attractions: [L("Masmak Fortress", "قصر المصمك", "Forteresse Masmak"), L("Diriyah", "الدرعية", "Diriyah"), L("Edge of the World", "حافة العالم", "Bord du monde")],
    activities: ["history", "museums", "souks", "desert", "architecture", "coffee"],
    image: img("dest/riyadh.webp"), coords: [24.7136, 46.6753], rating: 4.6, priceFrom: 840
  },
  {
    id: "alula", name: L("AlUla", "العُلا", "AlUla"), country: L("Saudi Arabia", "المملكة العربية السعودية", "Arabie saoudite"),
    region: "middle-east", style: ["heritage", "adventure", "luxury"],
    tagline: L("Ancient tombs under a desert sky.", "مقابر قديمة تحت سماء الصحراء.", "Tombes antiques sous un ciel désertique."),
    description: L(
      "AlUla is the trip people come home talking about: Hegra’s carved tombs, elephant-shaped rock formations, and a desert so still you can hear the wind change direction. Go before it becomes the world’s worst-kept secret.",
      "العُلا هي الرحلة التي يتحدث عنها الناس بعد عودتهم: مقابر الحِجر المنحوتة، وتشكيلات صخرية على شكل فيل، وصحراء هادئة لدرجة أنك تسمع الريح تغيّر اتجاهها. اذهب قبل أن تصبح أشهر سر في العالم.",
      "AlUla est le voyage dont on parle au retour : tombes sculptées de Hegra, formations rocheuses en forme d’éléphant et un désert si calme qu’on entend le vent changer de direction. Partez avant que le secret soit éventé."
    ),
    bestTime: L("October to April", "أكتوبر إلى أبريل", "D’octobre à avril"),
    attractions: [L("Hegra", "الحِجر", "Hegra"), L("Elephant Rock", "صخرة الفيل", "Rocher de l’Éléphant"), L("AlUla Old Town", "بلدة العُلا القديمة", "Vieille ville d’AlUla")],
    activities: ["history", "desert", "photography", "hiking", "stargazing", "adventure"],
    image: img("dest/alula.webp"), coords: [26.6085, 37.9232], rating: 4.9, priceFrom: 1090, featured: true
  },
  {
    id: "jeddah", name: L("Jeddah", "جدة", "Djeddah"), country: L("Saudi Arabia", "المملكة العربية السعودية", "Arabie saoudite"),
    region: "middle-east", style: ["heritage", "food", "city"],
    tagline: L("The Red Sea’s unhurried gateway.", "بوابة البحر الأحمر الهادئة.", "La porte tranquille de la mer Rouge."),
    description: L(
      "Jeddah is the most relaxed city in Saudi Arabia: coral-stone houses in Al-Balad, fish markets at dawn, and a Corniche built for long evening walks. It is a place for grazing, people-watching and sea air.",
      "جدة هي أكثر مدن السعودية هدوءًا: منازل الحجر المرجاني في البلد، وأسواق السمك عند الفجر، وكورنيش صُمم للمشي الطويل مساءً. مكان للتذوق ومراقبة الناس وهواء البحر.",
      "Djeddah est la ville la plus détendue d’Arabie saoudite : maisons de corail d’Al-Balad, marchés aux poissons à l’aube et Corniche pensée pour les longues promenades du soir. Un lieu pour grignoter et respirer la mer."
    ),
    bestTime: L("November to March", "نوفمبر إلى مارس", "De novembre à mars"),
    attractions: [L("Al-Balad", "البلد", "Al-Balad"), L("Jeddah Corniche", "كورنيش جدة", "Corniche de Djeddah"), L("Fish Market", "سوق السمك", "Marché aux poissons")],
    activities: ["history", "foodMarkets", "beaches", "photography", "coffee", "boats"],
    image: img("dest/jeddah.webp"), coords: [21.4858, 39.1925], rating: 4.5, priceFrom: 760
  },
  {
    id: "kyoto", name: L("Kyoto", "كيوتو", "Kyoto"), country: L("Japan", "اليابان", "Japon"),
    region: "asia", style: ["culture", "nature", "romantic"],
    tagline: L("A thousand years, one careful cup of tea.", "ألف عام وفنجان شاي متأنٍ.", "Mille ans, une tasse de thé."),
    description: L(
      "Kyoto is Japan at its most considered: moss gardens, wooden teahouses and a river that runs through the middle of the old capital. Walk the philosopher’s path, eat kaiseki, and learn why a single maple leaf can stop a crowd.",
      "كيوتو هي اليابان في أرقى صورها: حدائق الطحالب وبيوت الشاي الخشبية ونهر يعبر وسط العاصمة القديمة. امشِ على طريق الفيلسوف، وتناول الكايسيكي، واعرف لماذا توقف ورقة قيقب واحدة حشدًا.",
      "Kyoto, c’est le Japon contemplatif : jardins de mousse, maisons de thé en bois et une rivière au cœur de l’ancienne capitale. Suivez le chemin du Philosophe, goûtez au kaiseki et comprenez pourquoi une feuille d’érable arrête une foule."
    ),
    bestTime: L("March to May, October to November", "مارس إلى مايو، أكتوبر إلى نوفمبر", "De mars à mai, d’octobre à novembre"),
    attractions: [L("Kinkaku-ji", "كينكاكو-جي", "Kinkaku-ji"), L("Fushimi Inari", "فوشيمي إيناري", "Fushimi Inari"), L("Arashiyama Bamboo Grove", "غابة الخيزران", "Bambouseraie d’Arashiyama")],
    activities: ["temples", "gardens", "tea", "foodMarkets", "history", "photography"],
    image: img("dest/kyoto.webp"), coords: [35.0116, 135.7681], rating: 4.9, priceFrom: 1190, featured: true
  },
  {
    id: "maldives", name: L("Maldives", "المالديف", "Maldives"), country: L("Maldives", "المالديف", "Maldives"),
    region: "indian-ocean", style: ["luxury", "beach", "romantic"],
    tagline: L("One island, one horizon, no hurry.", "جزيرة واحدة وأفق واحد بلا عجلة.", "Une île, un horizon, aucune hâte."),
    description: L(
      "The Maldives is not a destination, it is a decision to stop. Wake up over water, snorkel with turtles before breakfast, and spend the afternoon deciding whether to move to the hammock or the shade. Repeat until calm.",
      "المالديف ليست وجهة بقدر ما هي قرار بالتوقف. استيقظ فوق الماء، واسبح مع السلاحف قبل الفطور، واقضِ العصر في اختيار الأرجوحة أو الظل. كرر حتى تشعر بالهدوء.",
      "Les Maldives ne sont pas une destination, mais une décision de s’arrêter. Réveillez-vous sur l’eau, nagez avec les tortues avant le petit-déjeuner et choisissez entre hamac et ombre. Répétez jusqu’au calme."
    ),
    bestTime: L("November to April", "نوفمبر إلى أبريل", "De novembre à avril"),
    attractions: [L("Overwater Villas", "الفيلات المائية", "Villas sur l’eau"), L("Coral Reefs", "الشعاب المرجانية", "Récifs coralliens"), L("Sandbank Picnics", "نزهات الرمل", "Pique-niques sur banc de sable")],
    activities: ["beaches", "diving", "wellness", "islands", "boats", "photography"],
    image: img("dest/maldives.webp"), coords: [3.2028, 73.2207], rating: 4.9, priceFrom: 1890, featured: true
  },
  {
    id: "zermatt", name: L("Zermatt", "تسيرمات", "Zermatt"), country: L("Switzerland", "سويسرا", "Suisse"),
    region: "europe", style: ["nature", "adventure", "luxury"],
    tagline: L("A car-free village beneath the Matterhorn.", "قرية بلا سيارات تحت مادة الماترهورن.", "Un village sans voitures sous le Cervin."),
    description: L(
      "Zermatt is the Alps with the volume turned down: electric taxis, wooden chalets, and the Matterhorn watching over everything. Ski in winter, hike in summer, and eat fondue as if it were a competitive sport.",
      "تسيرمات هي جبال الألب بهدوء: سيارات كهربائية وبيوت خشبية وقمة الماترهورن تراقب كل شيء. تزلج شتاءً، وامشِ صيفًا، وتناول الفوندو كأنه رياضة تنافسية.",
      "Zermatt, ce sont les Alpes en mode discret : taxis électriques, chalets en bois et le Cervin en majesté. Ski en hiver, randonnée en été et fondue comme un sport de compétition."
    ),
    bestTime: L("December to March, June to September", "ديسمبر إلى مارس، يونيو إلى سبتمبر", "De décembre à mars, de juin à septembre"),
    attractions: [L("Matterhorn", "الماترهورن", "Cervin"), L("Gornergrat", "غورنرغرات", "Gornergrat"), L("Old Village", "القرية القديمة", "Vieille village")],
    activities: ["skiing", "hiking", "mountains", "wellness", "photography", "adventure"],
    image: img("dest/zermatt.webp"), coords: [46.0207, 7.7491], rating: 4.8, priceFrom: 1490, featured: true
  },
  {
    id: "marrakech", name: L("Marrakech", "مراكش", "Marrakech"), country: L("Morocco", "المغرب", "Maroc"),
    region: "africa", style: ["culture", "food", "adventure"],
    tagline: L("Sensory overload, in the best way.", "فوضى حسية بأجمل معنى.", "Surcharge sensorielle, dans le bon sens."),
    description: L(
      "Marrakech is a city you feel before you see: spice, smoke, drumbeats and the call to prayer weaving through the medina. Get lost on purpose, drink mint tea on a rooftop, and let the souks do their thing.",
      "مراكش مدينة تشعر بها قبل أن تراها: التوابل والدخان وطبول الأحياء والأذان تتشابك في المدينة القديمة. تُه بلا خوف، واشرب الشاي بالنعناع على سطح، ودع الأسواق تفعل فعلها.",
      "Marrakech se ressent avant de se voir : épices, fumées, tambours et appel à la prière dans la médina. Perdez-vous volontairement, buvez un thé à la menthe sur un toit et laissez les souks faire le reste."
    ),
    bestTime: L("March to May, September to November", "مارس إلى مايو، سبتمبر إلى نوفمبر", "De mars à mai, de septembre à novembre"),
    attractions: [L("Jemaa el-Fnaa", "ساحة جامع الفنا", "Jemaa el-Fna"), L("Majorelle Garden", "حديقة ماجوريل", "Jardin Majorelle"), L("Atlas Mountains", "جبال الأطلس", "Montagnes de l’Atlas")],
    activities: ["souks", "foodMarkets", "history", "desert", "photography", "gardens"],
    image: img("dest/marrakech.webp"), coords: [31.6295, -7.9811], rating: 4.7, priceFrom: 780, featured: true
  },
  {
    id: "amalfi", name: L("Amalfi Coast", "ساحل أمالفي", "Côte amalfitaine"), country: L("Italy", "إيطاليا", "Italie"),
    region: "europe", style: ["romantic", "luxury", "beach"],
    tagline: L("Cliffside villages and lemon-scented air.", "قرى على المنحدرات وهواء برائحة الليمون.", "Villages perchés et air parfumé au citron."),
    description: L(
      "The Amalfi Coast is a horizontal postcard: pastel villages stacked above the sea, lemon groves behind them, and a road that demands your full attention. Take the ferry, swim off the rocks, and eat pasta with clams at least once a day.",
      "ساحل أمالفي بطاقة بريدية أفقية: قرى بألوان الباستيل فوق البحر، وبساتين ليمون خلفها، وطريق يتطلب انتباهك الكامل. اركب العبّارة، واسبح من الصخور، وتناول المعكرونة بالمحار مرة يوميًا على الأقل.",
      "La côte amalfitaine est une carte postale horizontale : villages pastel au-dessus de la mer, citronniers en arrière-plan et une route qui exige toute votre attention. Prenez le ferry, baignez-vous dans les rochers et mangez des pâtes aux palourdes chaque jour."
    ),
    bestTime: L("May to June, September to October", "مايو إلى يونيو، سبتمبر إلى أكتوبر", "De mai à juin, de septembre à octobre"),
    attractions: [L("Positano", "بوسيتانو", "Positano"), L("Ravello", "رافيلو", "Ravello"), L("Path of the Gods", "طريق الآلهة", "Sentier des Dieux")],
    activities: ["beaches", "boats", "hiking", "foodMarkets", "photography", "lemon"],
    image: img("dest/amalfi.webp"), coords: [40.634, 14.6027], rating: 4.8, priceFrom: 1290, featured: true
  },
  {
    id: "istanbul", name: L("Istanbul", "إسطنبول", "Istanbul"), country: L("Türkiye", "تركيا", "Turquie"),
    region: "middle-east", style: ["culture", "food", "heritage"],
    tagline: L("Two continents, one very good breakfast.", "قارتان وفطور رائع جدًا.", "Deux continents, un excellent petit-déjeuner."),
    description: L(
      "Istanbul is a city built for wandering between centuries: Byzantine mosaics, Ottoman domes, ferry horns on the Bosphorus and a breakfast culture that could fill a whole morning. Cross the bridge at sunset and watch Europe meet Asia.",
      "إسطنبول مدينة صُممت للتجول بين القرون: فسيفساء بيزنطية وقباب عثمانية وأبواق العبّارات في البوسفور وثقافة فطور تملأ صباحًا كاملًا. اعبر الجسر عند الغروب وشاهد أوروبا تلتقي بآسيا.",
      "Istanbul se parcourt entre les siècles : mosaïques byzantines, dômes ottomans, cornes de ferry sur le Bosphore et une culture du petit-déjeuner qui occupe la matinée. Traversez le pont au coucher du soleil, quand l’Europe rencontre l’Asie."
    ),
    bestTime: L("April to May, September to October", "أبريل إلى مايو، سبتمبر إلى أكتوبر", "D’avril à mai, de septembre à octobre"),
    attractions: [L("Hagia Sophia", "آيا صوفيا", "Sainte-Sophie"), L("Grand Bazaar", "البازار الكبير", "Grand Bazar"), L("Bosphorus", "البوسفور", "Bosphore")],
    activities: ["history", "foodMarkets", "architecture", "boats", "souks", "coffee"],
    image: img("dest/istanbul.webp"), coords: [41.0082, 28.9784], rating: 4.7, priceFrom: 840
  }
];

export const destinations = allDestinations.filter((d) => d.country.en === "Thailand");
export const destinationById = (id: string) => destinations.find((d) => d.id === id);
