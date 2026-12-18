export type ArchivePlace = {
  id: string;
  nameAr: string;
  nameEn: string;
  category: string;
  rawCategory: string;
  districtId: string;
  districtLabelRaw: string;
  uzlahAr: string;
  uzlahEn: string;
  addressRaw: string;
  sourceRef: string;
  sourceId: string;
  sourceObservedAt: string;
  needsDistrictCheck: boolean;
  ratingPublic: number | null;
  reviewCountPublic: number;
  hoursRaw: string;
  phonePublic: string;
  archiveNotes: string;
  verificationStatus: 'discovered';
  demoStatus: 'not_verified';
  isArchiveSeed: true;
  isFeatured: boolean;
  isRecent: boolean;
  latitude: null;
  longitude: null;
  distanceKm: null;
  businessId: null;
};

export const HAJJAH_DISTRICTS = [
  ['hajjah_city','مدينة حجة','Hajjah City',15.695,43.5975,'عزلة مدينة حجة;عزلة حملان'],
  ['hajjah_dist','مديرية حجة','Hajjah District',15.702,43.582,'عزلة بني علي;عزلة جبل عيان;عزلة خولان'],
  ['mabyan','مبين','Mabyan',15.74,43.59,'عزلة مبين'],
  ['al_mahabishah','المحابشة','Al Mahabishah',15.9476,43.4359,'عزلة المحابشة'],
  ['abs','عبس','Abs',16.0001,43.1892,'عزلة مطولة;عزلة بني عثابي'],
  ['aflah_yaman','أفلح اليمن','Aflah Al Yaman',15.98,43.42,''],
  ['aflah_shawm','أفلح الشام','Aflah Ash Shawm',16.05,43.4,''],
  ['al_jamimah','الجميمة','Al Jamimah',16.02,43.52,'عزلة ظهاى'],
  ['al_maghrabah','المغربة','Al Maghrabah',15.88,43.62,''],
  ['al_miftah','المفتاح','Al Miftah',15.96,43.52,''],
  ['ash_shaghadirah','الشغادرة','Ash Shaghadirah',15.61,43.49,''],
  ['ash_shahil','الشاهل','Ash Shahil',15.85,43.46,''],
  ['aslem','أسلم','Aslem',16.07,43.29,''],
  ['bakil_al_mir','بكيل المير','Bakil Al Mir',16.51,43.31,'عزلة عزمان;عزلة صبران'],
  ['bani_al_awam','بني العوام','Bani Al Awam',15.58,43.58,''],
  ['bani_qais','بني قيس','Bani Qa\'is',15.63,43.34,''],
  ['harad','حرض','Harad',16.4,43.07,''],
  ['hayran','حيران','Hayran',16.25,43.08,''],
  ['khayran','خيران المحرق','Khayran Al Muharraq',16.12,43.37,''],
  ['kuaydinah','كعيدنة','Ku\'aydinah',15.81,43.35,''],
  ['kuhlan_affar','كحلان عفار','Kuhlan Affar',15.76,43.7,''],
  ['kuhlan_sharaf','كحلان الشرف','Kuhlan Ash Sharaf',16.01,43.49,''],
  ['kushar','كشر','Kushar',16.18,43.45,''],
  ['midi','ميدي','Midi',16.32,42.81,''],
  ['mustaba','مستبأ','Mustaba',16.22,43.3,''],
  ['najrah','نجرة','Najrah',15.65,43.52,''],
  ['qafl_shamer','قفل شمر','Qafl Shamer',15.9,43.37,''],
  ['qarah','قارة','Qarah',16.36,43.46,''],
  ['sharas','شرس','Sharas',15.73,43.65,''],
  ['wadhrah','وضرة','Wadhrah',15.68,43.44,''],
  ['washhah','وشحة','Washhah',16.3,43.36,'']
] as const;

