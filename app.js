(function () {
  'use strict';

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  var profileById = Object.create(null);
  window.STEEL_PROFILES.forEach(function (profile) { profileById[profile.id] = profile; });
  var preferenceKey = 'steelflow-weight-preferences-v1';
  var copy = {
    ar: {
      brandTag: 'أوزان الحديد والستانلس والألمنيوم وغيرها', ready: 'جاهز للحساب', install: 'تثبيت التطبيق',
      languageLabel: 'تبديل اللغة',
      eyebrow: 'مرجع هندسي لأوزان المعادن', headline: 'أوزان المعادن<br>بدقة هندسية.',
      introText: 'حديد وستانلس وألمنيوم ونحاس وغيرها: اختر المعدن والمقطع، أدخل الطول والعدد، واحصل على الوزن والتكلفة فورًا من جداول مرجعية.',
      unitsLabel: 'نظام الوحدات', metric: 'متري · مم / م / كجم', imperial: 'إمبريالي · بوصة / قدم / رطل',
      categoriesTitle: 'ما المعدن الذي تحسبه؟', categoriesHint: 'اختر الفئة للوصول إلى المقطع والمقاس المناسبين.',
      catalogTitle: 'اختر المقطع', calculatorTitle: 'أدخل بيانات القطعة',
      searchPlaceholder: 'ابحث باسم المقطع، مثل HEA 200', noResults: 'لا توجد مقاطع مطابقة.',
      sectionCount: 'مقطع', choose: 'اختيار', addCustom: 'حساب حسب الأبعاد',
      beams: 'الجسور ومقاطع I / H', beamsHint: 'IPE / HEA / HEB الأوروبية، وUB / UC البريطانية، وW الأمريكية، وHW / HM / HN الصينية، وJIS اليابانية',
      channels: 'القنوات والمقاطع U', channelsHint: 'UPN وقنوات C وZ للبرلنات وقنوات U، أو احسب بالأبعاد',
      hollow: 'القطاعات المجوفة والأنابيب', hollowHint: 'مربع ومستطيل ودائري، أنابيب SCH وGI، وستانلس وألمنيوم',
      plates: 'الصفائح والبليت', platesHint: 'ألواح وشرائح من الحديد والستانلس والألمنيوم، أو احسب بالأبعاد',
      stainless: 'ستانلس ستيل', stainlessHint: 'درجتا 304 و316: ألواح وشرائح وأسياخ ومواسير ومجوف وزوايا وقنوات',
      aluminium: 'ألمنيوم', aluminiumHint: 'ألواح وشرائح وأسياخ ومواسير ومجوف وزوايا وقنوات من الألمنيوم',
      othermetals: 'معادن أخرى', othermetalsHint: 'مجلفن وحديد زهر ونحاس وبراص وبرونز: ألواح وأسياخ وشرائح وأنابيب',
      bars: 'القضبان الدائرية وحديد التسليح', barsHint: 'حديد تسليح، ومربع وسداسي، وأسياخ ستانلس وألمنيوم، أو أي قطر',
      angles: 'زوايا L وT', anglesHint: 'زوايا فولاذ وألمنيوم، وقطاعات T من IPE وHEA وHEB، أو احسب بالأبعاد',
      unitWeight: 'وزن المتر الطولي', unitWeightImperial: 'وزن القدم الطولي', plateWeight: 'وزن اللوح الواحد',
      totalWeight: 'الوزن الكلي لهذه القطع', saveResult: 'أضف النتيجة للسجل',
      resultsTitle: 'نتائجك', resultsHint: 'احتفظ بعدة حسابات واجمع أوزانها عند الحاجة.',
      clearResults: 'مسح السجل', shareResults: 'نسخ / مشاركة', copied: 'تم نسخ السجل.', copyError: 'تعذر النسخ أو المشاركة.', combinedWeight: 'مجموع الأوزان', pricePerKg: 'سعر الكيلو', priceCurrency: 'العملة', unitCost: 'تكلفة المتر الواحد', pieceCost: 'تكلفة القطعة الواحدة', totalCost: 'التكلفة الإجمالية', combinedCost: 'مجموع التكلفة', fromMyPrices: 'من أسعاري المحفوظة: {s}', backupExport: 'نسخة احتياطية', backupImport: 'استعادة', backupDone: 'تم تنزيل النسخة الاحتياطية.', backupBad: 'الملف ليس نسخة احتياطية صالحة.', backupConfirm: 'سيتم استبدال مشاريعك وأسعارك الحالية بمحتوى الملف. متابعة؟', statusTable: 'جدول مصنّع', statusTheory: 'محسوب نظريًا', statusReview: 'قيد المراجعة', dStatus: 'حالة البيانات', reportIssue: 'أبلغ عن خطأ في هذا الصنف', perSheet: 'كجم / لوح', dSheetArea: 'مساحة اللوح', dKgM2: 'الوزن لكل م²', dSheetFaces: 'مساحة الوجهين لكل لوح', allFamilies: 'الكل', fav: 'المفضلة', recent: 'الأخيرة', favAdd: 'إضافة للمفضلة', favRemove: 'إزالة من المفضلة', detailsTitle: 'خصائص المقطع', dArea: 'مساحة المقطع', dBar6: 'وزن قضيب 6 م', dBar12: 'وزن قضيب 12 م', dPerTonne: 'الأمتار في الطن', dSurface: 'مساحة السطح الخارجي', dSurfaceTonne: 'مساحة السطح لكل طن', dSurfaceTotal: 'مساحة سطح القطع المحسوبة', dDims: 'الأبعاد h × b × tw × tf', dRadius: 'نصف قطر الجذر', dIx: 'عزم القصور Ix', dIy: 'عزم القصور Iy', dWx: 'معامل المقطع Wx', dWy: 'معامل المقطع Wy', dRx: 'نصف قطر التدوير ix', dRy: 'نصف قطر التدوير iy', dSource: 'المصدر', basisTable: 'جدول المصنّع الاسمي', basisTheory: 'نظري من الأبعاد', basisApprox: 'تقريبي (بدون أنصاف أقطار الجذر)', basisOuter: 'الوجه الخارجي فقط', toleranceNote: 'الوزن الفعلي من المصنع قد يختلف عن النظري بنحو ±5٪ بحسب التفاوتات المسموحة.', toolsLink: 'حوّل وزنًا إلى طول أو عدد قضبان', edit: 'تعديل', updateResult: 'تحديث البند', cancelEdit: 'إلغاء التعديل', resultUpdated: 'تم تحديث البند.', shareImage: 'صورة', imageError: 'تعذر إنشاء الصورة.', cm2: 'سم²', cm3: 'سم³', cm4: 'سم⁴', cm: 'سم', m2: 'م²', m2m: 'م²/م', m2t: 'م²/طن', material: 'المادة', matSteel: 'حديد', matStainless: 'ستانلس ستيل 304', matAluminum: 'ألمنيوم', matCopper: 'نحاس', matBrass: 'براص (نحاس أصفر)', matBronze: 'برونز', matStainless316: 'ستانلس ستيل 316', matGalvanized: 'حديد مجلفن', matCastIron: 'حديد زهر (رمادي)', matDuctile: 'حديد زهر مطيل', matZinc: 'زنك', matLead: 'رصاص', matTitanium: 'تيتانيوم', matNickel: 'نيكل', matTin: 'قصدير', matMagnesium: 'مغنيسيوم', density: 'الكثافة', project: 'المشروع', projectNew: 'جديد', projectRename: 'إعادة تسمية', projectDuplicate: 'تكرار', projectDelete: 'حذف', makeQuote: 'عرض السعر', projectNamePrompt: 'اسم المشروع:', projectDeleteConfirm: 'حذف هذا المشروع وكل بنوده؟', copySuffix: ' (نسخة)', cuttingLink: 'حاسبة التقطيع والهالك',
      qty: 'العدد', length: 'الطول', width: 'العرض', height: 'الارتفاع',
      thickness: 'السماكة', diameter: 'القطر الخارجي', legA: 'ضلع الزاوية الأول',
      legB: 'ضلع الزاوية الثاني', webThickness: 'سماكة الجسد', flangeThickness: 'سماكة الجناح',
      selectFirst: 'اختر مقطعًا أو شكلًا لبدء الحساب.',
      dimensionError: 'تحقق من الأبعاد؛ يجب أن تكون أرقامًا موجبة وبسماكات منطقية.',
      entryError: 'أدخل طولًا وعددًا صحيحين أكبر من صفر.',
      profileDescription: 'كتلة اسمية من جدول المقطع. أدخل طول القطعة وعددها.',
      customDescription: 'أدخل الأبعاد الفعلية للحصول على وزن هندسي تقريبي.',
      source: 'المصدر', theoretical: 'وزن نظري حسب الأبعاد · كثافة 7,850 كجم/م³',
      remove: 'حذف النتيجة', resultAdded: 'أضيفت النتيجة إلى سجلك.',
      emptyResults: 'ستظهر حساباتك هنا بعد إضافتها للسجل.',
      enSource: 'مقاطع أوروبية · EN 10365', aiscSource: 'مقاطع W مختارة · AISC v16.0',
      chinaSource: 'مقاطع صينية HW / HM / HN · GB/T 11263',
      privacyLink: 'سياسة الخصوصية', supportLink: 'تواصل معنا',
      densityNote: 'كجم/م³ · كثافة الصلب النظرية',
      disclaimer: 'الأوزان القياسية اسمية وقد تختلف حسب المصنع. الأشكال المحسوبة من الأبعاد تقديرية ولا تشمل تفاوتات التصنيع. المقاطع المجوفة تحتسب أنصاف أقطار الزوايا القياسية (EN 10219) أما الزوايا والقنوات فلا تشملها، وهي للاسترشاد وليست للتصميم الإنشائي.',
      footerLabel: '· حاسبة أوزان المعادن', aiscLink: 'مصدر مقاطع AISC W',
      comparePrices: 'مقارنة أسعار الموردين',
      installHelp: 'للتثبيت: افتح قائمة المتصفح واختر «تثبيت التطبيق». على iPhone/iPad اضغط «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».',
      saveError: 'تعذر حفظ البيانات على هذا الجهاز.', clearConfirm: 'هل تريد مسح سجل النتائج؟',
      allSearch: 'ابحث في هذه الفئة', standard: 'قياسي', familyBeam: 'جسور',
      customPlate: 'صفيحة', customTube: 'تيوب مربع / مستطيل', customPipe: 'أنبوب دائري',
      customBar: 'قضيب دائري', customAngle: 'زاوية L', customChannel: 'قناة U',
      kgm: 'كجم/م', lbft: 'رطل/قدم', kg: 'كجم', tonne: 'طن', lb: 'رطل', meter: 'م', foot: 'قدم',
      mm: 'مم', inch: 'بوصة'
    },
    en: {
      brandTag: 'Steel, stainless, aluminium and more', ready: 'Ready to calculate', install: 'Install app',
      languageLabel: 'Switch language',
      eyebrow: 'Engineering reference for metal weights', headline: 'Metal weights,<br>engineered with precision.',
      introText: 'Steel, stainless, aluminium, copper and more: pick the metal and section, enter length and quantity, and get weight and cost instantly from reference tables.',
      unitsLabel: 'Measurement system', metric: 'Metric · mm / m / kg', imperial: 'Imperial · in / ft / lb',
      categoriesTitle: 'Which metal are you calculating?', categoriesHint: 'Choose a category to reach the right section and size.',
      catalogTitle: 'Choose a section', calculatorTitle: 'Enter piece details',
      searchPlaceholder: 'Search a section, e.g. HEA 200', noResults: 'No matching sections.',
      sectionCount: 'sections', choose: 'Select', addCustom: 'Calculate by dimensions',
      beams: 'Beams and I / H sections', beamsHint: 'European IPE / HEA / HEB, British UB / UC, American W, Chinese HW / HM / HN and Japanese JIS',
      channels: 'Channels and U sections', channelsHint: 'UPN, C / Z purlins and cold-formed U, or calculate by dimensions',
      hollow: 'Hollow sections and pipes', hollowHint: 'Square, rectangular, round, SCH and GI pipes, stainless and aluminium',
      plates: 'Plates', platesHint: 'Steel, stainless and aluminium sheets and flat bars, or calculate by dimensions',
      stainless: 'Stainless steel', stainlessHint: 'Grades 304 and 316: sheets, flat and round bars, pipes, hollow sections, angles and channels',
      aluminium: 'Aluminium', aluminiumHint: 'Sheets, flat and round bars, pipes, hollow sections, angles and channels in aluminium',
      othermetals: 'Other metals', othermetalsHint: 'Galvanised, cast iron, copper, brass and bronze: sheets, bars, flats and tubes',
      bars: 'Round bars and rebar', barsHint: 'Rebar, square and hex bars, stainless and aluminium rods, or any diameter',
      angles: 'L angles & T', anglesHint: 'Steel and aluminium angles, T-sections cut from IPE/HEA/HEB, or calculate by dimensions',
      unitWeight: 'Weight per metre', unitWeightImperial: 'Weight per foot', plateWeight: 'Weight per plate',
      totalWeight: 'Total weight for these pieces', saveResult: 'Add result to list',
      resultsTitle: 'Your results', resultsHint: 'Keep multiple calculations and combine their weights.',
      clearResults: 'Clear list', shareResults: 'Copy / share', copied: 'Results copied.', copyError: 'Unable to copy or share.', combinedWeight: 'Combined weight', pricePerKg: 'Price per kg', priceCurrency: 'Currency', unitCost: 'Cost per metre', pieceCost: 'Cost per piece', totalCost: 'Total cost', combinedCost: 'Combined cost', fromMyPrices: 'From your saved prices: {s}', backupExport: 'Backup', backupImport: 'Restore', backupDone: 'Backup downloaded.', backupBad: 'This file is not a valid backup.', backupConfirm: 'Your current projects and prices will be replaced by the file content. Continue?', statusTable: 'Mill table', statusTheory: 'Theoretical', statusReview: 'Under review', dStatus: 'Data status', reportIssue: 'Report an error in this section', perSheet: 'kg / sheet', dSheetArea: 'Sheet area', dKgM2: 'Mass per m²', dSheetFaces: 'Both faces per sheet', allFamilies: 'All', fav: 'Favourites', recent: 'Recent', favAdd: 'Add to favourites', favRemove: 'Remove from favourites', detailsTitle: 'Section properties', dArea: 'Cross-section area', dBar6: '6 m bar weight', dBar12: '12 m bar weight', dPerTonne: 'Metres per tonne', dSurface: 'Outer surface area', dSurfaceTonne: 'Surface area per tonne', dSurfaceTotal: 'Surface area of these pieces', dDims: 'Dimensions h × b × tw × tf', dRadius: 'Root radius', dIx: 'Second moment Ix', dIy: 'Second moment Iy', dWx: 'Section modulus Wx', dWy: 'Section modulus Wy', dRx: 'Radius of gyration ix', dRy: 'Radius of gyration iy', dSource: 'Source', basisTable: 'Nominal manufacturer table', basisTheory: 'Theoretical from dimensions', basisApprox: 'Approximate (no root radii)', basisOuter: 'Outer face only', toleranceNote: 'Actual mill weight can differ from theoretical by about ±5 % within rolling tolerances.', toolsLink: 'Convert a weight to length or bar count', edit: 'Edit', updateResult: 'Update item', cancelEdit: 'Cancel edit', resultUpdated: 'Item updated.', shareImage: 'Image', imageError: 'Unable to create the image.', cm2: 'cm²', cm3: 'cm³', cm4: 'cm⁴', cm: 'cm', m2: 'm²', m2m: 'm²/m', m2t: 'm²/t', material: 'Material', matSteel: 'Steel', matStainless: 'Stainless steel 304', matAluminum: 'Aluminium', matCopper: 'Copper', matBrass: 'Brass', matBronze: 'Bronze', matStainless316: 'Stainless steel 316', matGalvanized: 'Galvanised steel', matCastIron: 'Cast iron (grey)', matDuctile: 'Ductile iron', matZinc: 'Zinc', matLead: 'Lead', matTitanium: 'Titanium', matNickel: 'Nickel', matTin: 'Tin', matMagnesium: 'Magnesium', density: 'Density', project: 'Project', projectNew: 'New', projectRename: 'Rename', projectDuplicate: 'Duplicate', projectDelete: 'Delete', makeQuote: 'Quotation', projectNamePrompt: 'Project name:', projectDeleteConfirm: 'Delete this project and all its items?', copySuffix: ' (copy)', cuttingLink: 'Cutting & waste calculator',
      qty: 'Quantity', length: 'Length', width: 'Width', height: 'Height',
      thickness: 'Thickness', diameter: 'Outside diameter', legA: 'First angle leg',
      legB: 'Second angle leg', webThickness: 'Web thickness', flangeThickness: 'Flange thickness',
      selectFirst: 'Choose a section or shape to start calculating.',
      dimensionError: 'Check the dimensions; use positive values and valid wall thicknesses.',
      entryError: 'Enter a positive length and whole-number quantity.',
      profileDescription: 'Nominal mass from a section table. Enter piece length and quantity.',
      customDescription: 'Enter actual dimensions for a theoretical weight estimate.',
      source: 'Source', theoretical: 'Theoretical mass by dimensions · density 7,850 kg/m³',
      remove: 'Remove result', resultAdded: 'Result added to your list.',
      emptyResults: 'Your saved calculations will appear here.',
      enSource: 'European sections · EN 10365', aiscSource: 'Selected W shapes · AISC v16.0',
      chinaSource: 'Chinese HW / HM / HN · GB/T 11263',
      privacyLink: 'Privacy policy', supportLink: 'Contact us',
      densityNote: 'kg/m³ · theoretical steel density',
      disclaimer: 'Standard masses are nominal and may vary by manufacturer. Dimension-based shapes are theoretical and exclude manufacturing tolerances. Hollow sections include standard EN 10219 corner radii; angles and channels do not. For estimation only, not structural design.',
      footerLabel: '· Metals weight calculator', aiscLink: 'AISC W-shape source',
      comparePrices: 'Compare supplier prices',
      installHelp: 'To install, open your browser menu and choose “Install app”. On iPhone/iPad, tap Share then “Add to Home Screen”.',
      saveError: 'Unable to save data on this device.', clearConfirm: 'Clear the saved calculation list?',
      allSearch: 'Search this category', standard: 'Standard', familyBeam: 'Beams',
      customPlate: 'Plate', customTube: 'Square / rectangular tube', customPipe: 'Round pipe',
      customBar: 'Round bar', customAngle: 'L angle', customChannel: 'U channel',
      kgm: 'kg/m', lbft: 'lb/ft', kg: 'kg', tonne: 't', lb: 'lb', meter: 'm', foot: 'ft',
      mm: 'mm', inch: 'in'
    }
  };
  var categories = [
    { id: 'beams', icon: 'I', families: ['HEA', 'HEB', 'IPE', 'IPE AA', 'IPN', 'UB', 'UC', 'W', 'HW', 'HM', 'HN', 'JIS'], custom: [] },
    { id: 'channels', icon: 'U', families: ['UPN', 'UPE', 'PFC', 'C-US', 'C', 'Z', 'CU'], custom: ['channel'] },
    { id: 'hollow', icon: '▣', families: ['SHS', 'RHS', 'CHS', 'Tube', 'SCH10', 'SCH40', 'SCH80', 'GI-M', 'GI-H'], custom: ['tube', 'pipe'] },
    { id: 'plates', icon: '▤', families: ['Sheet', 'FB'], custom: ['plate'] },
    { id: 'bars', icon: '●', families: ['Rebar', 'RebarUS', 'SQ', 'HEX'], custom: ['roundBar'] },
    { id: 'angles', icon: 'L', families: ['L', 'T-IPE', 'T-HEA', 'T-HEB'], custom: ['angle'] },
    { id: 'stainless', icon: 'SS', families: ['SS-Sheet', 'SS-FB', 'SS-RB', 'SS-SHS', 'SS-RHS', 'SS-CHS', 'SS-L', 'SS-U', 'SS316-Sheet', 'SS316-FB', 'SS316-RB', 'SS316-SHS', 'SS316-RHS', 'SS316-CHS', 'SS316-L'], custom: ['plate', 'tube', 'pipe', 'roundBar', 'angle', 'channel'] },
    { id: 'aluminium', icon: 'Al', families: ['AL-Sheet', 'AL-FB', 'AL-RB', 'AL-SHS', 'AL-RHS', 'AL-CHS', 'AL-L', 'AL-U'], custom: ['plate', 'tube', 'pipe', 'roundBar', 'angle', 'channel'] },
    { id: 'othermetals', icon: 'Cu', families: ['GI-Sheet', 'CI-RB', 'CI-SQ', 'CI-FB', 'COP-RB', 'COP-FB', 'COP-Sheet', 'COP-Tube', 'BRS-RB', 'BRS-FB', 'BRS-Sheet', 'BRZ-RB'], custom: ['plate', 'pipe', 'roundBar'] }
  ];
  var FAMILY_AR = { SS: 'ستانلس 304', SS316: 'ستانلس 316', AL: 'ألمنيوم', CI: 'حديد زهر', COP: 'نحاس', BRS: 'براص', BRZ: 'برونز', GI: 'مجلفن' };
  var FAMILY_EN = { SS: 'Stainless 304', SS316: 'Stainless 316', AL: 'Aluminium', CI: 'Cast iron', COP: 'Copper', BRS: 'Brass', BRZ: 'Bronze', GI: 'Galvanised' };
  var KIND_AR = { Sheet: 'ألواح', FB: 'شرائح', RB: 'أسياخ دائرية', SQ: 'مربع مصمت', SHS: 'مربع مجوف', RHS: 'مستطيل مجوف', CHS: 'أنابيب', Tube: 'أنابيب', L: 'زوايا', U: 'قنوات' };
  var KIND_EN = { Sheet: 'Sheets', FB: 'Flat bars', RB: 'Round bars', SQ: 'Square bars', SHS: 'SHS', RHS: 'RHS', CHS: 'Pipes', Tube: 'Tubes', L: 'Angles', U: 'Channels' };
  function familyLabel(family) {
    var m = /^([A-Z0-9]+)-(.+)$/.exec(family || '');
    if (!m || !FAMILY_AR[m[1]] || !KIND_AR[m[2]]) return family;
    return state.language === 'ar' ? FAMILY_AR[m[1]] + ' · ' + KIND_AR[m[2]] : FAMILY_EN[m[1]] + ' · ' + KIND_EN[m[2]];
  }

  var state = {
    language: (typeof localStorage !== 'undefined' && localStorage.getItem('sf_explicit_ar') === '1') ? 'ar' : 'en',
    units: 'metric',
    category: null,
    query: '',
    selected: null,
    results: [],
    draft: null,
    price: '',
    currency: 'USD',
    priceTouched: false,
    priceFor: '',
    editingId: null,
    family: '',
    favorites: [],
    recent: [],
    toastTimer: null
  };
  var categoryNames = {
    plate: 'customPlate', tube: 'customTube', pipe: 'customPipe',
    roundBar: 'customBar', angle: 'customAngle', channel: 'customChannel'
  };

  var favKey = 'steelflow-favorites-v1';
  var recentKey = 'steelflow-recent-v1';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function readList(key) {
    try {
      var list = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(list) ? list.filter(function (id) { return typeof id === 'string' && profileById[id]; }) : [];
    } catch (error) { return []; }
  }
  function writeList(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (error) { console.error('Unable to save list:', error); }
  }

  function t(key) {
    var isAr = false;
    try { isAr = (localStorage.getItem('sf_explicit_ar') === '1' && state.language === 'ar'); } catch (e) {}
    var active = isAr ? 'ar' : 'en';
    var dict = copy[active] || copy.en;
    return dict[key] || copy.en[key] || key;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function number(value, digits) {
    if (!Number.isFinite(value)) return '—';
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: digits === undefined ? 2 : digits
    }).format(value);
  }

  function weight(kilograms) {
    var value = state.units === 'imperial' ? kilograms / window.SteelCalculator.kgPerLb : kilograms;
    var text = number(value, 3) + ' ' + t(state.units === 'imperial' ? 'lb' : 'kg');
    if (state.units === 'metric' && kilograms >= 1000) text += ' (' + number(kilograms / 1000, 3) + ' ' + t('tonne') + ')';
    return text;
  }

  function setWeightText(element, kilograms) {
    var from = element._kg;
    element._kg = kilograms;
    cancelAnimationFrame(element._raf);
    if (reducedMotion || !Number.isFinite(from) || from === kilograms) { element.textContent = weight(kilograms); return; }
    var start = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - start) / 320);
      element.textContent = weight(from + (kilograms - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) element._raf = requestAnimationFrame(step);
    })(start);
  }

  function linearMass(kilogramsPerMeter) {
    if (state.units === 'imperial') {
      return number(kilogramsPerMeter * window.SteelCalculator.metersPerFoot
        / window.SteelCalculator.kgPerLb, 2) + ' ' + t('lbft');
    }
    return number(kilogramsPerMeter, 2) + ' ' + t('kgm');
  }

  function lengthFactor() {
    return state.units === 'imperial' ? window.SteelCalculator.metersPerFoot : 1;
  }

  function dimensionFactor() {
    return state.units === 'imperial' ? window.SteelCalculator.millimetersPerInch : 1;
  }

  function lengthUnit() {
    return t(state.units === 'imperial' ? 'foot' : 'meter');
  }

  function dimensionUnit() {
    return t(state.units === 'imperial' ? 'inch' : 'mm');
  }

  function massLabel(profile) {
    if (profile.sheet) return number(window.SteelCalculator.profileKgPerM(profile) * profile.defaultLengthM, 2) + ' ' + t('perSheet');
    return linearMass(window.SteelCalculator.profileKgPerM(profile));
  }

  function categoryProfileCount(category) {
    return window.STEEL_PROFILES.filter(function (profile) {
      return category.families.indexOf(profile.family) !== -1;
    }).length;
  }

  function renderCategories() {
    $('#category-list').innerHTML = categories.map(function (category) {
      var selected = state.category === category.id;
      var count = categoryProfileCount(category);
      return '<button type="button" class="category-row' + (selected ? ' is-selected' : '')
        + '" data-category="' + category.id + '" aria-pressed="' + selected + '">'
        + '<span class="category-icon" aria-hidden="true">' + category.icon + '</span>'
        + '<span class="category-copy"><strong>' + escapeHtml(t(category.id)) + '</strong>'
        + '<small>' + escapeHtml(t(category.id + 'Hint')) + '</small></span>'
        + '<span class="category-count">' + (count ? number(count, 0) + ' ' + escapeHtml(t('sectionCount')) : '') + '</span>'
        + '<span class="category-arrow" aria-hidden="true">›</span></button>';
    }).join('');
  }

  function normalizeQuery(value) {
    return value.toLowerCase().replace(/[×]/g, 'x').replace(/\bubn\b/g, 'upn').replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/\s+/g, ' ').trim();
  }

  function statusBadge(profile) {
    var status = window.SteelSections.dataStatus(profile);
    var label = t({ table: 'statusTable', theory: 'statusTheory', review: 'statusReview' }[status]);
    return '<span class="badge badge-' + status + '" title="' + escapeHtml(label) + '">' + escapeHtml(label) + '</span>';
  }

  function favButton(id) {
    var on = state.favorites.indexOf(id) !== -1;
    return '<button type="button" class="fav-toggle' + (on ? ' is-on' : '') + '" data-fav="' + escapeHtml(id) + '" aria-pressed="' + on
      + '" aria-label="' + escapeHtml(t(on ? 'favRemove' : 'favAdd')) + '">' + (on ? '★' : '☆') + '</button>';
  }

  function toggleFavorite(id) {
    var index = state.favorites.indexOf(id);
    if (index === -1) state.favorites.unshift(id); else state.favorites.splice(index, 1);
    state.favorites = state.favorites.slice(0, 60);
    writeList(favKey, state.favorites);
    renderQuick();
    renderCatalog();
  }

  function pushRecent(id) {
    state.recent = [id].concat(state.recent.filter(function (entry) { return entry !== id; })).slice(0, 10);
    writeList(recentKey, state.recent);
    renderQuick();
  }

  function renderQuick() {
    var recent = state.recent.filter(function (id) { return state.favorites.indexOf(id) === -1; }).slice(0, 6);
    var chips = state.favorites.slice(0, 12).map(function (id) { return quickChip(id, true); })
      .concat(recent.map(function (id) { return quickChip(id, false); }));
    $('#quick-section').hidden = !chips.length;
    $('#quick-list').innerHTML = chips.join('');
  }

  function quickChip(id, isFav) {
    return '<button type="button" class="chip' + (isFav ? ' is-fav' : '') + '" data-quick="' + escapeHtml(id) + '"><span aria-hidden="true">'
      + (isFav ? '★' : '↺') + '</span>' + escapeHtml(window.steelProfileName(profileById[id].name, state.language)) + '</button>';
  }

  function renderCatalog() {
    var category = categories.find(function (entry) { return entry.id === state.category; });
    if (!category) return;
    $('#catalog-title').textContent = t('catalogTitle') + ' · ' + t(category.id);
    $('#category-description').textContent = t(category.id + 'Hint');
    var query = normalizeQuery(state.query);
    var profiles = window.STEEL_PROFILES.filter(function (profile) {
      var matchesCategory = category.families.indexOf(profile.family) !== -1 && (!state.family || profile.family === state.family);
      var searchText = normalizeQuery(profile.name + ' ' + profile.family + ' ' + profile.standard + ' ' + FAMILY_AR[profile.family.split('-')[0]] + ' ' + (KIND_AR[profile.family.split('-')[1]] || '') + ' ' + familyLabel(profile.family));
      return matchesCategory && (!query || searchText.indexOf(query) !== -1);
    });
    $('#family-filter').hidden = category.families.length < 2;
    $('#family-filter').innerHTML = category.families.length < 2 ? '' : [''].concat(category.families).map(function (family) {
      var on = state.family === family;
      return '<button type="button" class="chip' + (on ? ' is-active' : '') + '" data-family="' + escapeHtml(family) + '" aria-pressed="' + on + '">'
        + escapeHtml(family ? familyLabel(family) : t('allFamilies')) + '</button>';
    }).join('');
    $('#catalog-count').textContent = number(profiles.length, 0) + ' ' + t('sectionCount');
    $('#profile-list').innerHTML = profiles.length ? profiles.map(function (profile) {
      return '<article class="profile-row"><div class="profile-details"><strong>' + escapeHtml(window.steelProfileName(profile.name, state.language))
        + '</strong>' + statusBadge(profile) + '<small>' + escapeHtml(massLabel(profile))
        + (profile.dimensions ? ' · ' + escapeHtml(profile.dimensions) + ' ' + t('mm') : '')
        + ' · ' + escapeHtml(window.steelStandardLabel(profile.standard, state.language)) + '</small></div>'
        + '<div class="row-actions">' + favButton(profile.id)
        + '<button type="button" class="select-profile" data-profile="' + escapeHtml(profile.id) + '">'
        + escapeHtml(t('choose')) + '<span aria-hidden="true">›</span></button></div></article>';
    }).join('') : (category.families.length ? '<p class="no-results">' + escapeHtml(t('noResults')) + '</p>' : '');

    var customOptions = category.custom.map(function (type) {
      return '<button type="button" class="custom-option" data-custom="' + type + '"><span aria-hidden="true">'
        + escapeHtml(t(categoryNames[type])) + '</span><strong>' + escapeHtml(t('addCustom')) + ' <b aria-hidden="true">＋</b></strong></button>';
    }).join('');
    $('#custom-options').innerHTML = customOptions;
    $('#custom-options').hidden = !customOptions;
  }

  function standardForProfile(profile) {
    return window.steelStandardLabel(profile.standard, state.language);
  }

  function defaultDraft(type) {
    var draft = { type: type, quantity: 1, lengthM: 6 };
    if (type === 'plate') Object.assign(draft, { widthMm: 1000, lengthMm: 2000, thicknessMm: 10 });
    if (type === 'tube') Object.assign(draft, { widthMm: 50, heightMm: 50, thicknessMm: 2 });
    if (type === 'pipe') Object.assign(draft, { diameterMm: 60.3, thicknessMm: 3.2 });
    if (type === 'roundBar') Object.assign(draft, { diameterMm: 20 });
    if (type === 'angle') Object.assign(draft, { legAMm: 50, legBMm: 50, thicknessMm: 5 });
    if (type === 'channel') Object.assign(draft, { heightMm: 100, widthMm: 50, webThicknessMm: 5, flangeThicknessMm: 7 });
    return draft;
  }

  function chooseProfile(profileId) {
    var profile = profileById[profileId];
    if (!profile) return;
    state.selected = { type: 'profile', profileId: profileId };
    state.draft = Object.assign(defaultDraft('profile'), { profileId: profileId });
    if (profile.defaultLengthM) state.draft.lengthM = profile.defaultLengthM;
    state.editingId = null;
    pushRecent(profileId);
    showCalculator();
  }

  function chooseCustom(type) {
    state.selected = { type: type };
    state.draft = defaultDraft(type);
    state.draft.material = 'steel';
    state.editingId = null;
    showCalculator();
  }

  function showCalculator() {
    renderCalculator();
    $('#calculator-section').hidden = false;
    $('#calculator-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  var fieldDefinitions = {
    profile: [['lengthM', 'length', true], ['quantity', 'qty']],
    plate: [['widthMm', 'width', false], ['lengthMm', 'length', false], ['thicknessMm', 'thickness', false], ['quantity', 'qty']],
    tube: [['widthMm', 'width', false], ['heightMm', 'height', false], ['thicknessMm', 'thickness', false], ['lengthM', 'length', true], ['quantity', 'qty']],
    pipe: [['diameterMm', 'diameter', false], ['thicknessMm', 'thickness', false], ['lengthM', 'length', true], ['quantity', 'qty']],
    roundBar: [['diameterMm', 'diameter', false], ['lengthM', 'length', true], ['quantity', 'qty']],
    angle: [['legAMm', 'legA', false], ['legBMm', 'legB', false], ['thicknessMm', 'thickness', false], ['lengthM', 'length', true], ['quantity', 'qty']],
    channel: [['heightMm', 'height', false], ['widthMm', 'width', false], ['webThicknessMm', 'webThickness', false], ['flangeThicknessMm', 'flangeThickness', false], ['lengthM', 'length', true], ['quantity', 'qty']]
  };

  function fieldHtml(definition) {
    var property = definition[0];
    var key = definition[1];
    var isLength = definition[2] === true;
    var isQuantity = property === 'quantity';
    var factor = isLength ? lengthFactor() : isQuantity ? 1 : dimensionFactor();
    var value = state.draft[property] / factor;
    var unit = isQuantity ? '' : isLength ? lengthUnit() : dimensionUnit();
    var min = isQuantity ? 1 : 0.01;
    var step = isQuantity ? 1 : 'any';
    return '<label class="input-field"><span>' + escapeHtml(t(key)) + (unit ? ' · ' + escapeHtml(unit) : '') + '</span>'
      + '<input type="number" min="' + min + '" step="' + step + '" inputmode="decimal"'
      + (property === 'diameterMm' && state.selected && state.selected.type === 'roundBar' && state.units === 'metric' ? ' list="rebar-diameters"' : '')
      + ' data-draft-field="'
      + property + '" value="' + (Number.isFinite(value) ? String(Number(value.toFixed(5))) : '') + '"></label>';
  }

  function showMaterialNote() {
    var density = window.SteelCalculator.densities[state.draft.material] || window.SteelCalculator.steelDensityKgM3;
    $('#material-note').textContent = t('density') + ': ' + number(density, 0) + ' ' + (state.units === 'imperial' ? 'kg/m³' : 'kg/m³');
  }

  function currentItem() {
    return Object.assign({}, state.draft);
  }

  function calculateDraft() {
    return window.SteelCalculator.calculateItem(currentItem(), profileById);
  }

  var manualPriceKey = 'steelflow-manual-prices-v1';

  function money(value, currency, digits) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency', currency: currency, maximumFractionDigits: digits === undefined ? 2 : digits
    }).format(value);
  }

  function savedSupplierPrice(profileId) {
    // Lowest price the user saved on the Prices page for this section (same currency first).
    try {
      var entries = JSON.parse(localStorage.getItem(manualPriceKey) || '[]');
      if (!Array.isArray(entries)) return null;
      entries = entries.filter(function (entry) {
        return entry && entry.sectionId === profileId && Number.isFinite(entry.pricePerKg) && entry.pricePerKg > 0
          && ['SAR', 'USD', 'EUR', 'CNY'].indexOf(entry.currency) !== -1 && typeof entry.supplier === 'string';
      });
      if (!entries.length) return null;
      var pool = entries.filter(function (entry) { return entry.currency === state.currency; });
      return pool.length ? pool.sort(function (a, b) { return a.pricePerKg - b.pricePerKg; })[0] : null;
    } catch (error) {
      console.error('Unable to read saved supplier prices:', error);
      return null;
    }
  }

  function syncPriceWithSelection() {
    var key = state.selected.type + ':' + (state.selected.profileId || '');
    if (state.priceFor === key) return;
    state.priceFor = key;
    state.priceTouched = false;
    state.price = '';
    $('#price-source').textContent = '';
    var saved = state.selected.type === 'profile' ? savedSupplierPrice(state.selected.profileId) : null;
    if (saved) {
      state.price = String(saved.pricePerKg);
      $('#price-source').textContent = t('fromMyPrices').replace('{s}', saved.supplier);
    }
    $('#price-per-kg').value = state.price;
    $('#price-currency').value = state.currency;
  }

  function currentPrice() {
    var price = Number(state.price);
    return Number.isFinite(price) && price > 0 ? price : 0;
  }

  function updateCost(result) {
    var price = currentPrice();
    var box = $('#cost-result');
    if (!price || !result.valid) { box.hidden = true; return; }
    box.hidden = false;
    var isPlate = state.selected.type === 'plate';
    var unitKg = isPlate ? result.kilograms / state.draft.quantity : result.kgPerM;
    $('#unit-cost-label').textContent = t(isPlate ? 'pieceCost' : 'unitCost');
    $('#unit-cost').textContent = money(unitKg * price, state.currency);
    $('#total-cost').textContent = money(result.kilograms * price, state.currency);
  }

  function updateCalculation() {
    if (!state.draft) return;
    var result = calculateDraft();
    var error = $('#calculation-feedback');
    var selectedType = state.selected.type;
    error.textContent = result.valid ? '' : (result.error === 'dimensions' ? t('dimensionError') : t('entryError'));
    error.hidden = result.valid;
    $('#save-result').disabled = !result.valid;
    updateCost(result);
    if (!result.valid) {
      $('#unit-weight').textContent = '—';
      $('#calculated-weight').textContent = '—';
      $('#calculated-weight')._kg = NaN;
      return;
    }
    if (selectedType === 'plate') {
      $('#unit-weight').textContent = weight(result.kilograms / state.draft.quantity);
      $('#unit-weight').parentElement.firstElementChild.textContent = t('plateWeight');
    } else {
      $('#unit-weight').textContent = linearMass(result.kgPerM);
      $('#unit-weight').parentElement.firstElementChild.textContent = t(state.units === 'imperial' ? 'unitWeightImperial' : 'unitWeight');
    }
    setWeightText($('#calculated-weight'), result.kilograms);
    renderDetails(result);
  }

  function fmt(value, digits) { return number(value, digits === undefined ? 2 : digits); }

  function detailRows(result) {
    var S = window.SteelSections;
    var rows = [];
    var u = function (key) { return ' ' + t(key); };
    var selected = state.selected;
    if (selected.type === 'profile') {
      var profile = profileById[selected.profileId];
      var d = S.details(profile);
      if (profile.sheet) {
        var sh = profile.sheet, areaM2 = sh.w * sh.l / 1e6;
        rows.push([t('dSheetArea'), fmt(areaM2, 3) + u('m2')]);
        rows.push([t('dKgM2'), fmt(sh.t * (profile.density || S.DENSITY) / 1000, 2) + ' ' + t('kg')]);
        rows.push([t('dSheetFaces'), fmt(2 * areaM2 + 2 * (sh.w + sh.l) * sh.t / 1e6, 2) + u('m2')]);
        rows.push([t('dSource'), window.steelStandardLabel(profile.standard, state.language)]);
        rows.push([t('dStatus'), t('statusTheory')]);
        return rows;
      }
      rows.push([t('dArea'), fmt(d.areaCm2) + u('cm2')]);
      rows.push([t('dBar6'), fmt(d.kgPer6m) + ' ' + t('kg')]);
      rows.push([t('dBar12'), fmt(d.kgPer12m) + ' ' + t('kg')]);
      rows.push([t('dPerTonne'), fmt(d.mPerTonne, 1) + ' ' + t('meter')]);
      if (d.surfaceM2PerM) {
        var basis = { dims: 'basisTable', outer: 'basisOuter', approx: 'basisApprox' }[d.surfaceBasis];
        rows.push([t('dSurface'), fmt(d.surfaceM2PerM, 3) + u('m2m'), t(basis)]);
        rows.push([t('dSurfaceTonne'), fmt(d.surfaceM2PerTonne, 1) + u('m2t')]);
        var lengthM = state.draft.lengthM, qty = state.draft.quantity;
        if (result.valid) rows.push([t('dSurfaceTotal'), fmt(d.surfaceM2PerM * lengthM * qty, 2) + u('m2')]);
      }
      if (d.dims && d.props) {
        rows.push([t('dDims'), d.dims.h + ' × ' + d.dims.b + ' × ' + d.dims.tw + ' × ' + d.dims.tf + ' ' + t('mm')]);
        rows.push([t('dRadius'), d.dims.r + ' ' + t('mm')]);
        rows.push([t('dIx'), fmt(d.props.ixCm4, 1) + u('cm4')]);
        rows.push([t('dIy'), fmt(d.props.iyCm4, 1) + u('cm4')]);
        rows.push([t('dWx'), fmt(d.props.wxCm3, 1) + u('cm3')]);
        rows.push([t('dWy'), fmt(d.props.wyCm3, 1) + u('cm3')]);
        rows.push([t('dRx'), fmt(d.props.rxCm, 2) + u('cm')]);
        rows.push([t('dRy'), fmt(d.props.ryCm, 2) + u('cm')]);
      } else if (d.dims && !d.props && d.surfaceBasis === 'approx') {
        rows.push([t('dDims'), d.dims.h + ' × ' + d.dims.b + ' × ' + d.dims.tw + ' × ' + d.dims.tf + ' ' + t('mm')]);
      }
      rows.push([t('dSource'), window.steelStandardLabel(profile.standard, state.language)]);
      rows.push([t('dStatus'), t({ table: 'statusTable', theory: 'statusTheory', review: 'statusReview' }[d.status])]);
      return rows;
    }
    if (!result.valid) return rows;
    var density = S.DENSITY;
    var perMeter = selected.type === 'plate' ? null : result.kgPerM;
    var material = window.SteelCalculator.densities[state.draft.material] || density;
    if (perMeter) {
      rows.push([t('dArea'), fmt(perMeter / material * 1e4) + u('cm2')]);
      rows.push([t('dBar6'), fmt(perMeter * 6) + ' ' + t('kg')]);
      rows.push([t('dBar12'), fmt(perMeter * 12) + ' ' + t('kg')]);
      rows.push([t('dPerTonne'), fmt(1000 / perMeter, 1) + ' ' + t('meter')]);
      var surface = S.customSurface(state.draft);
      if (surface) {
        rows.push([t('dSurface'), fmt(surface, 3) + u('m2m'), t('basisOuter')]);
        rows.push([t('dSurfaceTotal'), fmt(surface * state.draft.lengthM * state.draft.quantity, 2) + u('m2')]);
      }
    } else {
      var faces = 2 * state.draft.widthMm * state.draft.lengthMm / 1e6;
      var edges = 2 * (state.draft.widthMm + state.draft.lengthMm) * state.draft.thicknessMm / 1e6;
      rows.push([t('dSurfaceTotal'), fmt((faces + edges) * state.draft.quantity, 2) + u('m2')]);
    }
    return rows;
  }

  function renderDetails(result) {
    var rows = detailRows(result);
    $('#section-details').hidden = !rows.length;
    $('#details-grid').innerHTML = rows.map(function (row) {
      return '<div class="detail"><span>' + escapeHtml(row[0]) + '</span><strong>' + escapeHtml(row[1]) + '</strong>'
        + (row[2] ? '<small>' + escapeHtml(row[2]) + '</small>' : '') + '</div>';
    }).join('');
    var link = $('#tools-link');
    link.href = './tools.html' + (state.selected.type === 'profile' ? '?s=' + encodeURIComponent(state.selected.profileId) : '');
    var report = $('#report-link');
    var supportEmail = window.STEELFLOW_CONFIG && window.STEELFLOW_CONFIG.supportEmail;
    report.hidden = !(supportEmail && state.selected.type === 'profile');
    if (!report.hidden) {
      var profile = profileById[state.selected.profileId];
      report.href = 'mailto:' + supportEmail + '?subject=' + encodeURIComponent('SteelFlow: ' + profile.name)
        + '&body=' + encodeURIComponent('Section: ' + profile.name + '\nApp value: ' + massLabel(profile) + '\nSource: ' + profile.standard + '\n\nCorrect value / source:\n');
    }
  }

  function renderCalculator() {
    var selected = state.selected;
    if (!selected || !state.draft) return;
    var profile = selected.type === 'profile' ? profileById[selected.profileId] : null;
    var name = profile ? window.steelProfileName(profile.name, state.language) : t(categoryNames[selected.type]);
    var basis = profile ? standardForProfile(profile) + ' · ' + massLabel(profile) : t('theoretical');
    $('#selected-name').textContent = name;
    $('#selected-mass').textContent = basis;
    $('#selection-description').textContent = profile ? t('profileDescription') : t('customDescription');
    $('#dimension-fields').innerHTML = fieldDefinitions[selected.type].map(fieldHtml).join('');
    $('#calculation-feedback').hidden = true;
    var custom = state.selected.type !== 'profile';
    $('#material-box').hidden = !custom;
    if (custom) { $('#material').value = state.draft.material || 'steel'; showMaterialNote(); }
    syncPriceWithSelection();
    updateEditUi();
    updateCalculation();
  }

  function activeProject() { return SteelStore.active(state.store); }

  function saveResults() {
    activeProject().items = state.results;
    if (!SteelStore.save(state.store)) showToast(t('saveError'));
  }

  function isKnownResult(result) {
    return result && typeof result.id === 'string'
      && (result.type === 'profile' ? Boolean(profileById[result.profileId])
        : Object.prototype.hasOwnProperty.call(categoryNames, result.type))
      && Number.isFinite(result.kilograms) && result.kilograms > 0;
  }

  function restoreResults() {
    state.store = SteelStore.load();
    var project = activeProject();
    state.results = project.items.filter(isKnownResult);
    state.currency = project.currency;
  }

  function renderProjects() {
    $('#project-select').innerHTML = state.store.projects.map(function (project) {
      return '<option value="' + escapeHtml(project.id) + '"' + (project.id === state.store.active ? ' selected' : '') + '>'
        + escapeHtml(project.name) + ' (' + project.items.length + ')</option>';
    }).join('');
  }

  function switchProject(id) {
    saveResults();
    state.store.active = id;
    var project = activeProject();
    state.results = project.items.filter(isKnownResult);
    state.currency = project.currency;
    state.priceFor = '';
    $('#price-currency').value = state.currency;
    SteelStore.save(state.store);
    if (state.selected) renderCalculator();
    renderResults();
  }

  function addProject(project) {
    state.store.projects.push(project);
    switchProject(project.id);
  }

  function itemCost(result) { return result.kilograms * result.pricePerKg; }

  function renderResults() {
    var section = $('#results-section');
    renderProjects();
    section.hidden = !state.results.length && state.store.projects.length < 2;
    if (!state.results.length) {
      $('#results-list').innerHTML = '';
      $('#combined-weight').textContent = '—';
      $('#combined-cost-row').hidden = true;
      return;
    }
    $('#results-list').innerHTML = state.results.map(function (result) {
      var name = result.profileId && profileById[result.profileId]
        ? window.steelProfileName(profileById[result.profileId].name, state.language)
        : t(categoryNames[result.type] || 'customChannel');
      return '<article class="result-row"><div><strong>' + escapeHtml(name) + '</strong><small>'
        + escapeHtml(resultDescription(result)) + '</small>'
        + (hasCost(result) ? '<small class="result-cost">' + escapeHtml(money(result.pricePerKg, state.currency, 4) + ' / ' + t('kg') + ' = ' + money(itemCost(result), state.currency)) + '</small>' : '')
        + '</div><strong class="result-value">' + escapeHtml(weight(result.kilograms))
        + '</strong><button type="button" class="edit-result" data-edit-result="' + escapeHtml(result.id)
        + '" aria-label="' + escapeHtml(t('edit') + ' ' + name) + '">✎</button><button type="button" class="remove-result" data-remove-result="' + escapeHtml(result.id)
        + '" aria-label="' + escapeHtml(t('remove') + ' ' + name) + '">×</button></article>';
    }).join('');
    var total = state.results.reduce(function (sum, result) { return sum + result.kilograms; }, 0);
    setWeightText($('#combined-weight'), total);
    var priced = state.results.filter(hasCost);
    $('#combined-cost-row').hidden = !priced.length;
    $('#combined-cost').textContent = money(priced.reduce(function (sum, result) { return sum + itemCost(result); }, 0), state.currency);
  }

  function hasCost(result) {
    return Number.isFinite(result.pricePerKg) && result.pricePerKg > 0;
  }

  function resultDescription(result) {
    var dimension = dimensionUnit();
    var quantity = number(result.quantity, 0);
    if (result.type === 'plate') {
      return number(result.widthMm / dimensionFactor(), 1) + ' × '
        + number(result.lengthMm / dimensionFactor(), 1) + ' × '
        + number(result.thicknessMm / dimensionFactor(), 1) + ' ' + dimension
        + ' · ' + quantity + ' ' + t('qty');
    }
    var details = '';
    if (result.type === 'tube') {
      details = number(result.widthMm / dimensionFactor(), 1) + ' × '
        + number(result.heightMm / dimensionFactor(), 1) + ' × '
        + number(result.thicknessMm / dimensionFactor(), 1) + ' ' + dimension + ' · ';
    } else if (result.type === 'pipe') {
      details = number(result.diameterMm / dimensionFactor(), 1) + ' × '
        + number(result.thicknessMm / dimensionFactor(), 1) + ' ' + dimension + ' · ';
    } else if (result.type === 'roundBar') {
      details = number(result.diameterMm / dimensionFactor(), 1) + ' ' + dimension + ' · ';
    } else if (result.type === 'angle') {
      details = number(result.legAMm / dimensionFactor(), 1) + ' × '
        + number(result.legBMm / dimensionFactor(), 1) + ' × '
        + number(result.thicknessMm / dimensionFactor(), 1) + ' ' + dimension + ' · ';
    } else if (result.type === 'channel') {
      details = number(result.heightMm / dimensionFactor(), 1) + ' × '
        + number(result.widthMm / dimensionFactor(), 1) + ' × '
        + number(result.webThicknessMm / dimensionFactor(), 1) + ' × '
        + number(result.flangeThicknessMm / dimensionFactor(), 1) + ' ' + dimension + ' · ';
    }
    return details + number(result.lengthM / lengthFactor(), 2) + ' ' + lengthUnit()
      + ' × ' + quantity + ' ' + t('qty');
  }

  function startEdit(id) {
    var result = state.results.find(function (entry) { return entry.id === id; });
    if (!result) return;
    var draft = Object.assign({}, result);
    var price = draft.pricePerKg;
    delete draft.id; delete draft.kilograms; delete draft.pricePerKg;
    state.selected = result.type === 'profile' ? { type: 'profile', profileId: result.profileId } : { type: result.type };
    state.draft = draft;
    state.editingId = id;
    state.priceFor = state.selected.type + ':' + (state.selected.profileId || '');
    state.price = price ? String(price) : '';
    state.priceTouched = true;
    $('#price-per-kg').value = state.price;
    $('#price-source').textContent = '';
    showCalculator();
  }

  function updateEditUi() {
    var editing = Boolean(state.editingId);
    $('#save-result').textContent = t(editing ? 'updateResult' : 'saveResult');
    $('#cancel-edit').hidden = !editing;
  }

  function saveCurrentResult() {
    var result = calculateDraft();
    if (!result.valid) return;
    var entry = Object.assign({}, state.draft, {
      id: state.editingId || 'result-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
      kilograms: result.kilograms
    }, currentPrice() ? { pricePerKg: currentPrice() } : {});
    var index = state.editingId ? state.results.findIndex(function (item) { return item.id === state.editingId; }) : -1;
    if (index !== -1) state.results[index] = entry; else state.results.unshift(entry);
    var wasEditing = index !== -1;
    state.editingId = null;
    updateEditUi();
    saveResults();
    renderResults();
    showToast(t(wasEditing ? 'resultUpdated' : 'resultAdded'));
  }

  function shareImage() {
    if (!state.results.length) return;
    var rtl = state.language === 'ar';
    var rows = state.results.slice(0, 14);
    var width = 1080, rowH = 74, top = 250;
    var height = top + rows.length * rowH + 190;
    var canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    var ctx = canvas.getContext('2d');
    if (!ctx) { showToast(t('imageError')); return; }
    var font = 'system-ui, "Segoe UI", "Noto Sans Arabic", Tahoma, Arial, sans-serif';
    var grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#0c1620'); grad.addColorStop(1, '#1c4258');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#ff8a1f'; ctx.fillRect(0, 0, width, 10);
    ctx.direction = rtl ? 'rtl' : 'ltr';
    var edge = rtl ? width - 70 : 70;
    var opposite = rtl ? 70 : width - 70;
    ctx.textAlign = rtl ? 'right' : 'left';
    ctx.fillStyle = '#ffffff'; ctx.font = '700 54px ' + font;
    ctx.fillText(state.language === 'ar' ? 'حاسبة المعادن' : 'SteelFlow', edge, 110);
    ctx.fillStyle = '#9fb8cc'; ctx.font = '400 30px ' + font;
    ctx.fillText(activeProject().name, edge, 165);
    ctx.fillText(new Date().toLocaleDateString(rtl ? 'ar-SA-u-nu-latn' : 'en-GB'), edge, 210);
    rows.forEach(function (result, i) {
      var y = top + i * rowH;
      ctx.fillStyle = i % 2 ? '#ffffff0d' : '#ffffff18';
      ctx.fillRect(40, y, width - 80, rowH - 8);
      var name = result.profileId && profileById[result.profileId] ? profileById[result.profileId].name : t(categoryNames[result.type] || 'customChannel');
      ctx.fillStyle = '#ffffff'; ctx.font = '600 30px ' + font; ctx.textAlign = rtl ? 'right' : 'left';
      ctx.fillText(name, edge, y + 34);
      ctx.fillStyle = '#9fb8cc'; ctx.font = '400 22px ' + font;
      ctx.fillText(resultDescription(result).slice(0, 56), edge, y + 58);
      ctx.fillStyle = '#ffb347'; ctx.font = '700 30px ' + font; ctx.textAlign = rtl ? 'left' : 'right'; ctx.direction = 'ltr';
      ctx.fillText(weight(result.kilograms).replace(/ \(.*\)$/, ''), opposite, y + 44);
      ctx.direction = rtl ? 'rtl' : 'ltr';
    });
    var total = state.results.reduce(function (sum, result) { return sum + result.kilograms; }, 0);
    var y0 = top + rows.length * rowH + 40;
    ctx.fillStyle = '#ff8a1f'; ctx.fillRect(40, y0, width - 80, 96);
    ctx.fillStyle = '#0c1620'; ctx.font = '700 32px ' + font; ctx.textAlign = rtl ? 'right' : 'left';
    ctx.fillText(t('combinedWeight'), rtl ? width - 70 : 70, y0 + 60);
    ctx.font = '800 40px ' + font; ctx.textAlign = rtl ? 'left' : 'right'; ctx.direction = 'ltr';
    ctx.fillText(weight(total).replace(/ \(.*\)$/, ''), rtl ? 70 : width - 70, y0 + 62);
    canvas.toBlob(async function (blob) {
      if (!blob) { showToast(t('imageError')); return; }
      var file = new File([blob], 'SteelFlow-result.png', { type: 'image/png' });
      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
      } catch (error) {
        if (error && error.name === 'AbortError') return;
      }
      var link = document.createElement('a');
      link.href = URL.createObjectURL(blob); link.download = 'SteelFlow-result.png';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(function () { URL.revokeObjectURL(link.href); }, 2000);
    }, 'image/png');
  }

  function loadPreferences() {
    try {
      var saved = JSON.parse(localStorage.getItem(preferenceKey) || 'null');
      if (saved && (saved.units === 'metric' || saved.units === 'imperial')) state.units = saved.units;
      var savedLanguage = localStorage.getItem('steelflow-language');
      if (savedLanguage === 'ar' || savedLanguage === 'en') state.language = savedLanguage;
    } catch (error) {
      console.error('Unable to restore SteelFlow preferences:', error);
    }
  }

  function showToast(message) {
    var toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2800);
  }

  function setLanguage(language) {
    if (language === 'ar') {
      try { localStorage.setItem('sf_explicit_ar', '1'); } catch (e) {}
    } else if (language === 'en') {
      try { localStorage.removeItem('sf_explicit_ar'); } catch (e) {}
    } else {
      language = 'en';
    }
    state.language = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(function (element) {
      var value = copy[language][element.dataset.i18n];
      if (value) element.innerHTML = value;
    });
    $$('[data-i18n-placeholder]').forEach(function (element) {
      element.placeholder = copy[language][element.dataset.i18nPlaceholder];
    });
    $$('[data-i18n-aria-label]').forEach(function (element) {
      element.setAttribute('aria-label', copy[language][element.dataset.i18nAriaLabel]);
    });
    document.title = language === 'ar' ? 'حاسبة المعادن' : 'SteelFlow';
    try { localStorage.setItem('steelflow-language', language); }
    catch (error) { console.error('Unable to save language preference:', error); }
    renderCategories();
    renderQuick();
    if (state.category) renderCatalog();
    if (state.selected) renderCalculator();
    renderResults();
    document.documentElement.classList.remove('i18n-pending');
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    navigator.serviceWorker.register('./service-worker.js').catch(function (error) {
      console.error('Service worker registration failed:', error);
    });
  }

  function installApp() {
    var button = $('#install-app');
    var promptEvent = null;
    if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) button.hidden = true;
    window.addEventListener('beforeinstallprompt', function (event) {
      event.preventDefault();
      promptEvent = event;
    });
    button.addEventListener('click', async function () {
      if (!promptEvent) {
        showToast(t('installHelp'));
        return;
      }
      var event = promptEvent;
      promptEvent = null;
      try {
        await event.prompt();
        if ((await event.userChoice).outcome === 'accepted') button.hidden = true;
      } catch (error) {
        console.error('Unable to show install prompt:', error);
        showToast(t('installHelp'));
      }
    });
    window.addEventListener('appinstalled', function () { button.hidden = true; });
  }

  function initialize() {
    loadPreferences();
    restoreResults();
    $('#price-currency').value = state.currency;
    $('#measurement-system').value = state.units;
    $('#calculation-feedback').hidden = true;
    $('#category-list').addEventListener('click', function (event) {
      var button = event.target.closest('[data-category]');
      if (!button) return;
      state.category = button.dataset.category;
      state.family = '';
      state.query = '';
      $('#profile-search').value = '';
      $('#catalog-section').hidden = false;
      $('#calculator-section').hidden = true;
      renderCategories();
      renderCatalog();
      $('#catalog-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('#profile-search').addEventListener('input', function (event) {
      state.query = event.target.value;
      renderCatalog();
    });
    $('#profile-list').addEventListener('click', function (event) {
      var star = event.target.closest('[data-fav]');
      if (star) { toggleFavorite(star.dataset.fav); return; }
      var button = event.target.closest('[data-profile]');
      if (button) chooseProfile(button.dataset.profile);
    });
    $('#family-filter').addEventListener('click', function (event) {
      var chip = event.target.closest('[data-family]');
      if (!chip) return;
      state.family = chip.dataset.family;
      renderCatalog();
    });
    $('#quick-list').addEventListener('click', function (event) {
      var chip = event.target.closest('[data-quick]');
      if (chip) chooseProfile(chip.dataset.quick);
    });
    $('#cancel-edit').addEventListener('click', function () {
      state.editingId = null;
      updateEditUi();
      showToast(t('cancelEdit'));
    });
    $('#share-image').addEventListener('click', shareImage);
    $('#custom-options').addEventListener('click', function (event) {
      var button = event.target.closest('[data-custom]');
      if (button) chooseCustom(button.dataset.custom);
    });
    $('#dimension-fields').addEventListener('input', function (event) {
      var input = event.target.closest('[data-draft-field]');
      if (!input || !state.draft) return;
      var value = input.value === '' ? 0 : Number(input.value);
      if (!Number.isFinite(value)) return;
      var property = input.dataset.draftField;
      if (property === 'lengthM') value *= lengthFactor();
      else if (property !== 'quantity') value *= dimensionFactor();
      state.draft[property] = value;
      updateCalculation();
    });
    $('#material').addEventListener('change', function (event) {
      if (!state.draft) return;
      state.draft.material = event.target.value;
      showMaterialNote();
      updateCalculation();
    });
    $('#backup-export').addEventListener('click', function () {
      saveResults();
      var blob = new Blob([JSON.stringify(SteelStore.exportBackup(), null, 2)], { type: 'application/json' });
      var link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'SteelFlow-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(function () { URL.revokeObjectURL(link.href); }, 2000);
      showToast(t('backupDone'));
    });
    $('#backup-import').addEventListener('change', function (event) {
      var file = event.target.files[0];
      event.target.value = '';
      if (!file) return;
      if (file.size > 5000000) return showToast(t('backupBad'));
      var reader = new FileReader();
      reader.onload = function () {
        var data = SteelStore.parseBackup(String(reader.result));
        if (!data) return showToast(t('backupBad'));
        if (!window.confirm(t('backupConfirm'))) return;
        if (!SteelStore.applyBackup(data)) return showToast(t('saveError'));
        window.location.reload();
      };
      reader.onerror = function () { showToast(t('backupBad')); };
      reader.readAsText(file);
    });
    $('#save-result').addEventListener('click', saveCurrentResult);
    $('#price-per-kg').addEventListener('input', function (event) {
      state.price = event.target.value;
      state.priceTouched = true;
      $('#price-source').textContent = '';
      updateCalculation();
    });
    $('#price-currency').addEventListener('change', function (event) {
      state.currency = event.target.value;
      activeProject().currency = state.currency;
      saveResults();
      state.priceFor = '';
      syncPriceWithSelection();
      updateCalculation();
      renderResults();
    });
    $('#project-select').addEventListener('change', function (event) { switchProject(event.target.value); });
    $('#project-new').addEventListener('click', function () {
      var name = window.prompt(t('projectNamePrompt'), SteelStore.defaultName(state.store.projects.length + 1));
      if (name === null) return;
      var project = SteelStore.create(name.trim() || SteelStore.defaultName(state.store.projects.length + 1));
      project.currency = state.currency;
      addProject(project);
    });
    $('#project-rename').addEventListener('click', function () {
      var name = window.prompt(t('projectNamePrompt'), activeProject().name);
      if (name === null || !name.trim()) return;
      activeProject().name = name.trim().slice(0, 80);
      saveResults();
      renderResults();
    });
    $('#project-duplicate').addEventListener('click', function () {
      saveResults();
      var source = activeProject();
      var copy = SteelStore.cleanProject(Object.assign({}, JSON.parse(JSON.stringify(source)), {
        id: SteelStore.uid('p'), name: (source.name + t('copySuffix')).slice(0, 80), createdAt: new Date().toISOString()
      }));
      copy.items = copy.items.map(function (item) { return Object.assign({}, item, { id: SteelStore.uid('result-') }); });
      addProject(copy);
    });
    $('#project-delete').addEventListener('click', function () {
      if (!window.confirm(t('projectDeleteConfirm'))) return;
      var id = state.store.active;
      state.store.projects = state.store.projects.filter(function (project) { return project.id !== id; });
      if (!state.store.projects.length) state.store.projects.push(SteelStore.create(SteelStore.defaultName(1)));
      state.store.active = state.store.projects[0].id;
      state.results = activeProject().items.filter(isKnownResult);
      switchProject(state.store.active);
    });
    $('#results-list').addEventListener('click', function (event) {
      var editButton = event.target.closest('[data-edit-result]');
      if (editButton) { startEdit(editButton.dataset.editResult); return; }
      var button = event.target.closest('[data-remove-result]');
      if (!button) return;
      state.results = state.results.filter(function (result) { return result.id !== button.dataset.removeResult; });
      saveResults();
      renderResults();
    });
    $('#share-results').addEventListener('click', async function () {
      if (!state.results.length) return;
      var lines = state.results.map(function (result) {
        var name = result.profileId && profileById[result.profileId]
          ? profileById[result.profileId].name : t(categoryNames[result.type] || 'customChannel');
        return name + ' — ' + resultDescription(result) + ' — ' + weight(result.kilograms)
          + (hasCost(result) ? ' — ' + money(itemCost(result), state.currency) : '');
      });
      var total = state.results.reduce(function (sum, result) { return sum + result.kilograms; }, 0);
      var text = (document.documentElement.lang === 'en' ? 'SteelFlow' : 'حاسبة المعادن') + ' — ' + activeProject().name + '\n' + lines.join('\n') + '\n' + t('combinedWeight') + ': ' + weight(total);
      var costText = $('#combined-cost-row').hidden ? '' : '\n' + t('combinedCost') + ': ' + $('#combined-cost').textContent;
      text += costText;
      try {
        if (navigator.share) await navigator.share({ text: text });
        else { await navigator.clipboard.writeText(text); showToast(t('copied')); }
      } catch (error) {
        if (error && error.name === 'AbortError') return;
        console.error('Unable to copy or share results:', error);
        showToast(t('copyError'));
      }
    });
    $('#clear-results').addEventListener('click', function () {
      if (!window.confirm(t('clearConfirm'))) return;
      state.results = [];
      saveResults();
      renderResults();
    });
    $('#measurement-system').addEventListener('change', function (event) {
      state.units = event.target.value === 'imperial' ? 'imperial' : 'metric';
      try { localStorage.setItem(preferenceKey, JSON.stringify({ units: state.units })); }
      catch (error) {
        console.error('Unable to save SteelFlow preferences:', error);
        showToast(t('saveError'));
      }
      if (state.selected) renderCalculator();
      renderResults();
      renderCatalog();
    });
    window.steelflowSetLanguage = setLanguage;
    var supportEmail = window.STEELFLOW_CONFIG && window.STEELFLOW_CONFIG.supportEmail;
    if (supportEmail) {
      $('#support-link').href = 'mailto:' + supportEmail;
      $('#support-link').hidden = false;
    }
    state.favorites = readList(favKey);
    state.recent = readList(recentKey);
    renderCategories();
    renderQuick();
    renderResults();
    setLanguage(state.language);
    registerServiceWorker();
    installApp();
  }

  initialize();
})();

