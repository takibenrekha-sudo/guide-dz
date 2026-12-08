// Bureaux de retrait Parkers (stop desk), relevés dans l'application « Nos bureaux ».
// Clé : numéro de la wilaya (les 2 premiers caractères de WILAYAS).
// `name` sert à distinguer les bureaux quand une wilaya en a plusieurs.
// Une wilaya sans bureau ici n'a pas de stop desk (tarif « bureau » à 0 dans SHIPPING_DATA).

export type StopDesk = {
  name?: string;
  address?: string;
  phones: string[];
};

export const STOP_DESKS: Record<string, StopDesk[]> = {
  "01": [{ address: "Centre-ville, à côté de l'ancien magasin Hadj Grifa, en face du centre commercial", phones: ["0550602181", "0561623531"] }],
  "02": [{ address: "بعد المتحف ب 30 متر خلف شركة توزيع المياه، الشلف", phones: ["0770353151"] }],
  "03": [{ address: "حي الوئام اتجاه الطفولة المسعفة مقابل حمام الاندلس", phones: ["0550373889"] }],
  "04": [{ address: "Cité 176 logements LSP, bâtiment 13, Oum El Bouaghi", phones: ["0560445855", "0560445954"] }],
  "05": [{ address: "حي المجاهدين 800 مسكن رقم ب 4، باتنة", phones: ["0770256543"] }],
  "06": [{ address: "Béjaïa, en face de Rose & Bleu", phones: ["0779678690"] }],
  "07": [{ address: "حي 726 مسكن مقابل مسجد السنة وبجانب مكتب البريد، بسكرة", phones: ["0554628728"] }],
  "08": [{ address: "أمام متوسطة رحيمي بجانب مشاوي بشار", phones: ["0656940695"] }],
  "09": [{ address: "11, rue Kritli, Bab Dzair, Blida", phones: ["0563000993"] }],
  "10": [{ address: "حي عمار خوجة طريق عين الترك، البويرة", phones: ["0794979723"] }],
  "11": [{ name: "Noest Tamanrasset", address: "مولاي عومار، طريق دائرة مقابل العشاب – مالطا، تمنراست", phones: ["0770820674", "0770749607", "0770127283"] }],
  "12": [
    { name: "Tébessa", address: "طريق عنابة بجانب خيري فاست فود مقابل بارك يحي طرابلسي", phones: ["0696819588", "0770339928"] },
    { name: "Bir El Ater", address: "حي الجمارك قسم 36 مجموعة ملكية 42 محل رقم 5، طريق الشريعة، بئر العاتر", phones: ["0661768038"] },
  ],
  "13": [{ address: "Rue Derrar Abderrahmane, à côté de la station d'essence de Sidi Saïd", phones: ["0778174862"] }],
  "14": [{ address: "عند شرطة كاتريام (04) في ظهر سوبيرات يسر", phones: ["0561570693"] }],
  "15": [{ address: "Cité 450 logements, Nouvelle-Ville, en face de la salle des fêtes Lilya", phones: ["0550429176", "0561623528"] }],
  "16": [
    { name: "Aïn Naâdja", phones: ["0563000991"] },
    { name: "Bordj El Kiffan", address: "Centre, à côté du dortoir Azrou", phones: ["0770736174"] },
    { name: "Chéraga", address: "Près de la CNEP", phones: ["0563000992"] },
  ],
  "17": [{ address: "حي بوتريفيس طريق بوسعادة مقابل عمارة الضمان الاجتماعي لحي الوئام بجانب الدوار (الرونبوا) الوئام", phones: ["0770714573"] }],
  "18": [{ address: "Lotissement Cheriguene n° 44, Jijel, en face de la caserne militaire", phones: ["0779678690"] }],
  "19": [
    { name: "Sétif centre", address: "حي الهضاب، سطيف", phones: ["0770250354"] },
    { name: "El Eulma", address: "مكتب باكرز العلمة، حي ضحوة سالم، عدل 2000 مسكن", phones: ["0555678559"] },
  ],
  "20": [{ address: "Cité El Riad, en face de la Maison de l'environnement", phones: ["0560421128", "0550428481"] }],
  "21": [{ address: "حي 500 مسكن بجانب مركز البريد 8 ماي، سكيكدة", phones: ["0660331143"] }],
  "22": [{ address: "حي بن حمودة بجانب مسجد خالد ابن الوليد، سيدي الجيلالي، سيدي بلعباس", phones: ["0784790178", "0541893522"] }],
  "23": [{ address: "Cité 5 Juillet 62, les Hongrois", phones: ["0550086166"] }],
  "24": [{ address: "اسفل قاعة الحفلات (La Gare) حي محطة الحافلات معاوي بجانب محل بيع لوازم الصيادة، قالمة", phones: ["0775041207"] }],
  "25": [{ address: "Ali Mendjeli, UV 02, bâtiment Demberi, près du Yes Mall (en face du château d'eau)", phones: ["0775168505", "0770960115"] }],
  "26": [{ address: "حي ثنية الحجر مقابل معهد التكوين المهني", phones: ["0563000994"] }],
  "27": [{ address: "Chamouma, à côté du magasin de matériel médical et de la salle de sport", phones: ["0656308672"] }],
  "28": [{ address: "حي الشيخ مقراني بجانب عيادة القلعة، المسيلة", phones: ["0660025941"] }],
  "29": [{ address: "معسكر، بجانب المحكمة الجديدة فوق مطعم ومخبزة بن حوا", phones: ["0660721005"] }],
  "30": [{ address: "حي النصر (الخفجي) خلف البلدية، ورقلة", phones: ["0655386012"] }],
  "31": [{ name: "Bir El Djir", phones: ["0773148152", "0659615460"] }],
  "32": [{ address: "حي السعادة مقابل مسجد دار الصوف و حمام حليس، البيض", phones: ["0673444871", "0673278291"] }],
  "33": [{ address: "Juste à côté de l'APC, en face du vétérinaire, centre-ville, Illizi", phones: ["0676086025"] }],
  "34": [{ address: "حي 5 جويلية مقابل مركز تصفية الدم والاستعجالات الطبية", phones: ["0670172130"] }],
  "35": [{ address: "Coopérative 11 Décembre, Boumerdès centre", phones: ["0563000996"] }],
  "36": [{ address: "حي ريتين خميس، بجانب الأمن الحضري الأول", phones: ["0550523464", "0550522421"] }],
  "37": [{ address: "محل رقم 2 حي القصابي قسم 23 رقم 122، بلدية تندوف", phones: ["0670081307", "0670058070"] }],
  "38": [{ address: "بجانب البنك التنمية و مركز البريد، الوئام", phones: ["0770186120"] }],
  "39": [{ address: "طريق 19 مارس المؤدي إلى متوسطة محمود شريفي والسجل التجاري (طريق المحكمة) مقابل غميمة للدهانات", phones: ["0557126542"] }],
  "40": [{ address: "حي السعادة قرب مسجد خديجة أم المؤمنين، خنشلة", phones: ["0770957960"] }],
  "41": [{ address: "وراء فندق النوي بمحاذاة محور الدوران باجي مختار، ومقابل محطة المسافرين القديمة", phones: ["0652661550"] }],
  "42": [{ address: "Cité 1700 logements AADL, Tipaza", phones: ["0563000995"] }],
  "43": [{ address: "فوق المحكمة تحت ابتدائية بلعطار ابراهيم، ميلة", phones: ["0551504928"] }],
  "44": [{ address: "حي ناجم محمد ليسكادرو مقابل وحدة مياه عين الدفلى", phones: ["0770012849"] }],
  "45": [{ name: "Mécheria", address: "حديقة فلسطين، المشرية، النعامة", phones: ["0674956900"] }],
  "46": [{ address: "Cité Tounsi, route du tribunal, Aïn Témouchent", phones: ["0552377638"] }],
  "47": [{ address: "حي سيدي عباز خلف صيدلية قمبار", phones: ["0541085363"] }],
  "48": [{ address: "Cité Berrezagua (village Brali), derrière la poste, ligne laboratoire Benderdouche", phones: ["0552422812"] }],
  "49": [{ address: "Cité Mahdjoub, porte n° 16, en face du stade et de la SAA, Timimoun", phones: ["0555518628"] }],
  "51": [{ address: "بجانب سونلغاز ولاد جلاكيما لافاج شروف مقابلين دائرة جديدة", phones: ["0662206464"] }],
  "52": [{ address: "حي 50 مسكن بجانب الولاية", phones: ["0670029058"] }],
  "53": [{ address: "Près de la Direction des travaux publics, en face de l'entrée du radar d'Algérie Télécom", phones: ["0560362803"] }],
  "55": [{ address: "Cité Sidi Abdeslam, près de la banque BEA, Touggourt", phones: ["0697138992"] }],
  "58": [{ address: "Rue de l'Unité Africaine, à côté de la boulangerie Boussaïd", phones: ["0770602445"] }],
};

/** Bureaux de retrait de la wilaya choisie (ex. "16 - Alger"). */
export const getStopDesks = (wilaya: string): StopDesk[] => STOP_DESKS[wilaya.slice(0, 2)] ?? [];

/** "0550602181" → "0550 60 21 81" */
export const formatPhone = (p: string) => p.replace(/^(\d{4})(\d{2})(\d{2})(\d{2})$/, "$1 $2 $3 $4");

/** Texte du bureau dans le message de commande. */
export const describeStopDesk = (d: StopDesk) => [d.name, d.address].filter(Boolean).join(" — ");