export const WAYNAH_CATEGORIES = [
  ['tourism','السياحة والمعالم','Tourism','القلاع التاريخية، المدرجات الجبلية، والوجهات التراثية في حجة.','Historic fortresses, mountain terraces, and heritage landmarks.'],
  ['restaurants','المطاعم','Restaurants','المأكولات اليمنية التقليدية والمطاعم العائلية المحلية.','Traditional Yemeni cuisine and local family dining.'],
  ['cafes','المقاهي والبن','Cafes','مقاهي البن اليمني المختص والقشر التقليدي.','Specialty Yemeni highland coffee and traditional qishr cafes.'],
  ['shopping','التسوق والمتاجر','Shopping','المحلات التجارية ومستلزمات الأسرة والملابس.','Local retail stores, apparel, and everyday essentials.'],
  ['markets','الأسواق الشعبية','Local Markets','الأسواق الأسبوعية، البهارات، والحرف اليدوية.','Traditional weekly souqs, spices, and local handicrafts.'],
  ['hotels','الفنادق والإيواء','Hotels','الفنادق والنُزُل المريحة للزوار والمسافرين.','Comfortable hotels and highland guesthouses for visitors.'],
  ['healthcare','الرعاية الصحية','Healthcare','المراكز الصحية، العيادات، والصيدليات المحلية.','Clinics, medical centers, and local pharmacies.'],
  ['education','التعليم والتدريب','Education','المعاهد، مراكز التدريب، والمكتبات التعليمية.','Institutes, training centers, and educational libraries.'],
  ['transportation','النقل والمواصلات','Transportation','محطات النقل بين المديريات والمحافظات.','Inter-district transit hubs and local transport.'],
  ['public_services','الخدمات العامة','Public Services','المرافق الخدمية ومكاتب المعاملات المجتمعية.','Civic facilities and public administrative offices.'],
  ['professional','الخدمات المهنية','Professional Services','الصيانة، الاستشارات الهندسية، والخدمات التقنية.','Maintenance, engineering, legal, and technical services.'],
  ['community','خدمات مجتمعية','Community Services','المبادرات المحلية والجمعيات التعاونية.','Local cooperatives and community initiatives.']
] as const;

