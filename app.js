(() => {
  "use strict";

  const translations = {
    ar: {
      workspace: "مساحة العمل", localReady: "الوضع المحلي جاهز", privateByDefault: "بياناتك تبقى على هذا الجهاز",
      preparedBy: "إعداد وتصميم", supervisedBy: "إشراف سرابيل النجاة", offlineReady: "جاهز دون اتصال",
      sync: "مزامنة", localVault: "التخزين المحلي المشفر", passphrase: "عبارة مرور الخزنة",
      confirmPassphrase: "تأكيد عبارة المرور", vaultHint: "لا يمكن استعادة عبارة المرور المنسية. احفظها بأمان.",
      vaultCreate: "إنشاء خزنة مشفرة", vaultUnlock: "فتح الخزنة", vaultLock: "قفل الخزنة",
      vaultCreated: "تم إنشاء الخزنة المشفرة. لا تفقد عبارة المرور.", vaultUnlocked: "تم فتح الخزنة المحلية.",
      vaultLocked: "تم قفل الخزنة وإزالة بياناتها من الذاكرة.", vaultWrong: "تعذر فتح الخزنة؛ تحقق من عبارة المرور أو سلامة البيانات.",
      vaultMinLength: "استخدم عبارة مرور من 12 محرفاً على الأقل.", vaultMismatch: "عبارتا المرور غير متطابقتين.",
      vaultRequired: "أنشئ خزنة مشفرة أو افتحها قبل حفظ البيانات المحلية.", syncOnline: "Online · متصل",
      syncOffline: "Offline · غير متصل", syncPending: "مزامنة التغييرات", syncUnavailable: "لا توجد خدمة مزامنة مهيأة؛ بقيت البيانات مشفرة محلياً.",
      syncNeedsOnline: "المزامنة اليدوية تتطلب اتصالاً بالإنترنت.", syncConsent: "سيتم إرسال نسخة مشفرة فقط إلى نقطة المزامنة المهيأة. هل توافق؟",
      syncSuccess: "تم إرسال النسخة المشفرة إلى نقطة المزامنة.", syncFailed: "فشلت المزامنة؛ لم يتم حذف النسخة المحلية.",
      theme: "الوضع الليلي", themeLight: "الوضع النهاري", reportSaved: "تم حفظ نسخة التقرير داخل الخزنة المشفرة.",
      saveReport: "حفظ نسخة تقرير مشفرة", savedReports: "التقارير المحفوظة", noReports: "لا توجد تقارير محفوظة.",
      imageInvalid: "تعذر التحقق من صيغة الصورة. اختر PNG أو JPEG أو WEBP صالحاً.",
      pdfInvalid: "الملف لا يحتوي ترويسة PDF صالحة.", invalidCas: "تحقق من تنسيق رقم CAS (مثال: 64-17-5).",
      install: "تثبيت التطبيق", disclaimer: "أداة دعم فني؛ راجع SDS الخاصة بالمنتج ومختص السلامة.",
      dashboard: "نظرة عامة", analyzer: "تحليل ملصق", pictograms: "مكتبة GHS", chemicals: "سجل المواد",
      compatibility: "التوافق الكيميائي", risk: "تقييم المخاطر", sds: "مكتبة SDS", reports: "التقارير",
      overviewEyebrow: "مركز السلامة الكيميائية", welcome: "السلامة تبدأ بالمعلومة الصحيحة",
      welcomeText: "ابحث في السجل المحلي أو أضف مستنداتك. لا يصدر النظام نتائج تعرّف أو توصيات غير موثقة.",
      chemicalsTotal: "مواد في السجل المحلي", sdsFiles: "ملفات SDS المفهرسة", pendingReview: "تحتاج مراجعة", aiStatus: "خدمة التعرف",
      localDemo: "سجل مرجعي تجريبي", indexedLocal: "ملف محلي", noItems: "لا توجد بيانات", notConnected: "غير متصلة",
      analyzerTitle: "تحليل ملصق أو عبوة", analyzerDesc: "حمّل صورة للمعاينة المحلية أو أدخل بيانات المنتج المعروفة.",
      notConfigured: "تكامل AI غير مهيأ", chooseImage: "اسحب صورة الملصق هنا أو اختر ملفاً",
      supportedImage: "PNG أو JPG أو WEBP · لا تُرسل الصورة إلى خادم", browse: "اختيار صورة",
      takePhoto: "التقاط صورة", chooseSds: "اختيار ملف SDS", chemicalName: "اسم المادة (اختياري)",
      casNumber: "رقم CAS (اختياري)", analyze: "بدء التحليل", clear: "مسح", imagePreview: "معاينة محلية",
      requiredNotice: "لن نستنتج هوية المادة من لون السائل أو شكل العبوة. خدمة OCR / Vision غير موصّلة؛ لا توجد نتيجة تحليل بعد.",
      recentActivity: "الوصول السريع", quickGhs: "استعراض رموز GHS", quickGhsDesc: "دليل تعريفي؛ تحقق من SDS المنتج",
      quickChem: "البحث في سجل المواد", quickChemDesc: "مراجع وروابط مصادر خارجية",
      quickRisk: "تقييم مخاطر أولي", quickRiskDesc: "احتمالية × شدة وفق مدخلاتك",
      ghsTitle: "مكتبة رموز GHS", ghsDesc: "فهرس تعريفي للرموز التسعة. التصنيف الفعلي يتبع SDS الخاصة بالمنتج والتركيز.",
      officialArtNotice: "هذه واجهة فهرسة وليست صوراً رسمية للرموز. اعتمد على الرمز المطبوع في ملصق المنتج أو SDS؛ لا تستخدم هذا الفهرس كبديل للملصق.",
      details: "معلومات السلامة", pictogram: "رمز", official: "غير مرفق", typicalHazards: "أنواع الأخطار المحتملة",
      verifySource: "تحقق من فئات الخطر وعبارات H وP في SDS المورد.", precautions: "إجراءات الوقاية",
      precautionText: "اتبع احتياطات SDS الخاصة بالمنتج. استخدم ضوابط المنشأة المعتمدة ولا تعتمد على هذا الفهرس لاتخاذ قرار تشغيلي.",
      chemicalsTitle: "سجل المواد الكيميائية", chemicalsDesc: "فهرس مبدئي للتجربة. تفاصيل الخطر غير مدخلة؛ راجع SDS المطابقة للمورّد والتركيز.",
      search: "ابحث بالاسم أو CAS", demoLabel: "بيانات تعريفية تجريبية · لا تمثل تصنيفاً للمخاطر",
      source: "مرجع تعريفي", cas: "رقم CAS", checkSds: "تحقق من SDS", added: "محلي",
      compatibilityTitle: "فحص توافق التخزين", compatibilityDesc: "لا يمكن تقرير التوافق دون بيانات SDS موثقة لكل مادة.",
      materialOne: "المادة الأولى", materialTwo: "المادة الثانية", selectMaterial: "اختر مادة",
      checkCompatibility: "فحص البيانات", compatibilityWarning: "النتيجة غير متاحة: سجل المواد الحالي لا يحتوي بيانات توافق أو SDS مرفقة. لا تخزن المواد معاً بناءً على هذه الأداة؛ ارجع إلى القسم 7 و10 من SDS وراجع مختصاً.",
      riskTitle: "تقييم مخاطر أولي", riskDesc: "مصفوفة 5×5 تستخدم قيم الاحتمالية والشدة التي تدخلها؛ لا تمثل تقييماً معتمداً للمادة.",
      task: "المهمة", location: "موقع العمل", likelihood: "الاحتمالية (1–5)", severity: "الشدة (1–5)",
      exposure: "مسار التعرض", existingControls: "الضوابط الحالية", calculate: "حساب المؤشر", riskScore: "مؤشر أولي",
      hierarchy: "تسلسل السيطرة على المخاطر", hierarchyNote: "راجع الخيارات مع مسؤول السلامة؛ لا توجد توصية خاصة بمادة لغياب SDS.",
      elimination: "الإزالة", substitution: "الاستبدال", engineering: "ضوابط هندسية", administrative: "ضوابط إدارية", ppe: "معدات الوقاية",
      actionOwner: "المسؤول", dueDate: "الموعد النهائي", saveAction: "حفظ إجراء محلي", actions: "إجراءات محفوظة",
      sdsTitle: "مكتبة أوراق بيانات السلامة", sdsDesc: "أضف ملف PDF إلى فهرس محلي. تحليل الأقسام غير متاح حتى ربط قارئ PDF واستخراج معتمد.",
      addSds: "إضافة SDS", pdfOnly: "ملف PDF فقط", noSds: "لم تتم إضافة ملفات SDS بعد.",
      sdsNotice: "لا تحفظ المنصة محتوى الملف على خادم. الإصدار الحالي يفهرس اسم الملف وحجمه محلياً فقط ولا يقرأ الأقسام الستة عشر.",
      reportsTitle: "التقارير", reportsDesc: "أنشئ نسخة قابلة للطباعة من البيانات الموجودة محلياً، أو صدّر فهرس المواد بصيغة CSV.",
      printReport: "طباعة / حفظ PDF", exportCsv: "تصدير سجل المواد CSV", reportNote: "التقارير لا تتضمن تصنيف خطر مستنتج. تحقق من المصادر قبل استخدامها رسمياً.",
      emptySearch: "لا توجد نتائج مطابقة.", cancel: "إلغاء", close: "إغلاق", save: "حفظ", itemSaved: "تم الحفظ على هذا الجهاز.",
      unknown: "غير محدد", sourcePubChem: "PubChem · مرجع الاسم والمعرّف", sourceUser: "مدخل محلي من المستخدم",
      fileTooLarge: "حجم الملف يتجاوز الحد المسموح (15 MB).", pdfTypeError: "اختر ملف PDF صالحاً.",
      imageTypeError: "اختر ملف صورة صالحاً.", offlineAi: "التحليل السحابي غير متاح دون اتصال.",
      riskLow: "منخفض (مؤشر أولي)", riskModerate: "متوسط (مؤشر أولي)", riskHigh: "مرتفع (مؤشر أولي)", riskVeryHigh: "مرتفع جداً (مؤشر أولي)",
      noActions: "لا توجد إجراءات محفوظة.", noChemicalData: "أضف مادة محلية أو استخدم مرجعاً تجريبياً.",
      confirmDelete: "إزالة هذا السجل المحلي؟", localOnly: "محفوظ محلياً على هذا الجهاز فقط.",
      uploadForPreview: "يُعاين الملف في المتصفح فقط. لم يتم إرسال أي بيانات.", invalidValues: "أدخل قيماً من 1 إلى 5.",
      fileAdded: "تمت إضافة اسم الملف إلى الفهرس المحلي؛ لم يتم تحليل محتواه.",
      libraryDisclaimer: "هذه القائمة محدودة للتجربة، وليست قاعدة بيانات كيميائية مكتملة.",
      languageAr: "العربية", languageEn: "English", firstAidWarning: "في حالات التعرض، اتبع قسم الإسعافات الأولية في SDS واتصل بالطوارئ المحلية. لا تستخدم تعليمات علاج غير موثقة.",
      addChemical: "إضافة مادة محلية", nameAr: "الاسم", chemicalId: "CAS / معرّف", noHazardClaims: "المدخل من المستخدم؛ لم يتم التحقق من الهوية أو تصنيف الأخطار.",
      savedRecords: "سجلات محلية", reportDate: "تاريخ الإنشاء", sourceNote: "المصدر: مدخلات المستخدم / الروابط المرجعية المبينة لكل سجل."
    },
    en: {
      workspace: "Workspace", localReady: "Local mode ready", privateByDefault: "Your data stays on this device",
      preparedBy: "Prepared by", supervisedBy: "Supervised by Sarabeel Al-Najaat", offlineReady: "Ready offline",
      sync: "Sync", localVault: "Encrypted local storage", passphrase: "Vault passphrase",
      confirmPassphrase: "Confirm passphrase", vaultHint: "Forgotten passphrases cannot be recovered. Store yours safely.",
      vaultCreate: "Create encrypted vault", vaultUnlock: "Unlock vault", vaultLock: "Lock vault",
      vaultCreated: "Encrypted vault created. Keep your passphrase safe.", vaultUnlocked: "Local vault unlocked.",
      vaultLocked: "Vault locked and its data cleared from memory.", vaultWrong: "Could not unlock vault; check the passphrase or data integrity.",
      vaultMinLength: "Use a passphrase of at least 12 characters.", vaultMismatch: "The passphrases do not match.",
      vaultRequired: "Create or unlock the encrypted vault before saving local data.", syncOnline: "Online · Connected",
      syncOffline: "Offline · Disconnected", syncPending: "Sync changes", syncUnavailable: "No sync service configured; data remains encrypted locally.",
      syncNeedsOnline: "Manual sync requires an internet connection.", syncConsent: "Only an encrypted copy will be sent to the configured sync endpoint. Continue?",
      syncSuccess: "Encrypted copy sent to the configured sync endpoint.", syncFailed: "Sync failed; the local copy was not deleted.",
      theme: "Dark mode", themeLight: "Light mode", reportSaved: "Report snapshot saved in the encrypted vault.",
      saveReport: "Save encrypted report snapshot", savedReports: "Saved reports", noReports: "No saved reports.",
      imageInvalid: "Could not verify image format. Choose a valid PNG, JPEG or WEBP.",
      pdfInvalid: "The file does not contain a valid PDF signature.", invalidCas: "Check CAS number format (example: 64-17-5).",
      install: "Install app", disclaimer: "Decision-support tool; consult the product SDS and a safety professional.",
      dashboard: "Overview", analyzer: "Label analysis", pictograms: "GHS library", chemicals: "Chemical register",
      compatibility: "Compatibility", risk: "Risk assessment", sds: "SDS library", reports: "Reports",
      overviewEyebrow: "CHEMICAL SAFETY CENTER", welcome: "Safety starts with reliable information",
      welcomeText: "Search the local register or add your documents. No unverified identification or recommendations are generated.",
      chemicalsTotal: "Local register entries", sdsFiles: "Indexed SDS files", pendingReview: "Needs review", aiStatus: "Recognition service",
      localDemo: "Reference demo", indexedLocal: "Local file", noItems: "No data", notConnected: "Not connected",
      analyzerTitle: "Label & container analysis", analyzerDesc: "Preview an image locally or enter known product details.",
      notConfigured: "AI integration not configured", chooseImage: "Drop a label image or choose a file",
      supportedImage: "PNG, JPG or WEBP · image is not uploaded", browse: "Choose image",
      takePhoto: "Take photo", chooseSds: "Choose SDS file", chemicalName: "Chemical name (optional)",
      casNumber: "CAS number (optional)", analyze: "Start analysis", clear: "Clear", imagePreview: "Local preview",
      requiredNotice: "Chemical identity is never inferred from liquid color or container appearance. OCR / Vision is not connected; no analysis result is available.",
      recentActivity: "Quick access", quickGhs: "Browse GHS pictograms", quickGhsDesc: "Reference index; verify the product SDS",
      quickChem: "Search chemical register", quickChemDesc: "Identifiers and external source links",
      quickRisk: "Initial risk assessment", quickRiskDesc: "Likelihood × severity from your inputs",
      ghsTitle: "GHS pictogram library", ghsDesc: "Reference index for nine pictograms. Product classification depends on its SDS and concentration.",
      officialArtNotice: "This is an index, not official pictogram artwork. Use the symbol on the product label or SDS; never use this index as a substitute.",
      details: "Safety details", pictogram: "Pictogram", official: "Not embedded", typicalHazards: "Potential hazard types",
      verifySource: "Verify hazard classes and H / P statements in the supplier SDS.", precautions: "Precautions",
      precautionText: "Follow the product SDS. Use approved site controls; do not make operational decisions from this index.",
      chemicalsTitle: "Chemical register", chemicalsDesc: "Starter index for demonstration. Hazard details are not populated; consult the matching supplier SDS and concentration.",
      search: "Search name or CAS", demoLabel: "Demonstration identifiers · no hazard classification provided",
      source: "Identity reference", cas: "CAS number", checkSds: "Verify SDS", added: "Local",
      compatibilityTitle: "Storage compatibility check", compatibilityDesc: "Compatibility cannot be determined without verified SDS data for every substance.",
      materialOne: "First material", materialTwo: "Second material", selectMaterial: "Select a material",
      checkCompatibility: "Check data", compatibilityWarning: "Result unavailable: the current register contains no compatibility data or attached SDS. Do not co-store based on this tool; review SDS sections 7 and 10 and consult a qualified professional.",
      riskTitle: "Initial risk assessment", riskDesc: "The 5×5 matrix uses the likelihood and severity values you enter; it is not an approved chemical assessment.",
      task: "Task", location: "Work location", likelihood: "Likelihood (1–5)", severity: "Severity (1–5)",
      exposure: "Exposure route", existingControls: "Existing controls", calculate: "Calculate indicator", riskScore: "Initial indicator",
      hierarchy: "Hierarchy of controls", hierarchyNote: "Review options with your safety lead; no substance-specific recommendation is possible without an SDS.",
      elimination: "Elimination", substitution: "Substitution", engineering: "Engineering controls", administrative: "Administrative controls", ppe: "PPE",
      actionOwner: "Owner", dueDate: "Due date", saveAction: "Save local action", actions: "Saved actions",
      sdsTitle: "Safety Data Sheet library", sdsDesc: "Add a PDF to the local index. Section extraction requires a connected PDF parser and verified extraction workflow.",
      addSds: "Add SDS", pdfOnly: "PDF files only", noSds: "No SDS files have been added.",
      sdsNotice: "File content is not sent to a server. This version indexes only the local filename and size; it does not read the 16 sections.",
      reportsTitle: "Reports", reportsDesc: "Print available local data or export the chemical index as CSV.",
      printReport: "Print / Save PDF", exportCsv: "Export chemical register CSV", reportNote: "Reports contain no inferred hazard classifications. Verify sources before formal use.",
      emptySearch: "No matching results.", cancel: "Cancel", close: "Close", save: "Save", itemSaved: "Saved on this device.",
      unknown: "Not specified", sourcePubChem: "PubChem · name and identifier reference", sourceUser: "User-entered local record",
      fileTooLarge: "File exceeds the 15 MB limit.", pdfTypeError: "Choose a valid PDF file.",
      imageTypeError: "Choose a valid image file.", offlineAi: "Cloud analysis is unavailable offline.",
      riskLow: "Low (initial indicator)", riskModerate: "Moderate (initial indicator)", riskHigh: "High (initial indicator)", riskVeryHigh: "Very high (initial indicator)",
      noActions: "No actions saved.", noChemicalData: "Add a local chemical or use a demo reference.",
      confirmDelete: "Remove this local entry?", localOnly: "Saved only on this device.",
      uploadForPreview: "Previewed in your browser only. No data has been sent.", invalidValues: "Enter values from 1 to 5.",
      fileAdded: "Filename added to the local index; file content was not analyzed.",
      libraryDisclaimer: "This is a limited demonstration index, not a complete chemical database.",
      languageAr: "العربية", languageEn: "English", firstAidWarning: "For exposure, follow the SDS first-aid section and contact local emergency services. Do not use unverified treatment instructions.",
      addChemical: "Add local chemical", nameAr: "Name", chemicalId: "CAS / identifier", noHazardClaims: "User-entered record; identity and hazard classification are not verified.",
      savedRecords: "Local records", reportDate: "Generated", sourceNote: "Source: user entries / reference links listed for each record."
    }
  };

  const pictograms = [
    { id: "GHS01", en: "Exploding bomb", ar: "قنبلة متفجرة", meaningEn: "Explosives; some self-reactive substances and organic peroxides.", meaningAr: "المتفجرات وبعض المواد المتفاعلة ذاتياً والبيروكسيدات العضوية." },
    { id: "GHS02", en: "Flame", ar: "لهب", meaningEn: "Flammable gases, liquids or solids; other fire hazards.", meaningAr: "الغازات أو السوائل أو المواد الصلبة القابلة للاشتعال وأخطار حريق أخرى." },
    { id: "GHS03", en: "Flame over circle", ar: "لهب فوق دائرة", meaningEn: "Oxidizing gases, liquids and solids.", meaningAr: "الغازات والسوائل والمواد الصلبة المؤكسدة." },
    { id: "GHS04", en: "Gas cylinder", ar: "أسطوانة غاز", meaningEn: "Gases under pressure, including refrigerated liquefied gases.", meaningAr: "الغازات تحت الضغط، بما فيها الغازات المسالة المبردة." },
    { id: "GHS05", en: "Corrosion", ar: "التآكل", meaningEn: "Corrosive effects on metals, skin or eyes, according to classification.", meaningAr: "تأثيرات أكّالة على المعادن أو الجلد أو العين وفق التصنيف." },
    { id: "GHS06", en: "Skull and crossbones", ar: "جمجمة وعظمتان متقاطعتان", meaningEn: "Acute toxicity categories assigned to this pictogram.", meaningAr: "فئات السمية الحادة التي يحدد لها هذا الرمز." },
    { id: "GHS07", en: "Exclamation mark", ar: "علامة تعجب", meaningEn: "Some irritant, harmful or sensitizing effects.", meaningAr: "بعض التأثيرات المهيجة أو الضارة أو المحسسة." },
    { id: "GHS08", en: "Health hazard", ar: "خطر صحي جسيم", meaningEn: "Certain serious chronic health hazards as classified.", meaningAr: "بعض الأخطار الصحية المزمنة الجسيمة حسب التصنيف." },
    { id: "GHS09", en: "Environment", ar: "البيئة", meaningEn: "Hazards to the aquatic environment where classified.", meaningAr: "أخطار على البيئة المائية حيثما ينطبق التصنيف." }
  ];

  const demoChemicals = [
    { id: "demo-acetone", name: "Acetone", localName: "الأسيتون", cas: "67-64-1", formula: "C₃H₆O", sourceUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/180", source: "pubchem", sources: ["PubChem", "Supplier SDS", "OSHA HCS"] },
    { id: "demo-ethanol", name: "Ethanol", localName: "الإيثانول", cas: "64-17-5", formula: "C₂H₆O", sourceUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/702", source: "pubchem", sources: ["PubChem", "Supplier SDS", "OSHA HCS"] },
    { id: "demo-sulfuric", name: "Sulfuric acid", localName: "حمض الكبريتيك", cas: "7664-93-9", formula: "H₂SO₄", sourceUrl: "https://pubchem.ncbi.nlm.nih.gov/compound/1118", source: "pubchem", sources: ["PubChem", "ECHA", "Supplier SDS"] }
  ];

  const navItems = [
    ["dashboard", "⌂"], ["analyzer", "⌕"], ["pictograms", "◇"], ["chemicals", "▤"],
    ["compatibility", "⇄"], ["risk", "▦"], ["sds", "▧"], ["reports", "▤"]
  ];
  const state = {
    lang: readStore("ghs-lang", "ar"),
    view: "dashboard",
    imageUrl: null,
    imageName: "",
    sds: [],
    localChemicals: [],
    actions: [],
    reports: [],
    riskScore: null,
    vaultKey: null,
    vaultExists: Boolean(localStorage.getItem("ghs-encrypted-vault")),
    dirty: readStore("ghs-sync-dirty", false),
    theme: readStore("ghs-theme", "light")
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = $("#view-root");

  function readStore(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch {
      return fallback;
    }
  }
  function writeStore(key, value) {
    if (key === "ghs-chemicals" || key === "ghs-sds" || key === "ghs-actions" || key === "ghs-reports") {
      if (!state.vaultKey) {
        openVaultDialog();
        return false;
      }
      state.dirty = true;
      try {
        localStorage.setItem("ghs-sync-dirty", JSON.stringify(true));
      } catch {
        toast(state.lang === "ar" ? "تعذر تسجيل حالة المزامنة." : "Could not update sync status.");
      }
      updateConnectionStatus();
      persistVault().catch(() => toast(state.lang === "ar" ? "تعذر تشفير البيانات وحفظها محلياً." : "Could not encrypt and save local data."));
      return true;
    }
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      toast(state.lang === "ar" ? "تعذر الحفظ محلياً؛ تحقق من مساحة التخزين." : "Local save failed; check available storage.");
      return false;
    }
  }
  const vaultStorageKey = "ghs-encrypted-vault";
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  function toBase64(bytes) {
    let binary = "";
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary);
  }
  function fromBase64(value) {
    return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
  }
  async function deriveVaultKey(passphrase, salt) {
    const material = await crypto.subtle.importKey("raw", encoder.encode(passphrase), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" },
      material,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  }
  function vaultData() {
    return { sds: state.sds, localChemicals: state.localChemicals, actions: state.actions, reports: state.reports };
  }
  async function encryptVault(key = state.vaultKey, data = vaultData(), saltValue) {
    const current = JSON.parse(localStorage.getItem(vaultStorageKey) || "null");
    const salt = saltValue || (current ? fromBase64(current.salt) : crypto.getRandomValues(new Uint8Array(16)));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoder.encode(JSON.stringify(data)));
    return { version: 1, kdf: "PBKDF2-SHA-256", iterations: 310000, salt: toBase64(salt), iv: toBase64(iv), ciphertext: toBase64(new Uint8Array(ciphertext)), updatedAt: new Date().toISOString() };
  }
  async function persistVault() {
    if (!state.vaultKey) throw new Error("Vault is locked");
    const encrypted = await encryptVault();
    localStorage.setItem(vaultStorageKey, JSON.stringify(encrypted));
    return encrypted;
  }
  async function unlockVault(passphrase) {
    const encrypted = JSON.parse(localStorage.getItem(vaultStorageKey));
    if (!encrypted || encrypted.version !== 1 || encrypted.kdf !== "PBKDF2-SHA-256") throw new Error("Unsupported or missing vault");
    const salt = fromBase64(encrypted.salt);
    const key = await deriveVaultKey(passphrase, salt);
    const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromBase64(encrypted.iv) }, key, fromBase64(encrypted.ciphertext));
    const data = JSON.parse(decoder.decode(plaintext));
    state.vaultKey = key;
    state.sds = Array.isArray(data.sds) ? data.sds : [];
    state.localChemicals = Array.isArray(data.localChemicals) ? data.localChemicals : [];
    state.actions = Array.isArray(data.actions) ? data.actions : [];
    state.reports = Array.isArray(data.reports) ? data.reports : [];
  }
  function openVaultDialog() {
    const dialog = $("#vault-dialog");
    const creating = !state.vaultExists;
    $("#vault-title").textContent = t(creating ? "vaultCreate" : "vaultUnlock");
    $("#vault-description").textContent = creating ? t("vaultHint") : t("localOnly");
    $("#vault-confirm-field").classList.toggle("hidden", !creating);
    $("#vault-confirm").required = creating;
    $("#vault-passphrase").value = "";
    $("#vault-confirm").value = "";
    $("#vault-passphrase").autocomplete = creating ? "new-password" : "current-password";
    $("#vault-submit").textContent = t(creating ? "vaultCreate" : "vaultUnlock");
    if (!dialog.open) dialog.showModal();
  }
  function requireVault() {
    if (state.vaultKey) return true;
    toast(t("vaultRequired"));
    openVaultDialog();
    return false;
  }
  async function handleVaultSubmit(event) {
    event.preventDefault();
    const passphrase = $("#vault-passphrase").value;
    if (passphrase.length < 12) return toast(t("vaultMinLength"));
    const creating = !state.vaultExists;
    if (creating && passphrase !== $("#vault-confirm").value) return toast(t("vaultMismatch"));
    const submit = $("#vault-submit");
    submit.disabled = true;
    try {
      if (creating) {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        state.vaultKey = await deriveVaultKey(passphrase, salt);
        state.sds = [];
        state.localChemicals = [];
        state.actions = [];
        state.reports = [];
        const encrypted = await encryptVault(state.vaultKey, vaultData(), salt);
        localStorage.setItem(vaultStorageKey, JSON.stringify(encrypted));
        state.vaultExists = true;
        toast(t("vaultCreated"));
      } else {
        await unlockVault(passphrase);
        toast(t("vaultUnlocked"));
      }
      $("#vault-dialog").close();
      updateVaultButton();
      updateConnectionStatus();
      render();
    } catch (error) {
      console.error("Local vault operation failed", error);
      toast(creating
        ? (state.lang === "ar" ? "تعذر إنشاء الخزنة المشفرة. تحقق من دعم المتصفح للتشفير والمساحة." : "Could not create encrypted vault. Check browser crypto support and storage.")
        : t("vaultWrong"));
      state.vaultKey = null;
    } finally {
      submit.disabled = false;
    }
  }
  function lockVault() {
    state.vaultKey = null;
    state.sds = [];
    state.localChemicals = [];
    state.actions = [];
    state.reports = [];
    state.view = "dashboard";
    updateVaultButton();
    nav();
    render();
    toast(t("vaultLocked"));
  }
  function updateVaultButton() {
    const label = $("#vault-label");
    if (!label) return;
    label.textContent = t(state.vaultKey ? "vaultLock" : state.vaultExists ? "vaultUnlock" : "localVault");
    $("#vault-button").title = label.textContent;
  }
  function updateConnectionStatus() {
    const status = $("#connection-status");
    const label = $("#connection-label");
    if (!status || !label) return;
    const online = navigator.onLine;
    status.classList.toggle("online", online);
    status.classList.toggle("offline", !online);
    label.textContent = t(online ? "syncOnline" : "syncOffline");
    $("#sync-button").title = t(state.dirty ? "syncPending" : "sync");
    $("#sync-button").classList.toggle("sync-pending", state.dirty);
  }
  async function syncEncryptedVault() {
    if (!navigator.onLine) return toast(t("syncNeedsOnline"));
    const endpoint = window.GHS_CONFIG?.syncEndpoint;
    if (!endpoint) return toast(t("syncUnavailable"));
    let url;
    try {
      url = new URL(endpoint, location.href);
    } catch {
      return toast(t("syncUnavailable"));
    }
    if (url.origin !== location.origin || url.protocol !== "https:" && location.hostname !== "localhost") {
      return toast(t("syncUnavailable"));
    }
    if (!state.vaultExists) return toast(t("vaultRequired"));
    if (!window.confirm(t("syncConsent"))) return;
    try {
      const envelope = JSON.parse(localStorage.getItem(vaultStorageKey));
      const response = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({ format: "ghs-vault-v1", envelope })
      });
      if (!response.ok) throw new Error(`Sync endpoint returned ${response.status}`);
      state.dirty = false;
      writeStore("ghs-sync-dirty", false);
      updateConnectionStatus();
      toast(t("syncSuccess"));
    } catch (error) {
      console.error("Encrypted vault sync failed", error);
      toast(t("syncFailed"));
    }
  }
  function t(key) { return translations[state.lang][key] || key; }
  function label(item) { return state.lang === "ar" ? item.ar : item.en; }
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function toast(message) {
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    $("#toast-region").append(node);
    window.setTimeout(() => node.remove(), 3600);
  }
  function pageHeading(eyebrow, title, description, actions = "") {
    return `<div class="page-heading"><div><div class="eyebrow">${escapeHtml(eyebrow)}</div><h1>${escapeHtml(title)}</h1><p class="subheading">${escapeHtml(description)}</p></div>${actions}</div>`;
  }
  function nav() {
    $("#main-nav").innerHTML = navItems.map(([key, icon]) =>
      `<button class="nav-link ${state.view === key ? "active" : ""}" data-view="${key}" aria-current="${state.view === key ? "page" : "false"}"><span class="nav-icon" aria-hidden="true">${icon}</span><span>${t(key)}</span></button>`
    ).join("");
    $$("#main-nav [data-view]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));
    $("#current-page").textContent = t(state.view);
  }
  function setView(view) {
    state.view = view;
    closeSidebar();
    nav();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function closeSidebar() {
    $("#sidebar").classList.remove("open");
    $("#sidebar-backdrop").classList.remove("visible");
    $("#menu-toggle").setAttribute("aria-expanded", "false");
  }
  function toggleSidebar() {
    const open = !$("#sidebar").classList.contains("open");
    $("#sidebar").classList.toggle("open", open);
    $("#sidebar-backdrop").classList.toggle("visible", open);
    $("#menu-toggle").setAttribute("aria-expanded", String(open));
  }
  function statsCard(icon, value, title, color = "") {
    return `<article class="stat-card"><div class="stat-info"><span class="stat-label">${title}</span><strong class="stat-value">${value}</strong></div><span class="stat-icon ${color}" aria-hidden="true">${icon}</span></article>`;
  }
  function dashboard() {
    return `${pageHeading(t("overviewEyebrow"), t("welcome"), t("welcomeText"))}
      <div class="grid stats-grid">
        ${statsCard("▤", demoChemicals.length + state.localChemicals.length, t("chemicalsTotal"))}
        ${statsCard("▧", state.sds.length, t("sdsFiles"), "green")}
        ${statsCard("◷", state.sds.length, t("pendingReview"), "orange")}
        ${statsCard("⌕", "—", t("aiStatus"), "red")}
      </div>
      <div class="grid dashboard-grid">
        <section class="panel analyzer-panel"><div class="panel-content">
          ${analyzerForm(true)}
        </div></section>
        <section class="panel">
          <div class="panel-head"><div><h2>${t("recentActivity")}</h2><p>${t("welcomeText")}</p></div></div>
          <div class="quick-list">
            ${quick("◇", "pictograms", "quickGhs", "quickGhsDesc")}
            ${quick("▤", "chemicals", "quickChem", "quickChemDesc")}
            ${quick("▦", "risk", "quickRisk", "quickRiskDesc")}
          </div>
          <div class="notice info" style="margin-top:13px"><strong>${t("notConfigured")}</strong>${t("requiredNotice")}</div>
        </section>
      </div>
      <div class="notice" style="margin-top:16px"><strong>${t("libraryDisclaimer")}</strong>${t("firstAidWarning")}</div>`;
  }
  function quick(icon, view, title, desc) {
    return `<button class="quick-item" data-view="${view}"><span class="quick-icon">${icon}</span><span><strong>${t(title)}</strong><small>${t(desc)}</small></span><span aria-hidden="true">‹</span></button>`;
  }
  function analyzerForm(compact = false) {
    return `<div class="panel-head"><div><h2>${t("analyzerTitle")}</h2><p>${t("analyzerDesc")}</p></div><span class="beta-badge">${t("notConfigured")}</span></div>
      <div class="drop-zone" id="drop-zone" role="button" tabindex="0" aria-label="${t("chooseImage")}">
        <span class="drop-icon" aria-hidden="true">⇧</span><strong>${t("chooseImage")}</strong><small>${t("supportedImage")}</small>
        <div class="file-actions">
          <button type="button" class="button" id="browse-image">${t("browse")}</button>
          <button type="button" class="button" id="capture-image">${t("takePhoto")}</button>
          <button type="button" class="button" id="browse-sds">${t("chooseSds")}</button>
        </div>
      </div>
      <input class="hidden" type="file" id="image-file" accept="image/png,image/jpeg,image/webp" />
      <input class="hidden" type="file" id="camera-file" accept="image/*" capture="environment" />
      <input class="hidden" type="file" id="analyzer-sds" accept="application/pdf,.pdf" />
      <div class="preview-wrap ${state.imageUrl ? "visible" : ""}" id="image-preview-wrap">
        <img class="preview-image" id="image-preview" src="${state.imageUrl || ""}" alt="${t("imagePreview")}" />
        <div class="file-meta" id="image-meta">${escapeHtml(state.imageName)}</div>
      </div>
      <form id="analyzer-form">
        <div class="form-grid">
          <div class="field"><label for="analyzer-name">${t("chemicalName")}</label><input id="analyzer-name" name="name" autocomplete="off" /></div>
          <div class="field"><label for="analyzer-cas">${t("casNumber")}</label><input id="analyzer-cas" name="cas" autocomplete="off" /></div>
        </div>
        <div class="form-actions"><button class="button button-primary" type="submit">${t("analyze")}</button><button class="button button-danger" type="button" id="clear-analysis">${t("clear")}</button></div>
      </form>
      <div class="notice info" style="margin-top:14px"><strong>${t("notConfigured")}</strong>${t("requiredNotice")}</div>`;
  }
  function renderAnalyzer() {
    return `${pageHeading("AI ANALYZE", t("analyzerTitle"), t("analyzerDesc"))}
      <section class="panel">${analyzerForm()}</section>
      <div class="notice" style="margin-top:16px"><strong>${t("firstAidWarning")}</strong>${t("disclaimer")}</div>`;
  }
  function renderGhs() {
    return `${pageHeading("GHS · 01—09", t("ghsTitle"), t("ghsDesc"))}
      <div class="notice danger"><strong>${t("officialArtNotice")}</strong>${t("verifySource")}</div>
      <div class="grid ghs-grid" style="margin-top:16px">${pictograms.map((item) =>
        `<article class="ghs-card"><div class="ghs-diamond" aria-label="${item.id}"><span>${item.id.slice(3)}</span></div><h3>${item.id} · ${label(item)}</h3><p>${state.lang === "ar" ? item.meaningAr : item.meaningEn}</p>
        <span class="tag">${t("official")}</span><button class="button" data-ghs="${item.id}">${t("details")}</button></article>`
      ).join("")}</div>`;
  }
  function renderGhsDetail(id) {
    const item = pictograms.find((p) => p.id === id);
    if (!item) return;
    const title = `${item.id} · ${label(item)}`;
    root.innerHTML = `${pageHeading(t("ghsTitle"), title, state.lang === "ar" ? item.meaningAr : item.meaningEn, `<button class="button" data-view="pictograms">← ${t("close")}</button>`)}
      <section class="panel"><div class="report-brand"><div class="ghs-diamond"><span>${item.id.slice(3)}</span></div><div><strong>${t("pictogram")} ${item.id}</strong><small>${t("official")}</small></div></div>
        <div class="notice danger"><strong>${t("officialArtNotice")}</strong>${t("verifySource")}</div>
        <div class="section-title"><h2>${t("typicalHazards")}</h2></div><p>${state.lang === "ar" ? item.meaningAr : item.meaningEn}</p>
        <div class="section-title"><h2>${t("precautions")}</h2></div><p>${t("precautionText")}</p>
        <div class="notice info">${t("firstAidWarning")}</div>
      </section>`;
    bindViewButtons();
  }
  function chemicalRecords() { return [...demoChemicals, ...state.localChemicals]; }
  function chemicalCard(item) {
    const local = item.source === "user";
    const name = state.lang === "ar" ? (item.localName || item.name) : item.name;
    const sources = local ? [state.lang === "ar" ? "مدخل محلي غير متحقق" : "User entry / unverified"] : (item.sources || ["PubChem", "Supplier SDS"]);
    return `<article class="chemical-card" data-chemical-card data-search="${escapeHtml(`${item.name} ${item.localName || ""} ${item.cas}`.toLowerCase())}">
      <div class="chemical-id">${escapeHtml(item.cas ? `CAS ${item.cas}` : t("unknown"))}</div><h3>${escapeHtml(name)}</h3>
      <p>${escapeHtml(item.formula || t("noHazardClaims"))}</p>
      <div class="chemical-meta">${sources.map((source) => `<span class="tag">${escapeHtml(source)}</span>`).join("")}</div>
      <div class="chemical-meta"><span class="tag">${local ? t("sourceUser") : t("demoLabel")}</span></div>
      <div class="card-row"><a class="source-link" href="${escapeHtml(item.sourceUrl || "#")}" target="_blank" rel="noopener noreferrer">${local ? t("source") : t("sourcePubChem")} ↗</a>
        <button class="button" data-view="analyzer" data-prefill="${escapeHtml(name)}" data-cas="${escapeHtml(item.cas || "")}">${t("checkSds")}</button></div>
    </article>`;
  }
  function renderChemicals() {
    return `${pageHeading("CHEMICAL REGISTER", t("chemicalsTitle"), t("chemicalsDesc"))}
      <div class="notice">${t("libraryDisclaimer")} ${t("noHazardClaims")}</div>
      <div class="section-title"><div><h2>${t("savedRecords")}</h2><p>${t("demoLabel")}</p></div>
        <button class="button button-primary" id="show-add-chemical">＋ ${t("addChemical")}</button></div>
      <form id="add-chemical-form" class="panel hidden" style="margin-bottom:14px">
        <div class="form-grid"><div class="field"><label for="new-chemical-name">${t("nameAr")}</label><input id="new-chemical-name" required /></div>
        <div class="field"><label for="new-chemical-cas">${t("chemicalId")}</label><input id="new-chemical-cas" /></div></div>
        <div class="form-actions"><button class="button button-primary" type="submit">${t("save")}</button><button class="button" id="cancel-add-chemical" type="button">${t("cancel")}</button></div>
        <p class="subheading" style="margin-top:10px">${t("noHazardClaims")} ${t("localOnly")}</p>
      </form>
      <div class="toolbar" style="margin:15px 0"><div class="search-wrap"><input class="search-input" id="chemical-search" placeholder="${t("search")}" /></div></div>
      <div class="grid chemical-grid" id="chemical-grid">${chemicalRecords().map(chemicalCard).join("")}</div>
      <div class="empty-state hidden" id="chemical-empty">${t("emptySearch")}</div>`;
  }
  function renderCompatibility() {
    const options = chemicalRecords().map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}${c.cas ? ` · ${escapeHtml(c.cas)}` : ""}</option>`).join("");
    return `${pageHeading("CHEMICAL COMPATIBILITY", t("compatibilityTitle"), t("compatibilityDesc"))}
      <section class="panel"><div class="select-row">
        <div class="field"><label for="compat-a">${t("materialOne")}</label><select id="compat-a"><option value="">${t("selectMaterial")}</option>${options}</select></div>
        <div class="field"><label for="compat-b">${t("materialTwo")}</label><select id="compat-b"><option value="">${t("selectMaterial")}</option>${options}</select></div>
      </div><div class="form-actions"><button class="button button-primary" id="compat-check">${t("checkCompatibility")}</button></div>
      <div class="result-box hidden" id="compat-result"><div class="notice danger"><strong>${t("compatibilityTitle")}</strong>${t("compatibilityWarning")}</div></div>
      <div class="section-title"><h2>${t("sourceNote")}</h2></div><p class="subheading">${t("disclaimer")}</p>
      </section>`;
  }
  function renderRisk() {
    return `${pageHeading("RISK ASSESSMENT", t("riskTitle"), t("riskDesc"))}
      <section class="panel"><form id="risk-form">
        <div class="form-grid">
          <div class="field"><label for="risk-task">${t("task")}</label><input id="risk-task" required /></div>
          <div class="field"><label for="risk-location">${t("location")}</label><input id="risk-location" /></div>
          <div class="field"><label for="risk-likelihood">${t("likelihood")}</label><select id="risk-likelihood">${[1,2,3,4,5].map((n) => `<option>${n}</option>`).join("")}</select></div>
          <div class="field"><label for="risk-severity">${t("severity")}</label><select id="risk-severity">${[1,2,3,4,5].map((n) => `<option>${n}</option>`).join("")}</select></div>
          <div class="field"><label for="risk-exposure">${t("exposure")}</label><select id="risk-exposure"><option>${state.lang === "ar" ? "استنشاق" : "Inhalation"}</option><option>${state.lang === "ar" ? "ملامسة الجلد" : "Skin contact"}</option><option>${state.lang === "ar" ? "ملامسة العين" : "Eye contact"}</option><option>${state.lang === "ar" ? "ابتلاع" : "Ingestion"}</option><option>${state.lang === "ar" ? "غير محدد" : "Unspecified"}</option></select></div>
          <div class="field"><label for="risk-controls">${t("existingControls")}</label><input id="risk-controls" /></div>
        </div><div class="form-actions"><button class="button button-primary" type="submit">${t("calculate")}</button></div>
      </form><div id="risk-result" class="hidden"></div>
      <div class="section-title"><div><h2>${t("hierarchy")}</h2><p>${t("hierarchyNote")}</p></div></div>
      <div class="grid stats-grid">${["elimination","substitution","engineering","administrative","ppe"].map((key,i) => `<article class="stat-card"><span class="stat-icon ${i === 4 ? "orange" : ""}">${i+1}</span><span class="stat-label">${t(key)}</span></article>`).join("")}</div>
      <div class="section-title"><div><h2>${t("actions")}</h2><p>${t("localOnly")}</p></div></div>
      <form id="action-form" class="panel"><div class="form-grid">
        <div class="field"><label for="action-text">${t("task")}</label><input id="action-text" required /></div>
        <div class="field"><label for="action-owner">${t("actionOwner")}</label><input id="action-owner" /></div>
        <div class="field"><label for="action-due">${t("dueDate")}</label><input id="action-due" type="date" /></div>
      </div><div class="form-actions"><button class="button" type="submit">${t("saveAction")}</button></div></form>
      <div class="table-wrap" style="margin-top:12px" id="action-list"></div></section>`;
  }
  function renderSds() {
    return `${pageHeading("SAFETY DATA SHEETS", t("sdsTitle"), t("sdsDesc"), `<button class="button button-primary" id="add-sds-button">＋ ${t("addSds")}</button>`)}
      <input class="hidden" id="sds-file" type="file" accept="application/pdf,.pdf" />
      <div class="notice info"><strong>${t("sdsNotice")}</strong>${t("pdfOnly")}</div>
      <div class="section-title"><h2>${t("sdsFiles")}</h2></div>
      <div class="table-wrap">${state.sds.length ? `<table class="data-table"><thead><tr><th>${t("sdsTitle")}</th><th>${t("reportDate")}</th><th>${t("source")}</th></tr></thead><tbody>${state.sds.map((f) => `<tr><td>${escapeHtml(f.name)}</td><td>${escapeHtml(f.addedAt)}</td><td>${escapeHtml(formatBytes(f.size))} · ${t("localOnly")}</td></tr>`).join("")}</tbody></table>` : `<div class="empty-state">${t("noSds")}</div>`}</div>`;
  }
  function renderReports() {
    return `${pageHeading("REPORTS & EXPORTS", t("reportsTitle"), t("reportsDesc"))}
      <div class="grid dashboard-grid">
        <section class="panel"><h2>${t("reportsTitle")}</h2><p class="subheading">${t("reportNote")}</p>
          <div class="form-actions"><button class="button button-primary" id="print-report">▤ ${t("printReport")}</button><button class="button" id="save-report">▣ ${t("saveReport")}</button><button class="button" id="export-chemicals">↓ ${t("exportCsv")}</button></div>
        </section>
        <section class="panel"><div class="report-brand"><img src="./assets/logo.svg" alt="" /><div><strong>GHS SMART SAFETY AI</strong><small>${t("preparedBy")}: د. سالم انويجي · ${t("supervisedBy")}</small></div></div>
          <p class="subheading">${t("sourceNote")}</p><p class="subheading">${t("reportDate")}: ${new Date().toLocaleDateString(state.lang === "ar" ? "ar" : "en")}</p>
          <div class="notice">${t("disclaimer")}</div>
        </section>
      </div>
      <div class="section-title"><h2>${t("savedReports")}</h2></div>
      <div class="table-wrap">${state.reports.length ? `<table class="data-table"><thead><tr><th>${t("reportsTitle")}</th><th>${t("reportDate")}</th><th>${t("chemicalsTotal")}</th><th></th></tr></thead><tbody>${state.reports.map((report, index) => `<tr><td>${escapeHtml(report.title)}</td><td>${escapeHtml(new Date(report.createdAt).toLocaleString(state.lang === "ar" ? "ar" : "en"))}</td><td>${report.chemicalCount}</td><td><button class="button button-danger" data-delete-report="${index}">${t("close")}</button></td></tr>`).join("")}</tbody></table>` : `<div class="empty-state">${t("noReports")}</div>`}</div>`;
  }
  function render() {
    const views = {
      dashboard, analyzer: renderAnalyzer, pictograms: renderGhs, chemicals: renderChemicals,
      compatibility: renderCompatibility, risk: renderRisk, sds: renderSds, reports: renderReports
    };
    root.innerHTML = views[state.view]();
    bindViewButtons();
    bindViewEvents();
  }
  function bindViewButtons() {
    $$("[data-view]", root).forEach((button) => button.addEventListener("click", () => {
      if (button.dataset.prefill) state.prefill = { name: button.dataset.prefill, cas: button.dataset.cas };
      setView(button.dataset.view);
      if (state.prefill) {
        const name = $("#analyzer-name");
        const cas = $("#analyzer-cas");
        if (name) name.value = state.prefill.name;
        if (cas) cas.value = state.prefill.cas;
        state.prefill = null;
      }
    }));
    $$("[data-ghs]", root).forEach((button) => button.addEventListener("click", () => renderGhsDetail(button.dataset.ghs)));
  }
  function bindViewEvents() {
    bindAnalyzer();
    const search = $("#chemical-search");
    if (search) search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      $$("[data-chemical-card]", root).forEach((card) => {
        const show = card.dataset.search.includes(query);
        card.classList.toggle("hidden", !show);
        if (show) visible++;
      });
      $("#chemical-empty").classList.toggle("hidden", visible > 0);
    });
    const addButton = $("#show-add-chemical");
    if (addButton) addButton.addEventListener("click", () => $("#add-chemical-form").classList.remove("hidden"));
    const cancelAdd = $("#cancel-add-chemical");
    if (cancelAdd) cancelAdd.addEventListener("click", () => $("#add-chemical-form").classList.add("hidden"));
    const addForm = $("#add-chemical-form");
    if (addForm) addForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!requireVault()) return;
      const name = $("#new-chemical-name").value.trim();
      const cas = $("#new-chemical-cas").value.trim();
      if (!name) return;
      if (cas && !/^\d{2,7}-\d{2}-\d$/.test(cas)) return toast(t("invalidCas"));
      state.localChemicals.push({ id: `local-${Date.now()}`, name, localName: name, cas, source: "user", sourceUrl: "#" });
      writeStore("ghs-chemicals", state.localChemicals);
      toast(t("itemSaved"));
      render();
    });
    const compat = $("#compat-check");
    if (compat) compat.addEventListener("click", () => $("#compat-result").classList.remove("hidden"));
    const riskForm = $("#risk-form");
    if (riskForm) riskForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const likelihood = Number($("#risk-likelihood").value);
      const severity = Number($("#risk-severity").value);
      if (likelihood < 1 || likelihood > 5 || severity < 1 || severity > 5) return toast(t("invalidValues"));
      const score = likelihood * severity;
      state.riskScore = score;
      const type = score <= 4 ? "risk-low" : score <= 9 ? "risk-medium" : score <= 16 ? "risk-high" : "risk-extreme";
      const labelKey = score <= 4 ? "riskLow" : score <= 9 ? "riskModerate" : score <= 16 ? "riskHigh" : "riskVeryHigh";
      $("#risk-result").classList.remove("hidden");
      $("#risk-result").innerHTML = `<div class="result-box"><span class="eyebrow">${t("riskScore")}</span><div class="result-number">${score} / 25</div><span class="tag ${type}">${t(labelKey)}</span><p class="subheading" style="margin-top:10px">${t("riskDesc")}</p>${riskMatrix(likelihood, severity)}</div>`;
    });
    const actionForm = $("#action-form");
    if (actionForm) actionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!requireVault()) return;
      state.actions.push({ text: $("#action-text").value.trim(), owner: $("#action-owner").value.trim(), due: $("#action-due").value, created: new Date().toISOString() });
      writeStore("ghs-actions", state.actions);
      actionForm.reset();
      toast(t("itemSaved"));
      renderActionList();
    });
    if ($("#action-list")) renderActionList();
    const sdsButton = $("#add-sds-button");
    if (sdsButton) sdsButton.addEventListener("click", () => $("#sds-file").click());
    const sdsInput = $("#sds-file");
    if (sdsInput) sdsInput.addEventListener("change", () => addPdf(sdsInput.files?.[0]));
    const print = $("#print-report");
    if (print) print.addEventListener("click", () => window.print());
    const saveReport = $("#save-report");
    if (saveReport) saveReport.addEventListener("click", async () => {
      if (!requireVault()) return;
      state.reports.unshift({
        id: `report-${Date.now()}`,
        title: t("reportsTitle"),
        createdAt: new Date().toISOString(),
        chemicalCount: chemicalRecords().length,
        sdsCount: state.sds.length,
        actionCount: state.actions.length,
        source: "local-register",
        records: chemicalRecords().map(({ name, cas, formula, source }) => ({ name, cas, formula, source }))
      });
      writeStore("ghs-reports", state.reports);
      toast(t("reportSaved"));
      render();
    });
    $$("[data-delete-report]", root).forEach((button) => button.addEventListener("click", () => {
      if (!requireVault()) return;
      state.reports.splice(Number(button.dataset.deleteReport), 1);
      writeStore("ghs-reports", state.reports);
      render();
    }));
    const exportButton = $("#export-chemicals");
    if (exportButton) exportButton.addEventListener("click", exportCsv);
  }
  function riskMatrix(likelihood, severity) {
    const cell = (x, y) => {
      const score = x * y;
      const cls = score <= 4 ? "risk-low" : score <= 9 ? "risk-medium" : score <= 16 ? "risk-high" : "risk-extreme";
      return `<td class="${cls}" ${x === likelihood && y === severity ? 'aria-label="selected"' : ""}>${score}</td>`;
    };
    const top = [1,2,3,4,5].map((n) => `<th>${n}</th>`).join("");
    const rows = [5,4,3,2,1].map((y) => `<tr><th>${y}</th>${[1,2,3,4,5].map((x) => cell(x,y)).join("")}</tr>`).join("");
    return `<table class="risk-matrix" aria-label="5 by 5 risk matrix"><thead><tr><th></th>${top}</tr></thead><tbody>${rows}</tbody></table>`;
  }
  function renderActionList() {
    const wrap = $("#action-list");
    if (!wrap) return;
    if (!state.actions.length) {
      wrap.innerHTML = `<div class="empty-state">${t("noActions")}</div>`;
      return;
    }
    wrap.innerHTML = `<table class="data-table"><thead><tr><th>${t("task")}</th><th>${t("actionOwner")}</th><th>${t("dueDate")}</th><th></th></tr></thead><tbody>${state.actions.map((action, index) => `<tr><td>${escapeHtml(action.text)}</td><td>${escapeHtml(action.owner || t("unknown"))}</td><td>${escapeHtml(action.due || t("unknown"))}</td><td><button class="button button-danger" data-delete-action="${index}">${t("close")}</button></td></tr>`).join("")}</tbody></table>`;
    $$("[data-delete-action]", wrap).forEach((button) => button.addEventListener("click", () => {
      if (!requireVault()) return;
      state.actions.splice(Number(button.dataset.deleteAction), 1);
      writeStore("ghs-actions", state.actions);
      renderActionList();
    }));
  }
  function bindAnalyzer() {
    const imageInput = $("#image-file");
    const cameraInput = $("#camera-file");
    const sdsInput = $("#analyzer-sds");
    const zone = $("#drop-zone");
    if (!zone) return;
    $("#browse-image").addEventListener("click", () => imageInput.click());
    $("#capture-image").addEventListener("click", () => cameraInput.click());
    $("#browse-sds").addEventListener("click", () => sdsInput.click());
    imageInput.addEventListener("change", () => setImage(imageInput.files?.[0]));
    cameraInput.addEventListener("change", () => setImage(cameraInput.files?.[0]));
    sdsInput.addEventListener("change", () => addPdf(sdsInput.files?.[0]));
    zone.addEventListener("click", (event) => {
      if (!event.target.closest("button")) imageInput.click();
    });
    zone.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); imageInput.click(); }
    });
    ["dragenter", "dragover"].forEach((type) => zone.addEventListener(type, (event) => {
      event.preventDefault();
      zone.classList.add("dragover");
    }));
    ["dragleave", "drop"].forEach((type) => zone.addEventListener(type, (event) => {
      event.preventDefault();
      zone.classList.remove("dragover");
    }));
    zone.addEventListener("drop", (event) => setImage(event.dataTransfer.files?.[0]));
    const form = $("#analyzer-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const hasInput = Boolean($("#analyzer-name").value.trim() || $("#analyzer-cas").value.trim() || state.imageName);
      toast(hasInput ? t("requiredNotice") : t("offlineAi"));
    });
    $("#clear-analysis").addEventListener("click", () => {
      if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
      state.imageUrl = null;
      state.imageName = "";
      state.riskScore = null;
      render();
    });
  }
  async function setImage(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast(t("imageTypeError"));
    if (file.size > 15 * 1024 * 1024) return toast(t("fileTooLarge"));
    const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const png = header.length >= 8 && [137,80,78,71,13,10,26,10].every((value, index) => header[index] === value);
    const jpeg = header.length >= 3 && header[0] === 255 && header[1] === 216 && header[2] === 255;
    const webp = header.length >= 12 && String.fromCharCode(...header.slice(0, 4)) === "RIFF" && String.fromCharCode(...header.slice(8, 12)) === "WEBP";
    if (!png && !jpeg && !webp) return toast(t("imageInvalid"));
    if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
    state.imageUrl = URL.createObjectURL(file);
    state.imageName = file.name;
    render();
    toast(t("uploadForPreview"));
  }
  async function addPdf(file) {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) return toast(t("pdfTypeError"));
    if (file.size > 15 * 1024 * 1024) return toast(t("fileTooLarge"));
    if (!requireVault()) return;
    const header = new Uint8Array(await file.slice(0, 5).arrayBuffer());
    if (String.fromCharCode(...header) !== "%PDF-") return toast(t("pdfInvalid"));
    const entry = { name: file.name, size: file.size, addedAt: new Date().toLocaleDateString(state.lang === "ar" ? "ar" : "en") };
    state.sds.unshift(entry);
    writeStore("ghs-sds", state.sds);
    toast(t("fileAdded"));
    if (state.view === "sds") render();
  }
  function formatBytes(bytes) {
    if (!bytes) return "0 B";
    const units = ["B", "KB", "MB"];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / (1024 ** index)).toFixed(index ? 1 : 0)} ${units[index]}`;
  }
  function exportCsv() {
    const quote = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const rows = [["Name", "CAS", "Formula", "Record type"], ...chemicalRecords().map((c) => [c.name, c.cas, c.formula || "", c.source === "user" ? "User entered; unverified" : "Demo identifier; hazard data not included"])];
    const content = "\ufeff" + rows.map((row) => row.map(quote).join(",")).join("\r\n");
    const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ghs-chemical-register.csv";
    link.click();
    URL.revokeObjectURL(url);
  }
  function bindHeader() {
    $("#language-toggle").addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      writeStore("ghs-lang", state.lang);
      document.documentElement.lang = state.lang;
      document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
      $("#language-toggle").textContent = state.lang === "ar" ? "EN" : "ع";
      document.querySelectorAll("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
      $("#sidebar-close").setAttribute("aria-label", t("close"));
      $("#sidebar-backdrop").setAttribute("aria-label", t("close"));
      nav();
      render();
      updateConnectionStatus();
      updateVaultButton();
    });
    $("#menu-toggle").addEventListener("click", toggleSidebar);
    $("#sidebar-close").addEventListener("click", closeSidebar);
    $("#sidebar-backdrop").addEventListener("click", closeSidebar);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && $("#sidebar").classList.contains("open")) closeSidebar();
    });
    window.addEventListener("orientationchange", closeSidebar);
    $("#vault-button").addEventListener("click", () => {
      if (state.vaultKey) lockVault();
      else openVaultDialog();
    });
    $("#vault-form").addEventListener("submit", handleVaultSubmit);
    $("#sync-button").addEventListener("click", syncEncryptedVault);
    $("#theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.body.dataset.theme = state.theme;
      writeStore("ghs-theme", state.theme);
      updateThemeButton();
    });
    window.addEventListener("online", updateConnectionStatus);
    window.addEventListener("offline", updateConnectionStatus);
    updateConnectionStatus();
    updateVaultButton();
    updateThemeButton();
  }
  function updateThemeButton() {
    const button = $("#theme-toggle");
    if (!button) return;
    const label = t(state.theme === "dark" ? "themeLight" : "theme");
    button.textContent = state.theme === "dark" ? "☀" : "◐";
    button.title = label;
    button.setAttribute("aria-label", label);
  }
  function registerPwa() {
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => toast(state.lang === "ar" ? "تعذر تفعيل وضع Offline." : "Offline support could not be enabled."));
    }
    let installPrompt;
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      installPrompt = event;
      $("#install-button").hidden = false;
    });
    $("#install-button").addEventListener("click", async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      $("#install-button").hidden = true;
    });
  }
  function initialize() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.body.dataset.theme = state.theme;
    $("#language-toggle").textContent = state.lang === "ar" ? "EN" : "ع";
    bindHeader();
    nav();
    render();
    registerPwa();
  }
  initialize();
})();