const RAW_ARCHIVE = `
seed_1|هيئة المستشفى الجمهوري بحجة|Republican Hospital Authority|healthcare|مستشفى|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|المدينة، حجة، اليمن|turn984397business0|SRC-009|2026-11-28|false|3.6|65|مفتوح 24 ساعة بحسب الدليل|+967 773 685 611|
seed_2|السوايل|Al Sawail|markets|سوق|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|السوائل، حجة، اليمن|turn984397business1|SRC-009|2026-11-28|false|3.9|124|مدرج مفتوح 24 ساعة بحسب الدليل||
seed_3|العامري ماركت للتسوق|Al Amri Market|shopping|مركز/سوق تجاري|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|MJR3+V2X، حجة، اليمن|turn984397business2|SRC-009|2026-11-28|false|3.9|194|06:00–00:00 بحسب الدليل|+967 7 210 485|
seed_4|السوق القديم (حجة)|Old Market (Hajjah)|markets|سوق|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|حجة، اليمن|turn984397business3|SRC-009|2026-11-28|false|3.8|74|غير متوفر||
seed_5|السوق المركزي للخضار واللحوم|Central Vegetable and Meat Market|markets|سوق/مركز تجاري|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|MJW6+C2، حجة، اليمن|turn984397business4|SRC-009|2026-11-28|false|3.9|15|مدرج مفتوح 24 ساعة بحسب الدليل||
seed_6|طوارئ المستشفى الجمهوري|Republican Hospital Emergency|healthcare|مرفق صحي|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|MJR2+GP3، حجة، اليمن|turn984397business5|SRC-009|2026-11-28|false||0|غير متوفر||
seed_7|صيدلية الفجر الجديد العربة|Al Fajr Al Jadeed Pharmacy|healthcare|صيدلية|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|إدارة الشرطة، الشارع العام خلفها، حجة، اليمن|turn984397business6|SRC-009|2026-11-28|false|4.7|6|ساعات متباينة بحسب الدليل||
seed_8|محطة السلام للمحروقات|Al Salam Fuel Station|transportation|محطة وقود|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|PH2R+76V، حجة، اليمن|turn984397business7|SRC-009|2026-11-28|false|3.8|23|مدرجة مفتوحة 24 ساعة بحسب الدليل||
seed_9|محلات صالح المعصار وأولاده|Saleh Al Ma'sar & Sons Shops|shopping|سوبرماركت|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|MJR4+74R، حجة، اليمن|turn984397business8|SRC-009|2026-11-28|false|4.2|13|07:00–12:45 بحسب الدليل|+967 7 222 129|
seed_10|مستشفى أبوهادي التخصصي|Abohadi Specialist Hospital|healthcare|مستشفى|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|شارع أبوهادي، سوق الأمان، حجة، اليمن|turn984397business9|SRC-009|2026-11-28|false|3.9|28|مدرج مفتوح 24 ساعة بحسب الدليل|+967 773 045 130|
seed_11|فندق غمدان حجة|Ghamdan Hajjah Hotel|hotels|فندق|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|الضلعة، حجة، اليمن|turn984397business10|SRC-009|2026-11-28|false|3.9|205|غير متوفر||
seed_12|المستشفى السعودي|Saudi Hospital|healthcare|مستشفى|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|الشارع العام، حجة، اليمن|turn984397business11|SRC-009|2026-11-28|false|3.8|78|مدرج مفتوح 24 ساعة بحسب الدليل||
seed_13|سوبر ماركت السقيا|Al Saqya Supermarket|shopping|سوبرماركت|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|حجة، اليمن|turn984397business12|SRC-009|2026-11-28|false|3.7|152|مدرج مفتوح 24 ساعة بحسب الدليل|+967 770 196 648|
seed_14|سوبر ماركت بشير فضائل|Bashir Fadael Supermarket|shopping|سوبرماركت|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|MJR3+3HG، حجة، اليمن|turn984397business13|SRC-009|2026-11-28|false|5.0|4|غير متوفر|+967 779 654 683|
seed_15|محطة الإقبال للمحروقات|Al Iqbal Fuel Station|transportation|محطة وقود|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|حجة، اليمن|turn984397business14|SRC-009|2026-11-28|false|3.7|6|ساعات يومية مدرجة||
seed_16|محطة أرض الجنتين حجة|Ard Al Jannatain Fuel Station|transportation|محطة وقود|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|حجة، اليمن|turn984397business15|SRC-009|2026-11-28|false|4.5|13|مدرجة مفتوحة 24 ساعة بحسب الدليل|+967 773 683 371|
seed_17|سوق شرس|Sharas Market|markets|سوق|sharas|شرس|نطاق شرس (أرشيف حجة)|شرس Area (Seed Archive)|PJGQ+VCG، شرس، حجة، اليمن|turn984397business16|SRC-009|2026-11-28|false|4.8|9|غير متوفر||
seed_18|مستشفى الشهيد شرف الكحلاني|Martyr Sharaf Al-Kahlani Hospital|healthcare|مرفق صحي|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|PHQ6+32، شمسان، اليمن|turn984397business17|SRC-009|2026-11-28|false|5.0|1|مدرج على أنه يعمل أياماً محددة||
seed_19|محطة بترول وغاز|Petrol and Gas Station|transportation|محطة وقود|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|MJR5+XGX، حجة، اليمن|turn984397business18|SRC-009|2026-11-28|false||0|غير متوفر||
seed_20|فندق سما سيتي|Sama City Hotel|hotels|فندق|hajjah_city|حجة|نطاق حجة (أرشيف حجة)|حجة Area (Seed Archive)|MJV4+74H، طريق غير مسمى، حجة، اليمن|turn984397business19|SRC-009|2026-11-28|false|3.7|53|غير متوفر|+967 7 221 140|
seed_21|مستشفى عبس العام|Abs General Hospital|healthcare|مستشفى|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|16°00'23.0"N 43°11'40.0"E، عبس، حجة، اليمن|turn742856business0|SRC-009|2026-11-28|false|4.3|33|مدرج مفتوح 24 ساعة بحسب الدليل||
seed_22|فندق الواحة السياحي|Al Waha Tourist Hotel|hotels|فندق|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|شفر غرب خط الحديدة–السعودية، عبس، حجة، اليمن|turn742856business1|SRC-009|2026-11-28|false|4.0|206|غير متوفر|+967 770 872 574|
seed_23|سوق شوقبة|Shawqaba Market|markets|سوق/مركز تجاري|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|252Q+3M5، عبس، حجة، اليمن|turn742856business2|SRC-009|2026-11-28|false|3.7|36|08:00–22:00 بحسب الدليل|+967 713 579 172|
seed_24|محطة الرزوم الوقود|Al Ruzoum Fuel Station|transportation|محطة وقود|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|254R+WXW، عبس، حجة، اليمن|turn742856business3|SRC-009|2026-11-28|false|3.8|19|غير متوفر||
seed_25|صيدلية صحتك المركزية عبس|Sehatak Central Pharmacy|healthcare|صيدلية|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|الشارع العام، عبس، حجة، اليمن|turn742856business4|SRC-009|2026-11-28|false|5.0|3|مدرجة مفتوحة 24 ساعة بحسب الدليل|+967 774 650 886|
seed_26|مستشفى الرزوم|Al Ruzoum Hospital|healthcare|مستشفى/عيادة|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|254R+CQ3، عبس، حجة، اليمن|turn742856business5|SRC-009|2026-11-28|false|3.6|25|07:30–16:10 بحسب الدليل||
seed_27|سوق عبس المركزي|Abs Central Market|markets|سوق/مركز تجاري|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|254R+9X2، عبس، حجة، اليمن|turn742856business6|SRC-009|2026-11-28|false||0|غير متوفر||
seed_28|مستشفى ميدي الريفي|Midi Rural Hospital|healthcare|مستشفى|midi|ميدي|نطاق ميدي (أرشيف حجة)|ميدي Area (Seed Archive)|8RG5+C3، ميدي، حجة، اليمن|turn742856business7|SRC-009|2026-11-28|false|4.3|4|غير متوفر||
seed_29|مطعم الشريف لأشهى المأكولات|Al Sharif Restaurant|restaurants|مطعم|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|الطريق N2، عبس، حجة، اليمن|turn742856business8|SRC-009|2026-11-28|false|4.1|165|مدرج مفتوح 24 ساعة بحسب الدليل||
seed_30|مستشفى أسلم الريفي|Aslam Rural Hospital|healthcare|مستشفى|abs|عبس (بحسب سجل الدليل؛ يلزم تدقيق المديرية)|عبس (بحسب سجل الدليل؛ يلزم تدقيق المديرية)|عبس (بحسب سجل الدليل؛ يلزم تدقيق المديرية)|محافظة حجة، اليمن|turn742856business9|SRC-009|2026-11-28|true|3.8|8|مدرج مفتوح 24 ساعة بحسب الدليل|+967 771 696 795|تعارض محتمل بين اسم المنشأة والمديرية في سجل الدليل؛ لا تعتمد المديرية قبل التحقق
seed_31|مركز الجعدة الصحي|Al Ja'dah Health Center|healthcare|مركز صحي|hajjah_dist|الخَرَميلة (بحسب سجل الدليل)|الخَرَميلة (بحسب سجل الدليل)|الخَرَميلة (بحسب سجل الدليل)|6WH3+24P، الخرميلة، اليمن|turn742856business10|SRC-009|2026-11-28|true|5.0|5|مدرج بأيام عمل محددة||يلزم تثبيت المديرية إدارياً
seed_32|مستوصف الحياة الطبي|Al Hayat Medical Clinic|healthcare|مستشفى/مستوصف|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|254V+8G3، عبس، حجة، اليمن|turn742856business11|SRC-009|2026-11-28|false||0|غير متوفر||
seed_33|الهلال الأحمر اليمني – عبس|Yemen Red Crescent – Abs|healthcare|مرفق صحي/منظمة|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|جوار منظمة روابي النهضة، الشارع العام، عبس، حجة، اليمن|turn742856business12|SRC-009|2026-11-28|false|4.3|4|08:00–13:30 في أيام مدرجة|+967 771 177 100|
seed_34|محطة مدينة عبس للغاز المنزلي|Abs City Domestic Gas Station|transportation|محطة غاز|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|253R+QWV، عبس، حجة، اليمن|turn742856business13|SRC-009|2026-11-28|false|5.0|1|06:00–00:00 بحسب الدليل||
seed_35|محطة قرحش|Qarhash Station|transportation|محطة وقود|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|X6J5+R88، عبس، حجة، اليمن|turn742856business14|SRC-009|2026-11-28|false|4.0|2|غير متوفر||
seed_36|فندق الفخامة عبس|Al Fakhamah Hotel Abs|hotels|فندق|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|256Q+FX، عبس، حجة، اليمن|turn742856business15|SRC-009|2026-11-28|false|3.5|19|غير متوفر|+967 7 241 608|
seed_37|مدرسة خولة بنت الأزور الأساسية|Khawla Bint Al-Azwar Basic School|education|مدرسة|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|254X+874، خط المرور، عبس، حجة، اليمن|turn742856business16|SRC-009|2026-11-28|false||0|غير متوفر|+967 7 242 553|
seed_38|المستشفى الألماني – مثلث عاهم|German Hospital – Aham Triangle|healthcare|مستشفى|hajjah_dist|منطقة مثلث عاهم (المديرية تحتاج تحقق)|منطقة مثلث عاهم (المديرية تحتاج تحقق)|منطقة مثلث عاهم (المديرية تحتاج تحقق)|83FV+GG3، طريق R2311، مثلث عاهم، حجة، اليمن|turn742856business17|SRC-009|2026-11-28|true|5.0|3|غير متوفر||المديرية لم تثبت من سجل الدليل
seed_39|محطة وقود|Petrol Station|transportation|محطة وقود|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|26F4+R29، عبس، حجة، اليمن|turn742856business18|SRC-009|2026-11-28|false|5.0|3|غير متوفر||
seed_40|صيدلية الشفاء المركزية|Al Shifa Central Pharmacy|healthcare|صيدلية|abs|عبس|نطاق عبس (أرشيف حجة)|عبس Area (Seed Archive)|الشارع العام، عبس، حجة، اليمن|turn742856business19|SRC-009|2026-11-28|false|3.0|2|ساعات مدرجة؛ تحتاج إعادة تحقق|+967 773 441 701|
`.trim();

export const HAJJAH_ARCHIVE_PLACES: ArchivePlace[] = RAW_ARCHIVE.split('\n').map((line) => {
  const f = line.split('|');
  const rating = f[14] ? Number(f[14]) : null;
  return {
    id: f[0] ?? '', nameAr: f[1] ?? '', nameEn: f[2] ?? '', category: f[3] ?? '',
    rawCategory: f[4] ?? '', districtId: f[5] ?? '', districtLabelRaw: f[6] ?? '',
    uzlahAr: f[7] ?? '', uzlahEn: f[8] ?? '', addressRaw: f[9] ?? '',
    sourceRef: f[10] ?? '', sourceId: f[11] ?? '', sourceObservedAt: f[12] ?? '',
    needsDistrictCheck: f[13] === 'true', ratingPublic: Number.isFinite(rating) ? rating : null,
    reviewCountPublic: Number(f[15] ?? 0), hoursRaw: f[16] ?? '', phonePublic: f[17] ?? '',
    archiveNotes: f[18] ?? '', verificationStatus: 'discovered', demoStatus: 'not_verified',
    isArchiveSeed: true, isFeatured: Number((f[0] ?? '').replace('seed_', '')) <= 6,
    isRecent: true, latitude: null, longitude: null, distanceKm: null, businessId: null,
  };
});


export const REFERENCE_DEMO_PLACES = [
  { id: 'p1', nameAr: 'قلعة القاهرة التاريخية — حجة (مثال توضيحي)', nameEn: 'Al-Qahirah Historic Fortress — Hajjah (Illustrative)', category: 'tourism', districtId: 'hajjah_city', latitude: 15.695, longitude: 43.5975, demoStatus: 'demo_reviewed' },
  { id: 'p2', nameAr: 'مطعم ومطبخ التراث الجبلي (بيانات تجريبية)', nameEn: 'Highland Heritage Kitchen (Demo Business)', category: 'restaurants', districtId: 'hajjah_city', latitude: 15.6968, longitude: 43.5992, demoStatus: 'not_verified' },
  { id: 'p3', nameAr: 'مقهى ومحمصة بن حجة المختص (بيانات تجريبية)', nameEn: 'Hajjah Highland Coffee Roastery (Demo Business)', category: 'cafes', districtId: 'mabyan', latitude: 15.74, longitude: 43.59, demoStatus: 'demo_reviewed' },
  { id: 'p4', nameAr: 'سوق حجة الشعبي للحرف والبهارات (مثال توضيحي)', nameEn: 'Hajjah Traditional Souq & Crafts (Illustrative)', category: 'markets', districtId: 'hajjah_city', latitude: 15.6915, longitude: 43.594, demoStatus: 'not_verified' },
  { id: 'p5', nameAr: 'نُزُل وإطلالة المحابشة الجبلي (بيانات تجريبية)', nameEn: 'Al-Mahabishah Mountain Lodge (Demo Business)', category: 'hotels', districtId: 'al_mahabishah', latitude: 15.9476, longitude: 43.4359, demoStatus: 'not_verified' },
  { id: 'p6', nameAr: 'مركز الرعاية الصحية والصيدلية — عبس (بيانات تجريبية)', nameEn: 'Abs Community Clinic & Pharmacy (Demo Listing)', category: 'healthcare', districtId: 'abs', latitude: 16.0001, longitude: 43.1892, demoStatus: 'demo_reviewed' },
  { id: 'p7', nameAr: 'مركز التوصيل والطرود المحلي — حجة (بيانات تجريبية)', nameEn: 'Hajjah Local Parcel Hub (Demo Service)', category: 'transportation', districtId: 'hajjah_dist', latitude: 15.702, longitude: 43.582, demoStatus: 'not_verified' },
  { id: 'p8', nameAr: 'مطل ومدرجات شرس السياحي (مثال توضيحي)', nameEn: 'Sharas Terraced Mountain Viewpoint (Illustrative)', category: 'tourism', districtId: 'sharas', latitude: 15.73, longitude: 43.65, demoStatus: 'demo_reviewed' },
  { id: 'p9', nameAr: 'معهد ومكتبة حجة للتدريب التقني (بيانات تجريبية)', nameEn: 'Hajjah Tech & Study Hub (Demo Institute)', category: 'education', districtId: 'hajjah_city', latitude: 15.6982, longitude: 43.5961, demoStatus: 'demo_reviewed' },
] as const;

export const HAJJAH_ARCHIVE_MANIFEST = {
  archiveName: 'Hajjah Digital Archive',
  version: '0.1.0-seed',
  snapshotDate: '2026-11-28',
  coverage: 'Hajjah Governorate, Yemen',
  districtCountReference: 31,
  plannedUzlahCountReference: 161,
  businessRecordsDiscovered: 40,\n  illustrativeDemoPlaces: 9,
  businessRecordsVerified: 0,
  districtStatus: 'reference list; administrative matching pending',
  coordinateStatus: 'all 40 archive seed records have null latitude and longitude',
  completeness: 'partial discovery batch; not a complete governorate archive',
  sourceId: 'SRC-009',
};

export const HAJJAH_ARCHIVE_SOURCES = [
  { id: 'SRC-001', name: 'Local Governance – Hajjah', url: 'https://yemenlg.org/governorates/hajjah/', note: 'مرجع ثانوي؛ سجّل سنة كل مؤشر.' },
  { id: 'SRC-002', name: 'OCHA Humanitarian Atlas – Hajjah Governorate Reference Map (2019)', url: 'https://www.humanitarianatlas.org/yemen/atlasmaps/r-ye17-hajjah-governorate-reference-map-1-november-2019-en-ar-a0-ocha.pdf', note: 'خريطة مرجعية بتاريخ 1 نوفمبر 2019.' },
  { id: 'SRC-003', name: 'OCHA Humanitarian Atlas – Yemen', url: 'https://www.humanitarianatlas.org/yemen/index.html', note: 'خرائط Admin3 وأكواد P-codes.' },
  { id: 'SRC-004', name: 'Geofabrik – Yemen OpenStreetMap extract', url: 'https://download.geofabrik.de/asia/yemen/index.html', note: 'ملفات OSM؛ يلزم قصّها جغرافياً على حدود حجة.' },
  { id: 'SRC-005', name: 'Open Admin Data – Yemen Administrative Divisions', url: 'https://github.com/open-admin-data/yemen-administrative-divisions', note: 'تحقق من المصدر والنسخة والترخيص قبل الدمج.' },
  { id: 'SRC-006', name: 'Invest in Yemen – Hajjah Governorate', url: 'https://api.investinyemen.org/en/node/409', note: 'مصدر تعريفي ثانوي.' },
  { id: 'SRC-007', name: 'NextGIS – Hajjah OSM basemap', url: 'https://data.nextgis.com/en/region/YE-HJ/base/', note: 'خدمة مدفوعة؛ الأرقام مؤشرات وليست ملفاً مجانياً.' },
  { id: 'SRC-008', name: 'NextGIS – Hajjah Overture', url: 'https://data.nextgis.com/en/region/YE-HJ/overture/', note: 'خدمة مدفوعة.' },
  { id: 'SRC-009', name: 'Business directory search results', url: 'https://www.google.com/maps', note: 'التقاط 2026-11-28؛ السجلات تتطلب تحققاً ميدانياً.' },
];
