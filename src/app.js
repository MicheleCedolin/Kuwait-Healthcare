/* Kuwait Hospital Finder: app code.
   build.js joins this file with src/data.json, src/app.css, src/body.html and d3 into index.html.
   `D` (the data) and `d3` are defined before this file runs. */

/* ---------- Arabic strings (machine-translated; please have a native speaker review) ---------- */
const AR = {
  "Kuwait Hospital Finder": "دليل المستشفيات في الكويت",
  "Emergency": "طوارئ",
  "Find care": "ابحث عن رعاية", "Map": "الخريطة", "Data": "البيانات", "About": "حول",
  "Where are you?": "أين أنت؟", "Use my location": "استخدم موقعي", "Tap on the map": "اختر من الخريطة",
  "or choose your area": "أو اختر منطقتك", "Choose…": "اختر…",
  "What do you need help with?": "بماذا تحتاج المساعدة؟",
  "Public or private?": "حكومي أم خاص؟", "Public": "حكومي", "Private": "خاص", "Either": "كلاهما", "All": "الكل",
  "Public = Ministry of Health hospitals and centres. Private = private hospitals and clinics.": "حكومي = مستشفيات ومراكز وزارة الصحة. خاص = المستشفيات والعيادات الخاصة.",
  "This tool helps you find places; it does not diagnose. Distances are straight-line estimates, not driving distances. In an emergency, call <b>112</b>.": "هذه الأداة تساعدك في العثور على الأماكن ولا تقدّم تشخيصاً. المسافات تقديرية بخط مستقيم وليست مسافات القيادة. في حالات الطوارئ اتصل على <b>112</b>.",
  "Specialized hospitals": "المستشفيات التخصصية", "1 / 3 / 5 km rings": "دوائر 1 / 3 / 5 كم", "Clinics & centres": "العيادات والمراكز", "Streets": "الشوارع",
  "Urban area": "المناطق الداخلية", "All Kuwait": "كل الكويت", "Tap your location on the map": "اضغط على موقعك في الخريطة", "Cancel": "إلغاء",
  "Which governorates are best and least served?": "ما المحافظات الأفضل والأقل خدمة؟",
  "Hospitals per 100,000 residents, by governorate. The filters here and on the Map tab are the same.": "عدد المستشفيات لكل 100,000 نسمة حسب المحافظة. عوامل التصفية هنا وفي تبويب الخريطة واحدة.",
  "IE300 Industrial Engineering Seminar · Group 13 · Fall 2026 · Geographical Accessibility Analysis of Healthcare Services": "ندوة الهندسة الصناعية IE300 · المجموعة 13 · خريف 2026 · تحليل سهولة الوصول الجغرافي للخدمات الصحية",
  "Search a hospital, clinic, department or doctor…": "ابحث عن مستشفى أو عيادة أو قسم أو طبيب…",
  "Departments": "الأقسام", "Show more or less": "عرض أكثر أو أقل", "Close": "إغلاق", "About the project and methods": "عن المشروع والمنهجية", "{0} public emergency hospitals": "{0} مستشفيات طوارئ حكومية", "Far areas are drawn at the edge.": "المناطق البعيدة مرسومة على الحافة.", "Residents": "السكان", "ER hospitals": "مستشفيات الطوارئ", "Areas ≤ 10 min": "مناطق ≤ 10 د",
  "Why this is an industrial engineering problem": "لماذا هذه مسألة في الهندسة الصناعية",
  "Where hospitals stand decides how long people travel in an emergency. Choosing those places is a facility location problem: keep the average trip short (p-median) and keep as many people as possible within a time limit (maximal covering).": "مواقع المستشفيات تحدد مدة وصول الناس في الحالات الطارئة. اختيار هذه المواقع مسألة «تحديد مواقع المرافق»: تقليل متوسط زمن الرحلة (p-median) وإبقاء أكبر عدد من الناس ضمن حد زمني (التغطية القصوى).",
  "Within 10 minutes of a 24-hour emergency hospital": "ضمن 10 دقائق من مستشفى طوارئ يعمل 24 ساعة",
  "of residents (estimate)": "من السكان (تقدير)",
  "Average drive to emergency care": "متوسط زمن القيادة إلى الطوارئ",
  "{0} emergency hospitals open to everyone": "{0} مستشفيات طوارئ متاحة للجميع",
  "{0} min to {1}": "{0} دقيقة إلى {1}",
  "How many people are reached, and how fast": "كم من الناس يصلهم الإسعاف وبأي سرعة",
  "Today": "اليوم",
  "With one more hospital": "مع مستشفى إضافي",
  "Is access shared fairly?": "هل الوصول موزّع بعدل؟",
  "Share of residents": "نسبة السكان",
  "Emergency hospitals": "مستشفيات الطوارئ",
  "Average drive": "متوسط القيادة",
  "Areas within 10 min": "المناطق ضمن 10 دقائق",
  "Try it: where should one more emergency hospital go?": "جرّب: أين يوضع مستشفى طوارئ إضافي؟",
  "Pick an area, tap a dot, or let the app search all {0} areas for the best one.": "اختر منطقة أو اضغط على نقطة، أو دع التطبيق يبحث في {0} منطقة عن الأفضل.",
  "New hospital in": "مستشفى جديد في",
  "Shortest average drive": "أقصر متوسط قيادة",
  "Most people within 10 min": "أكثر الناس ضمن 10 دقائق",
  "Clear": "مسح",
  "Residents within 10 min": "السكان ضمن 10 دقائق",
  "Residents within 15 min": "السكان ضمن 15 دقيقة",
  "Longest drive": "أطول قيادة",
  "was {0}": "كان {0}",
  "Emergency hospital": "مستشفى طوارئ",
  "New hospital": "مستشفى جديد",
  "Within {0} min": "ضمن {0} دقيقة",
  "minutes by car to the nearest emergency hospital": "دقائق بالسيارة إلى أقرب مستشفى طوارئ",
  "How it is worked out: drive times from each of {0} residential areas to the nearest emergency hospital were measured on the road network (no traffic). Each governorate's 2021 population is split evenly over its listed areas, because area populations are not published, so remote areas count for more than they should. The time to a new hospital is an estimate: {1} min plus {2} min per straight-line km, fitted on the measured trips. The two buttons optimise different goals and can pick different places.": "طريقة الحساب: قيست أزمنة القيادة من {0} منطقة سكنية إلى أقرب مستشفى طوارئ على شبكة الطرق (دون ازدحام). وُزّع عدد سكان كل محافظة (2021) بالتساوي على مناطقها المدرجة لأن أعداد سكان المناطق غير منشورة، ولذلك تُحسب المناطق النائية بأكثر من وزنها. الزمن إلى المستشفى الجديد تقدير: {1} دقيقة زائد {2} دقيقة لكل كيلومتر بخط مستقيم، بناءً على الرحلات المقاسة. الزران يحققان هدفين مختلفين وقد يختاران مكانين مختلفين.",
  "More details": "تفاصيل أكثر", "Tap again to delete": "اضغط مرة أخرى للحذف", "Saved on this device ✓": "تم الحفظ على هذا الجهاز ✓", "Couldn't save on this device.": "تعذّر الحفظ على هذا الجهاز.", "Heads of department": "رؤساء الأقسام",
  "Ministry of Health annual report 2021 and its January 2026 decision on heads of department": "التقرير السنوي لوزارة الصحة 2021 وقرارها في يناير 2026 بشأن رؤساء الأقسام",
  "Ministry of Health decision as printed by Al-Rai newspaper on 9 January 2026": "قرار وزارة الصحة كما نشرته جريدة الراي في 9 يناير 2026",
  "Almanac of Military Medical Corps Worldwide (2025)": "دليل الخدمات الطبية العسكرية في العالم (2025)",
  "archived copy of the centre's website (2020)": "نسخة مؤرشفة من موقع المركز (2020)", "Kuwait Oil Company website": "موقع شركة نفط الكويت",
  "archived copy of the hospital's website (2025)": "نسخة مؤرشفة من موقع المستشفى (2025)", "archived copies of the hospital's website (2024 to 2026)": "نسخ مؤرشفة من موقع المستشفى (2024 إلى 2026)",
  "It lists units with beds and departments that have a named head, so outpatient-only clinics may be missing.": "تضم الأقسام التي بها أسرّة والأقسام التي لها رئيس مسمّى، وقد لا تشمل العيادات الخارجية فقط.",
  "Only the heads of department are listed; the hospital has many more doctors. Names were written in English from the Arabic text.": "تضم رؤساء الأقسام فقط، وفي المستشفى أطباء كثيرون غيرهم. كُتبت الأسماء بالإنجليزية نقلاً عن النص العربي.", "Doctors": "الأطباء", "Filter by name or specialty…": "تصفية بالاسم أو التخصص…", "hospital's website": "موقع المستشفى",
  "Copied from the {0} on {1}.": "منقول من {0} بتاريخ {1}.", "Copied from the {0} on {1}. Doctors change often, so check with the hospital before you go.": "منقول من {0} بتاريخ {1}. يتغير الأطباء كثيراً، فتأكد من المستشفى قبل الذهاب.",
  "This list may be incomplete.": "قد تكون هذه القائمة غير مكتملة.", "Lists a department for this on its website": "يذكر قسماً لهذه الحالة في موقعه",
  "No hospital or clinic with that name in our list.": "لا يوجد مستشفى أو عيادة بهذا الاسم في قائمتنا.",
  "Go to the nearest 24-hour emergency hospital": "اذهب إلى أقرب مستشفى طوارئ على مدار الساعة",
  "Switch language": "تغيير اللغة", "Light mode": "الوضع الفاتح", "Dark mode": "الوضع الداكن",
  /* governorates and tiers */
  "Capital": "العاصمة", "Hawalli": "حولي", "Farwaniya": "الفروانية", "Mubarak Al-Kabeer": "مبارك الكبير", "Ahmadi": "الأحمدي", "Jahra": "الجهراء",
  "Best served": "الأفضل خدمة", "Moderately served": "متوسطة الخدمة", "Least served": "الأقل خدمة",
  /* areas */
  "Kuwait City (Sharq)": "مدينة الكويت (شرق)", "Bneid Al-Gar": "بنيد القار", "Shuwaikh (Sabah Health Region)": "الشويخ (منطقة الصباح الصحية)",
  "Sabah Health Region": "منطقة الصباح الصحية", "Salmiya": "السالمية", "Jabriya": "الجابرية", "Shaab": "الشعب",
  "South Surra (Zahra)": "جنوب السرة (الزهراء)", "Zahra (South Surra)": "الزهراء (جنوب السرة)", "Andalous": "الأندلس", "Riggae": "الرقعي", "Riggae (Al-Rigai)": "الرقعي",
  "Sabah Al-Salem": "صباح السالم", "Al-Funaitis": "الفنيطيس", "Hadiya": "هدية", "Mahboula": "المهبولة", "Mangaf": "المنقف", "Al Ahmadi": "الأحمدي",
  /* problems */
  "Emergency: chest pain, trouble breathing, heavy bleeding, stroke signs": "طوارئ: ألم في الصدر، صعوبة في التنفس، نزيف شديد، علامات جلطة دماغية",
  "Fever, cold, stomach pain or general illness": "حمى، زكام، ألم في المعدة أو مرض عام",
  "Back pain": "ألم الظهر", "Joint pain or sports injury": "ألم المفاصل أو إصابة رياضية",
  "Rehabilitation or physical therapy": "إعادة التأهيل أو العلاج الطبيعي", "Children's health": "صحة الأطفال", "Eye problem": "مشكلة في العين",
  "Ear, nose, throat or hearing": "الأنف والأذن والحنجرة أو السمع", "Teeth and dental care": "الأسنان والعناية بها", "Skin problem": "مشكلة جلدية",
  "Heart problem (not an emergency)": "مشكلة في القلب (غير طارئة)",
  "Kidney, bladder or urinary problem, or dialysis": "مشكلة في الكلى أو المثانة أو المسالك البولية، أو غسيل الكلى",
  "Pregnancy and childbirth": "الحمل والولادة", "Breathing or lung problem (not an emergency)": "مشكلة في التنفس أو الرئة (غير طارئة)", "Allergy": "الحساسية",
  "Burn care or plastic surgery (not an emergency)": "علاج الحروق أو الجراحة التجميلية (غير طارئ)", "Brain, nerves or spine surgery": "جراحة المخ والأعصاب أو العمود الفقري",
  "Mental health or addiction": "الصحة النفسية أو الإدمان", "Cancer care or palliative care": "علاج السرطان أو الرعاية التلطيفية", "Infectious disease": "الأمراض المعدية",
  /* filters and types */
  "public + private hospitals": "المستشفيات الحكومية والخاصة", "public hospitals": "المستشفيات الحكومية", "private hospitals": "المستشفيات الخاصة",
  ", including specialized hospitals": "، شاملة المستشفيات التخصصية", ", general hospitals only": "، المستشفيات العامة فقط",
  "Public · Outpatient specialized centre": "حكومي · مركز تخصصي للعيادات الخارجية", "Private clinic (sample list)": "عيادة خاصة (قائمة نموذجية)",
  "Specialized hospital": "مستشفى تخصصي", "General hospital": "مستشفى عام",
  /* map card */
  "How to use": "طريقة الاستخدام", "Tap a hospital or a governorate": "اضغط على مستشفى أو محافظة",
  "Governorates are shaded by <b>hospitals per 100,000 residents</b>: light yellow is the baseline, and the colour gets stronger (orange, then red) where there are more hospitals per person.": "تُلوَّن المحافظات حسب <b>عدد المستشفيات لكل 100,000 نسمة</b>: الأصفر الفاتح هو الأساس، ويزداد اللون قوة (برتقالي ثم أحمر) كلما زاد عدد المستشفيات نسبة إلى السكان.",
  "Showing": "المعروض", "Hospitals": "المستشفيات", "{0} of {1}": "{0} من {1}",
  "Governorate": "المحافظة", "#{0} of 6 · {1}": "#{0} من 6 · {1}", "Population (2021 census)": "السكان (تعداد 2021)",
  "Public hospitals": "المستشفيات الحكومية", "Private hospitals": "المستشفيات الخاصة", "Hospitals per 100k": "مستشفيات لكل 100 ألف",
  "Residents per hospital": "نسمة لكل مستشفى", "no hospital": "لا يوجد مستشفى",
  "No hospitals with the current filters.": "لا توجد مستشفيات ضمن عوامل التصفية الحالية.", "Counts follow the filters above ({0}).": "الأعداد تتبع عوامل التصفية أعلاه ({0}).",
  "Area": "المنطقة", "Coordinates": "الإحداثيات", "Plus code": "رمز الموقع", "Source": "المصدر", "Distance": "المسافة", "Phone": "الهاتف", "Insurance lists": "قوائم التأمين", "GlobeMed list": "قائمة GlobeMed", "WAPMED list": "قائمة WAPMED", "Any": "الكل", "Insurance network (optional)": "شبكة التأمين (اختياري)",
  "Shows only private places on that insurer's general network list. Cover depends on your policy, so check with your insurer.": "يعرض فقط الأماكن الخاصة المدرجة في قائمة الشبكة العامة لتلك الشركة. التغطية تعتمد على وثيقتك، فتأكد من شركة التأمين.",
  "Showing only private places on the {0} general network list. Cover depends on your policy.": "تُعرض فقط الأماكن الخاصة المدرجة في قائمة الشبكة العامة لـ {0}. التغطية تعتمد على وثيقتك.",
  "Drive time": "زمن القيادة", "min": "دقيقة", "Areas": "المناطق", "To any hospital": "إلى أي مستشفى", "To a public emergency hospital": "إلى مستشفى حكومي للطوارئ", "Areas within 15 min": "مناطق ضمن 15 دقيقة", "Farthest area": "أبعد منطقة", "Kuwait overall": "الكويت إجمالاً",
  "Driving time to the nearest hospital": "زمن القيادة إلى أقرب مستشفى", "Drive to nearest public emergency hospital:": "القيادة إلى أقرب مستشفى حكومي للطوارئ:",
  "{0}: {1} min to a public emergency hospital, {2} min to any hospital": "{0}: {1} دقيقة إلى مستشفى حكومي للطوارئ، {2} دقيقة إلى أي مستشفى",
  "Median driving time, in minutes without traffic, from {0} named residential areas to the nearest hospital. Lower is better.": "وسيط زمن القيادة بالدقائق بدون ازدحام من {0} منطقة سكنية إلى أقرب مستشفى. الأقل أفضل.",
  "Ranked by driving time to the nearest public general hospital with a 24-hour emergency department. Times are free-flow estimates from OSRM on OpenStreetMap roads ({0}); real trips at busy hours take longer. Areas are not weighted by population. Turn on \"Drive time\" on the Map tab to see every area.": "الترتيب حسب زمن القيادة إلى أقرب مستشفى حكومي عام فيه طوارئ على مدار الساعة. الأزمنة تقديرات بدون ازدحام من OSRM على طرق OpenStreetMap ({0})؛ الرحلات الفعلية في أوقات الذروة أطول. المناطق غير موزونة بعدد السكان. فعّل \"زمن القيادة\" في تبويب الخريطة لرؤية كل منطقة.",
  "In an emergency": "في حالة الطوارئ", "Call 112 (ambulance, police, fire)": "اتصل 112 (إسعاف، شرطة، إطفاء)", "Nearest hospital with a 24-hour emergency department": "أقرب مستشفى فيه طوارئ على مدار الساعة",
  "Set your location to see the nearest emergency hospital.": "حدّد موقعك لرؤية أقرب مستشفى للطوارئ.", "My emergency card": "بطاقتي للطوارئ",
  "Saved only in this browser on your device. Never sent to this website or to anyone else.": "تُحفظ فقط في هذا المتصفح على جهازك. لا تُرسل إلى هذا الموقع ولا إلى أي أحد.",
  "Optional. Details a helper or a doctor may need if you can't speak for yourself.": "اختياري. معلومات قد يحتاجها المسعف أو الطبيب إذا لم تستطع الكلام.",
  "Name": "الاسم", "Blood group": "فصيلة الدم", "Not known": "غير معروفة", "Allergies and conditions": "الحساسية والأمراض", "Medicines": "الأدوية", "Emergency contact": "جهة اتصال الطوارئ",
  "Emergency contact name": "اسم جهة اتصال الطوارئ", "Emergency contact phone": "هاتف جهة اتصال الطوارئ", "Call my emergency contact": "اتصل بجهة اتصال الطوارئ",
  "Save on this device": "احفظ على هذا الجهاز", "Edit": "تعديل", "Delete my details": "احذف بياناتي", "Cancel": "إلغاء", "Jleeb Al-Shuyoukh": "جليب الشيوخ", "Khaitan": "خيطان", "Fahaheel": "الفحيحيل", "Website": "الموقع الإلكتروني",
  "{0} km from you (straight line)": "{0} كم منك (خط مستقيم)", "Open in Google Maps": "افتح في خرائط Google", "Directions": "الاتجاهات",
  "Call {0}": "اتصل {0}", "Copy coordinates": "نسخ الإحداثيات", "Copied ✓": "تم النسخ ✓", "Share": "مشاركة", "Show route": "أظهر الطريق", "Route": "الطريق",
  "Finding the driving route…": "جارٍ البحث عن طريق القيادة…", "{0} km · about {1} min by car": "{0} كم · حوالي {1} دقيقة بالسيارة",
  "Estimated without live traffic. Route by OSRM on OpenStreetMap data; your start point is sent to that routing service.": "تقدير بدون حركة المرور الحية. الطريق من خدمة OSRM على بيانات OpenStreetMap؛ تُرسل نقطة البداية إلى خدمة التوجيه.",
  "Live traffic in Google Maps": "المرور المباشر في خرائط Google",
  "{0} km · {1} min in current traffic": "{0} كم · {1} دقيقة في حركة المرور الحالية",
  "Includes about {0} min of traffic delay.": "يشمل نحو {0} دقيقة تأخير بسبب الازدحام.", "No traffic delay right now.": "لا يوجد تأخير مروري الآن.",
  "Live traffic and route by TomTom; your start point is sent to TomTom.": "حركة المرور الحية والطريق من TomTom؛ تُرسل نقطة البداية إلى TomTom.",
  "The road route couldn't be loaded, so this is the straight line: {0} km.": "تعذّر تحميل طريق القيادة، لذلك هذا خط مستقيم: {0} كم.",
  /* legend */
  "Map key": "مفتاح الخريطة", "Hospitals per 100,000 residents: fewer": "مستشفيات لكل 100,000 نسمة: أقل", "more": "أكثر",
  "Public hospital": "مستشفى حكومي", "Private hospital": "مستشفى خاص", "small pin = specialized hospital": "العلامة الصغيرة = مستشفى تخصصي",
  "Public outpatient centre": "مركز حكومي للعيادات الخارجية", "Private clinic (sample)": "عيادة خاصة (نموذج)", "(clinics & centres are not counted)": "(العيادات والمراكز غير محسوبة)",
  "You": "أنت", "Distance to nearest hospital (straight line):": "المسافة إلى أقرب مستشفى (خط مستقيم):", "1 km": "1 كم", "3 km": "3 كم", "5 km": "5 كم",
  "Driving route": "طريق القيادة", "km": "كم",
  /* location */
  "Location: {0}": "الموقع: {0}", "(approximate)": "(تقريبي)", "your current location": "موقعك الحالي", "point picked on the map": "نقطة مختارة من الخريطة",
  "(this looks outside Kuwait, so distances will be large)": "(يبدو أن الموقع خارج الكويت، لذا ستكون المسافات كبيرة)",
  "Location isn't available in this browser. Choose your area instead.": "تحديد الموقع غير متاح في هذا المتصفح. اختر منطقتك بدلاً من ذلك.",
  "Finding your location…": "جارٍ تحديد موقعك…",
  "Couldn't get your location{0}. Choose your area or tap the map instead.": "تعذّر تحديد موقعك{0}. اختر منطقتك أو اضغط على الخريطة.",
  " (permission was not given)": " (لم يُمنح الإذن)",
  /* results */
  "Now set your location (step 1) to see the nearest places.": "حدّد موقعك الآن (الخطوة 1) لرؤية أقرب الأماكن.",
  "Now choose what you need help with (step 2).": "اختر الآن ما تحتاج المساعدة فيه (الخطوة 2).",
  "Suggested places": "الأماكن المقترحة", "Share this search": "شارك هذا البحث",
  "<b>Call <a href=\"tel:112\">112</a> now.</b> If you can travel safely, these are the nearest hospitals with emergency departments. (Shown for both public and private, because it's an emergency.)": "<b>اتصل على <a href=\"tel:112\">112</a> الآن.</b> إذا كان بإمكانك التنقل بأمان، فهذه أقرب المستشفيات التي فيها أقسام طوارئ. (تُعرض الحكومية والخاصة معاً لأنها حالة طارئة.)",
  "Public care": "الرعاية الحكومية", "Your nearest public health centre": "أقرب مركز صحي حكومي إليك",
  "Start here for most problems. Your health centre can treat you or refer you to a hospital or specialist centre. Kuwait has over 100 health centres, so they aren't on our map; this button searches Google Maps near you.": "ابدأ من هنا لمعظم المشكلات. يمكن لمركزك الصحي علاجك أو تحويلك إلى مستشفى أو مركز تخصصي. في الكويت أكثر من 100 مركز صحي، لذا فهي غير موجودة على خريطتنا؛ هذا الزر يبحث في خرائط Google بالقرب منك.",
  "Find nearest health centre": "ابحث عن أقرب مركز صحي",
  "Specialist hospitals and centres for this problem": "المستشفيات والمراكز التخصصية لهذه المشكلة",
  "Public specialist hospitals and centres need a referral from your health centre or a general hospital.": "المستشفيات والمراكز التخصصية الحكومية تحتاج إلى تحويل من مركزك الصحي أو من مستشفى عام.",
  "No public specialist centre for this in our list. Your health centre or a general hospital will advise you.": "لا يوجد مركز تخصصي حكومي لهذه المشكلة في قائمتنا. سيرشدك مركزك الصحي أو مستشفى عام.",
  "Nearest public general hospitals": "أقرب المستشفيات العامة الحكومية", "For emergencies, and for referrals to specialists.": "للطوارئ، وللتحويل إلى المختصين.",
  "Private care": "الرعاية الخاصة", "Nearest private clinics": "أقرب العيادات الخاصة", "Private places for this problem": "أماكن خاصة لهذه المشكلة",
  "Nearest private hospitals": "أقرب المستشفيات الخاصة", "Most private hospitals have many departments. Call to check before you go.": "معظم المستشفيات الخاصة فيها أقسام متعددة. اتصل للتأكد قبل الذهاب.",
  "Outpatient centre": "مركز عيادات خارجية", "Clinic (sample list)": "عيادة (قائمة نموذجية)", "Referral needed": "يحتاج إلى تحويل", "24-hour emergency": "طوارئ على مدار الساعة",
  "Call to confirm they treat this": "اتصل للتأكد من علاج هذه الحالة", "Call to confirm emergency service": "اتصل للتأكد من خدمة الطوارئ", "Show on map": "أظهر على الخريطة",
  /* data tab */
  "Kuwait overall": "الكويت إجمالاً", "{0} hospitals per 100k residents": "{0} مستشفى لكل 100 ألف نسمة", "{0} per 100k": "{0} لكل 100 ألف",
  "{0} residents per hospital": "{0} نسمة لكل مستشفى", "{0} hospitals": "{0} مستشفى", "per 100k": "لكل 100 ألف",
  "Population": "السكان", "Total": "الإجمالي", "Per 100k": "لكل 100 ألف", "Residents / hospital": "نسمة / مستشفى",
  "Showing {0}. Ranked by hospitals per 100,000 residents (higher = better served). Top two = best served, bottom two = least served. Population: {1}.": "المعروض: {0}. الترتيب حسب عدد المستشفيات لكل 100,000 نسمة (الأعلى = خدمة أفضل). أول اثنتين = الأفضل خدمة، وآخر اثنتين = الأقل خدمة. السكان: {1}.",
  "All hospitals by governorate": "جميع المستشفيات حسب المحافظة", "{0} public · {1} private": "{0} حكومي · {1} خاص",
  "specialized": "تخصصي", "general": "عام", "Clinics & centres (not counted in the ranking)": "العيادات والمراكز (غير محسوبة في الترتيب)",
  "public centre": "مركز حكومي", "private clinic": "عيادة خاصة",
  "This section is available in English only.": "هذا القسم متوفر باللغة الإنجليزية فقط.",
  "Link copied ✓": "تم نسخ الرابط ✓", "Copy this link:": "انسخ هذا الرابط:",
  "The street map can't load here. It works when the app is opened from its public link.": "تعذّر تحميل خريطة الشوارع هنا. تعمل عند فتح التطبيق من رابطه العام."
};
let lang = "en";
try { lang = localStorage.getItem("khf-lang") || ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en"); } catch (e) {}
const t = (s, ...a) => { let r = lang === "ar" && AR[s] != null ? AR[s] : s; a.forEach((v, i) => { r = r.split("{" + i + "}").join(v); }); return r; };

/* ---------- constants ---------- */
const GOVS = ["Capital","Hawalli","Farwaniya","Mubarak Al-Kabeer","Ahmadi","Jahra"];
const TIER = {3:"Best served",2:"Moderately served",1:"Least served"};
const ANCHOR = {"Capital":[47.945,29.362],"Hawalli":[48.055,29.307],"Farwaniya":[47.84,29.235],
  "Mubarak Al-Kabeer":[48.045,29.232],"Ahmadi":[47.98,29.06],"Jahra":[47.66,29.27]};
const URBAN = [47.6,29.0,48.2,29.42], KUWAIT = [46.55,28.52,48.45,30.1];
const PROBLEMS = [
  {id:"emergency", label:"Emergency: chest pain, trouble breathing, heavy bleeding, stroke signs", emergency:true},
  {id:"general", label:"Fever, cold, stomach pain or general illness", tags:["general"]},
  {id:"back", label:"Back pain", tags:["bones","spine","rehab"]},
  {id:"joint", label:"Joint pain or sports injury", tags:["bones","sports","rehab"]},
  {id:"rehab", label:"Rehabilitation or physical therapy", tags:["rehab"]},
  {id:"child", label:"Children's health", tags:["children"]},
  {id:"eye", label:"Eye problem", tags:["eye"]},
  {id:"ent", label:"Ear, nose, throat or hearing", tags:["ent","hearing"]},
  {id:"dental", label:"Teeth and dental care", tags:["dental"]},
  {id:"skin", label:"Skin problem", tags:["skin"]},
  {id:"heart", label:"Heart problem (not an emergency)", tags:["heart"]},
  {id:"kidney", label:"Kidney, bladder or urinary problem, or dialysis", tags:["kidney","urology"]},
  {id:"pregnancy", label:"Pregnancy and childbirth", tags:["pregnancy"]},
  {id:"chest", label:"Breathing or lung problem (not an emergency)", tags:["chest"]},
  {id:"allergy", label:"Allergy", tags:["allergy"]},
  {id:"burns", label:"Burn care or plastic surgery (not an emergency)", tags:["burns"]},
  {id:"neuro", label:"Brain, nerves or spine surgery", tags:["neuro","spine"]},
  {id:"mental", label:"Mental health or addiction", tags:["mental","addiction"]},
  {id:"cancer", label:"Cancer care or palliative care", tags:["cancer","palliative"]},
  {id:"infection", label:"Infectious disease", tags:["infection"]}
];
const FAC = D.hospitals.map(h => ({...h, type:"hospital"})).concat(D.clinics.map(c => ({...c, type:"clinic", sector: c.sector || "private", kind: c.kind || "clinic"})));
const state = {view:"find", sector:"all", spec:true, rings:false, clinics:false, streets:true, sel:null,
  loc:null, prob:"", pref:"either", picking:false, route:null, ins:"", acc:false};
const fmt = d3.format(","), f2 = d3.format(".2f");
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const nm = h => lang === "ar" && h.ar ? h.ar : h.name;
const alt = h => !h.ar ? "" : lang === "ar" ? `<div class="ar2" dir="ltr" lang="en">${esc(h.name)}</div>` : `<div class="ar2" dir="rtl" lang="ar">${esc(h.ar)}</div>`;

/* ---------- icons (drawn for this app; 24px grid, stroke) ---------- */
const IC = {
  locate: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/><path d="M12 1.5V5M12 19v3.5M1.5 12H5M19 12h3.5"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.800 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  nav: '<path d="M3 11l18-8-8 18-2-8-8-2z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  phone: '<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.200 10.800l7.600-4.500M8.200 13.200l7.600 4.500"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20.500 20.500L16 16"/>',
  route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.500 19H15a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h6.500"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"/>',
  moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
  cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor" stroke="none"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  dept: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 7v6M9 10h6M8 17h8"/>',
  mapi: '<path d="M9 4L3 6.500v13.500L9 17.500l6 2.500 6-2.500V4l-6 2.500L9 4zM9 4v13.500M15 6.500V20"/>'
};
const ico = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
$$("[data-ic]").forEach(e => { e.outerHTML = ico(e.dataset.ic); });

/* ---------- views ---------- */
function show(v){
  state.view = v;
  ["find","map","data","about","sos"].forEach(x => $("#v-" + x).hidden = x !== v);
  $$(".nav button").forEach(b => b.setAttribute("aria-current", b.dataset.view === v));
  if (v === "map") ensureMap();
  if (v === "data") renderData();
  if (v === "sos") renderSos();
  window.scrollTo(0, 0);
}
$$(".nav button").forEach(b => b.onclick = () => { if (state.picking) stopPick(); show(b.dataset.view); });

/* ---------- stats ---------- */
function included(h){
  if (state.sector !== "all" && h.sector !== state.sector) return false;
  if (!state.spec && h.kind === "specialized") return false;
  return true;
}
function stats(){
  const rows = GOVS.map(g => {
    const hs = D.hospitals.filter(h => h.gov === g && included(h));
    const pop = D.pop[g], n = hs.length;
    return {g, n, pop, pub: hs.filter(h => h.sector === "public").length, priv: hs.filter(h => h.sector === "private").length,
      per100k: n / pop * 1e5, perHosp: n ? pop / n : null};
  }).sort((a, b) => b.per100k - a.per100k);
  rows.forEach((r, i) => { r.rank = i + 1; r.tier = i < 2 ? 3 : i < 4 ? 2 : 1; });
  return rows;
}
const byGov = () => Object.fromEntries(stats().map(r => [r.g, r]));
const filterText = () => t(state.sector === "all" ? "public + private hospitals" : state.sector === "public" ? "public hospitals" : "private hospitals") +
  t(state.spec ? ", including specialized hospitals" : ", general hospitals only");

/* ---------- map ---------- */
const svg = d3.select("#map"), box = $("#mapbox");
const proj = d3.geoMercator(), path = d3.geoPath(proj);
const gTiles = svg.append("g");
const root = svg.append("g");
const gGov = root.append("g"), gRing = root.append("g"), gRoute = root.append("g"), gLab = root.append("g"), gClin = root.append("g"),
  gPin = root.append("g"), gYou = root.append("g").attr("class", "you"), gCar = root.append("g").attr("class", "car");
let W = 0, H = 0, K = 1, T = d3.zoomIdentity, mapInit = false, tileOK = 0, tileErr = 0;

function ensureMap(){
  if (!mapInit) { layout(); fit(URBAN, 0); mapInit = true; }
  else if (box.clientWidth !== W || box.clientHeight !== H) layout();
}
function layout(){
  W = box.clientWidth; H = box.clientHeight;
  svg.attr("viewBox", [0, 0, W, H]);
  proj.fitExtent([[10, 10], [W - 10, H - 10]], D.gov);
  gGov.selectAll("path").data(D.gov.features, d => d.properties.name).join("path").attr("class", "gov").attr("d", path)
    .on("click", (e, d) => { e.stopPropagation(); if (state.picking) return pickAt(e); select({type: "gov", id: d.properties.name}); })
    .on("mousemove", (e, d) => tip(e, t(d.properties.name))).on("mouseleave", hideTip);
  drawMap();
}
function drawMap(){ drawPins(); drawRings(); drawAccess(); drawRoute(false); drawLabels(); drawYou(); paint(); restyle(); drawTiles(); renderLegend(); renderCard(); }
function drawLabels(){
  const s = byGov();
  gLab.selectAll("text").data(GOVS).join("text").attr("class", "glabel").attr("text-anchor", "middle")
    .attr("transform", g => `translate(${proj(ANCHOR[g])})`)
    .html(g => `${esc(t(g))} <tspan class="rk">#${s[g].rank}</tspan>`);
}
/* Pin shapes: circle = public, rounded square = private, triangle = clinic/centre.
   General hospitals carry a white cross; specialized ones are smaller with a white dot. */
const SQ = r => `M${-r + 2.5},${-r}h${2 * r - 5}a2.5,2.5 0 0 1 2.5,2.5v${2 * r - 5}a2.5,2.5 0 0 1 -2.5,2.5h${-(2 * r - 5)}a2.5,2.5 0 0 1 -2.5,-2.5v${-(2 * r - 5)}a2.5,2.5 0 0 1 2.5,-2.5z`;
function symbolFor(h){
  const r = h.kind === "specialized" ? 5.6 : 8.2;
  return h.sector === "private" ? SQ(r - .6) : d3.symbol().type(d3.symbolCircle).size(Math.PI * r * r)();
}
const glyphFor = h => h.kind === "specialized" ? "M-1.6,0a1.6,1.6 0 1 0 3.2,0a1.6,1.6 0 1 0 -3.2,0z" : "M-1.5,-4.6h3v3.1h3.1v3h-3.1v3.1h-3v-3.1h-3.1v-3h3.1z";
function pinHandlers(sel, type){
  sel.on("click", (e, d) => { e.stopPropagation(); if (state.picking) return pickAt(e); select({type, id: d.name}); })
     .on("mousemove", (e, d) => tip(e, nm(d))).on("mouseleave", hideTip);
}
function drawPins(){
  const sel = gPin.selectAll("g.pin").data(D.hospitals.filter(included), d => d.name).join(enter => {
    const g = enter.append("g").attr("class", "pin").style("--i", (d, i) => i);
    g.append("circle").attr("r", 14).attr("fill", "transparent");
    g.append("circle").attr("class", "pulse").attr("r", 8);
    const b = g.append("g").attr("class", "body");
    b.append("path").attr("class", "mark");
    b.append("path").attr("class", "glyph");
    return g;
  });
  sel.each(function(d){ const p = proj([d.lon, d.lat]); this.dataset.x = p[0]; this.dataset.y = p[1]; });
  sel.select("path.mark").attr("d", symbolFor).style("fill", d => d.sector === "private" ? "var(--priv)" : "var(--pub)");
  sel.select("path.glyph").attr("d", glyphFor);
  sel.classed("sel", d => state.sel && state.sel.type === "h" && state.sel.id === d.name);
  pinHandlers(sel, "h");
  sel.sort((a, b) => b.lat - a.lat);
  const c = gClin.selectAll("g.pin").data(state.clinics ? D.clinics : [], d => d.name).join(enter => {
    const g = enter.append("g").attr("class", "pin").style("--i", (d, i) => i);
    g.append("circle").attr("r", 12).attr("fill", "transparent");
    g.append("circle").attr("class", "pulse").attr("r", 7);
    g.append("g").attr("class", "body").append("path").attr("class", "mark").attr("d", "M0,-6.5L6.2,4.6H-6.2Z").attr("stroke-linejoin", "round");
    return g;
  });
  c.select("path.mark").style("fill", d => d.sector === "public" ? "var(--pub)" : "var(--clinic)");
  c.each(function(d){ const p = proj([d.lon, d.lat]); this.dataset.x = p[0]; this.dataset.y = p[1]; });
  c.classed("sel", d => state.sel && state.sel.type === "c" && state.sel.id === d.name);
  pinHandlers(c, "c");
}
function drawYou(){
  const g = gYou.selectAll("g").data(state.loc ? [state.loc] : []).join(enter => {
    const g = enter.append("g");
    g.append("circle").attr("class", "pulse").attr("r", 9);
    g.append("circle").attr("r", 9).attr("fill", "#fff").attr("stroke", "#0b0b0b").attr("stroke-width", 3);
    g.append("circle").attr("r", 3.5).attr("fill", "#0b0b0b");
    return g;
  });
  g.each(function(d){ const p = proj([d.lon, d.lat]); this.dataset.x = p[0]; this.dataset.y = p[1]; });
}
function drawRings(){
  const hs = state.rings ? D.hospitals.filter(included) : [];
  const zones = hs.length ? [5, 3, 1].map(km => ({km, d: hs.map(h => path(d3.geoCircle().center([h.lon, h.lat]).radius(km / 111.2).precision(2)())).join("")})) : [];
  gRing.selectAll("path").data(zones, d => d.km).join("path").attr("class", "ring").attr("d", d => d.d)
    .attr("fill-opacity", d => ({5: .10, 3: .12, 1: .16})[d.km]);
}
function paint(){
  const s = byGov();
  gGov.selectAll("path").style("fill", d => `var(--t${s[d.properties.name].tier})`)
    .style("fill-opacity", state.streets ? .42 : 1)
    .classed("selected", d => state.sel && state.sel.type === "gov" && state.sel.id === d.properties.name);
  box.style.background = state.streets ? "#f2efe9" : "var(--outside)";
}
function restyle(){
  gGov.selectAll("path").attr("stroke-width", d => (state.sel && state.sel.type === "gov" && state.sel.id === d.properties.name ? 2.5 : 1.2) / K);
  gLab.selectAll("text").attr("font-size", 12 / K).attr("stroke-width", 3 / K)
    .style("display", g => K < 2.2 && ["Hawalli","Mubarak Al-Kabeer","Capital"].includes(g) ? "none" : null);
  gAcc.selectAll("circle").attr("transform", function(){ return `translate(${this.dataset.x},${this.dataset.y}) scale(${1 / K})`; });
  gRoute.selectAll("path.route").attr("stroke-width", 5 / K);
  gRoute.selectAll("path.case").attr("stroke-width", 9 / K);
  [gPin, gClin, gYou, gCar].forEach(g => g.selectAll(g === gYou || g === gCar ? ":scope > g" : "g.pin").attr("transform", function(){ return `translate(${this.dataset.x},${this.dataset.y}) scale(${1 / K})`; }));
}
/* street tiles (Web Mercator, matches d3.geoMercator) */
function drawTiles(){
  $("#attr").hidden = !state.streets;
  if (!state.streets) { gTiles.selectAll("image").remove(); $("#tileNote").hidden = true; return; }
  const s = proj.scale(), [tx, ty] = proj.translate();
  const world = 2 * Math.PI * s * T.k;
  const z = Math.max(0, Math.min(19, Math.round(Math.log2(world / 256))));
  const n = 2 ** z, ts = world / n;
  const x0 = T.k * (-Math.PI * s + tx) + T.x, y0 = T.k * (-Math.PI * s + ty) + T.y;
  const tiles = [];
  for (let r = Math.max(0, Math.floor(-y0 / ts)); r <= Math.min(n - 1, Math.floor((H - y0) / ts)); r++)
    for (let c = Math.floor(-x0 / ts); c <= Math.floor((W - x0) / ts); c++) tiles.push({z, c, r, cx: ((c % n) + n) % n});
  gTiles.selectAll("image").data(tiles, d => d.z + "/" + d.c + "/" + d.r).join(enter => enter.append("image")
      .attr("href", d => `https://tile.openstreetmap.org/${d.z}/${d.cx}/${d.r}.png`)
      .on("load", () => { tileOK++; $("#tileNote").hidden = true; })
      .on("error", () => { tileErr++; if (!tileOK && tileErr > 2) { const nt = $("#tileNote"); nt.hidden = false; nt.textContent = t("The street map can't load here. It works when the app is opened from its public link."); } }))
    .attr("x", d => x0 + d.c * ts).attr("y", d => y0 + d.r * ts).attr("width", ts + .6).attr("height", ts + .6);
}

/* ---------- zoom ---------- */
const zoom = d3.zoom().scaleExtent([1, 200]).on("zoom", e => { T = e.transform; root.attr("transform", T); K = T.k; restyle(); drawTiles(); });
svg.call(zoom).on("dblclick.zoom", null).on("click", e => { if (state.picking) return pickAt(e); if (state.sel) select(null); });
function fit(b, dur = 650){
  const p0 = proj([b[0], b[3]]), p1 = proj([b[2], b[1]]);
  const k = Math.min(200, 0.94 / Math.max((p1[0] - p0[0]) / W, (p1[1] - p0[1]) / H));
  const tr = d3.zoomIdentity.translate(W / 2 - k * (p0[0] + p1[0]) / 2, H / 2 - k * (p0[1] + p1[1]) / 2).scale(k);
  (dur && !calm ? svg.transition().duration(dur) : svg).call(zoom.transform, tr);
}
$("#zIn").onclick = () => svg.transition().call(zoom.scaleBy, 1.6);
$("#zOut").onclick = () => svg.transition().call(zoom.scaleBy, 1 / 1.6);
$("#vUrban").onclick = () => fit(URBAN);
$("#vAll").onclick = () => fit(KUWAIT);

/* ---------- tooltip ---------- */
const tipEl = $("#tip");
function tip(e, text){ const r = box.getBoundingClientRect(); tipEl.textContent = text; tipEl.style.left = (e.clientX - r.left) + "px"; tipEl.style.top = (e.clientY - r.top) + "px"; tipEl.style.opacity = 1; }
function hideTip(){ tipEl.style.opacity = 0; }

/* ---------- route to a hospital ----------
   Road route and free-flow driving time come from the public OSRM server (OpenStreetMap data).
   No open source offers live traffic, so live traffic is a link to Google Maps. */
function drawRoute(animate){
  const r = state.route && state.route.geo ? [state.route] : [];
  gRoute.selectAll("path.case").data(r).join("path").attr("class", "case").attr("d", d => path(d.geo));
  const p = gRoute.selectAll("path.route").data(r).join("path").attr("class", d => "route" + (d.fallback ? " fb" : "")).attr("d", d => path(d.geo))
    .attr("pathLength", 1).attr("stroke-dasharray", d => d.fallback ? "0.02 0.02" : null).attr("stroke-dashoffset", null);
  gCar.selectAll("g").remove();
  if (!r.length) return;
  restyle();
  if (!animate) return;
  const b = d3.geoBounds(r[0].geo), px = Math.max(.012, (b[1][0] - b[0][0]) * .22), py = Math.max(.01, (b[1][1] - b[0][1]) * .22);
  fit([b[0][0] - px, b[0][1] - py, b[1][0] + px, b[1][1] + py]);
  if (calm) return;
  /* A small car drives the route. The camera first shows the whole route, then zooms in and follows the car,
     and zooms back out at the end. Touching the map hands the camera back to the user. */
  const node = p.node(), L = node.getTotalLength(), dur = Math.max(4500, Math.min(11000, r[0].km * 520)), wait = 900;
  const cs = gRoute.selectAll("path.case").attr("opacity", 0);
  p.attr("stroke-dasharray", "1 1").attr("stroke-dashoffset", 1);
  const car = gCar.append("g"), body = car.append("g").attr("class", "carbody");
  body.html(`<ellipse cx="0" cy="1.5" rx="15" ry="8.5" fill="rgba(0,0,0,.22)"/>
    <rect x="-13" y="-6.8" width="26" height="13.6" rx="5" fill="#d32f2f" stroke="#fff" stroke-width="1.6"/>
    <rect x="-6.5" y="-5" width="10" height="10" rx="2.5" fill="#9a1c1c"/>
    <path d="M4.2,-4.8h2.6a2,2 0 0 1 2,2v5.6a2,2 0 0 1 -2,2h-2.6z" fill="#cfe6ff"/>
    <path d="M-7.2,-4.6h-1.6a1.6,1.6 0 0 0 -1.6,1.6v6a1.6,1.6 0 0 0 1.6,1.6h1.6z" fill="#cfe6ff"/>
    <rect x="11" y="-5.6" width="2" height="2.6" rx="1" fill="#ffe27a"/><rect x="11" y="3" width="2" height="2.6" rx="1" fill="#ffe27a"/>`);
  const start = node.getPointAtLength(0), ahead0 = node.getPointAtLength(Math.min(L, L * .01));
  car.node().dataset.x = start.x; car.node().dataset.y = start.y; restyle();
  let ang = Math.atan2(ahead0.y - start.y, ahead0.x - start.x) * 180 / Math.PI, T0 = null, follow = r[0].km > 1.5;
  body.attr("transform", `rotate(${ang})`);
  svg.on("pointerdown.follow wheel.follow", () => { follow = false; });
  const tm = d3.timer(el => {
    if (!state.route || state.route !== r[0]) { tm.stop(); car.remove(); svg.on("pointerdown.follow wheel.follow", null); return; }
    if (el < wait) return;
    if (!T0) T0 = T;
    const u = Math.max(0, Math.min(1, (el - wait) / dur)), e = d3.easeSinInOut(u), pt = node.getPointAtLength(e * L), nx = node.getPointAtLength(Math.min(L, e * L + 1.5 / K));
    if (Math.hypot(nx.x - pt.x, nx.y - pt.y) > 1e-4) {   // turn smoothly towards the direction of travel
      const a = Math.atan2(nx.y - pt.y, nx.x - pt.x) * 180 / Math.PI, d = ((a - ang + 540) % 360) - 180; ang += d * .35;
      body.attr("transform", `rotate(${ang})`);
    }
    p.attr("stroke-dashoffset", 1 - e);
    car.node().dataset.x = pt.x; car.node().dataset.y = pt.y;
    if (follow) {
      const zz = d3.easeCubicInOut(Math.max(0, Math.min(1, u / .14, (1 - u) / .14))), kf = Math.min(200, T0.k * 2.6), k = T0.k + (kf - T0.k) * zz;
      const cx = (W / 2 - T0.x) / T0.k, cy = (H / 2 - T0.y) / T0.k, x = cx + (pt.x - cx) * zz, y = cy + (pt.y - cy) * zz;
      svg.call(zoom.transform, d3.zoomIdentity.translate(W / 2 - k * x, H / 2 - k * y).scale(k));
    }
    car.attr("transform", `translate(${pt.x},${pt.y}) scale(${1 / K})`);
    if (u >= 1) { tm.stop(); svg.on("pointerdown.follow wheel.follow", null);
      p.attr("stroke-dasharray", r[0].fallback ? "0.02 0.02" : null).attr("stroke-dashoffset", null); cs.attr("opacity", null); }
  });
}
async function routeTo(type, name){
  const f = findFac(type, name); if (!f || !state.loc) return;
  goFac(type, name, true);
  const mine = state.route = {type, to: name, loading: true};
  drawRoute(false); renderCard();
  let geo, km_, min = null, fallback = false, live = false, delay = 0;
  const get = async (u, ms) => { const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), ms);
    try { const r = await fetch(u, {signal: ctl.signal}); if (!r.ok) throw new Error("http " + r.status); return await r.json(); } finally { clearTimeout(to); } };
  if (CFG.tomtomKey) try {   // live traffic: TomTom Routing API (needs a key in src/config.json)
    const j = await get(`https://api.tomtom.com/routing/1/calculateRoute/${state.loc.lat.toFixed(5)},${state.loc.lon.toFixed(5)}:${f.lat},${f.lon}/json?traffic=true&travelMode=car&key=${encodeURIComponent(CFG.tomtomKey)}`, 8000);
    const rt = j.routes[0], pts = rt.legs.flatMap(l => l.points).map(p => [p.longitude, p.latitude]);
    if (pts.length < 2) throw new Error("no route");
    geo = {type: "LineString", coordinates: pts}; km_ = rt.summary.lengthInMeters / 1000; min = rt.summary.travelTimeInSeconds / 60;
    delay = (rt.summary.trafficDelayInSeconds || 0) / 60; live = true;
  } catch (e) { geo = null; live = false; }
  if (!geo) try {
    const u = `https://router.project-osrm.org/route/v1/driving/${state.loc.lon.toFixed(5)},${state.loc.lat.toFixed(5)};${f.lon},${f.lat}?overview=full&geometries=geojson`;
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 9000);
    const j = await fetch(u, {signal: ctl.signal}).then(r => r.json()); clearTimeout(to);
    if (j.code !== "Ok" || !j.routes || !j.routes.length) throw new Error("no route");
    geo = j.routes[0].geometry; km_ = j.routes[0].distance / 1000; min = j.routes[0].duration / 60;
  } catch (e) {
    fallback = true; geo = {type: "LineString", coordinates: [[state.loc.lon, state.loc.lat], [f.lon, f.lat]]}; km_ = dist(state.loc, f);
  }
  if (state.route !== mine) return;
  state.route = {type, to: name, geo, km: km_, min, fallback, live, delay};
  if (state.view === "map") { drawRoute(true); renderLegend(); renderCard(); }
}
function clearRoute(){ if (!state.route) return; state.route = null; if (mapInit) { drawRoute(false); renderLegend(); } }
function routeChip(){
  const el = $("#routeChip"), r = state.route;
  el.hidden = !r;
  if (r) el.textContent = r.loading ? t("Finding the driving route…") : r.fallback ? t("The road route couldn't be loaded, so this is the straight line: {0} km.", km(r.km)) : t(r.live ? "{0} km · {1} min in current traffic" : "{0} km · about {1} min by car", km(r.km), mins(r.min));
}

/* ---------- selection & info card ---------- */
const gmaps = h => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(h.q || (h.name + ", " + (h.area ? h.area + ", " : "") + "Kuwait"));
const gdir = h => "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=" + h.lat + "," + h.lon;
function findFac(type, id){ return (type === "c" ? D.clinics : D.hospitals).find(x => x.name === id); }
function select(s, nofit){
  if (state.route && !(s && s.id === state.route.to)) clearRoute();
  state.sel = s; hideTip();
  drawPins(); paint(); restyle(); renderCard();
  const isFac = !!(s && (s.type === "h" || s.type === "c")), lay = $(".layout");
  if (lay) lay.classList.toggle("has-sel", isFac);
  { const c = $("#card"); if (c && !(state.docQ || state.openDept)) { c.classList.remove("open"); c.scrollTop = 0; } else if (c) c.classList.add("open"); }
  if (isFac && state.view === "map" && matchMedia("(max-width:899px)").matches) setTimeout(() => $("#mapbox").scrollIntoView({behavior: calm ? "auto" : "smooth", block: "start"}), 80);
  if (!nofit && s && (s.type === "h" || s.type === "c")) {
    const h = findFac(s.type, s.id);
    if (K < 20) fit([h.lon - .03, h.lat - .025, h.lon + .03, h.lat + .025]);
  }
}
function pinIcon(kind){
  const cross = '<path d="M7 3.6v6.8M3.6 7h6.8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>';
  return kind === "private" ? `<svg class="pi" width="14" height="14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="3" fill="var(--priv)"/>${cross}</svg>`
    : kind === "clinic" ? '<svg class="pi" width="14" height="14" aria-hidden="true"><path d="M7 1.5 L13 12 L1 12Z" fill="var(--clinic)" stroke="var(--clinic)" stroke-width="1" stroke-linejoin="round"/></svg>'
    : kind === "centre" ? '<svg class="pi" width="14" height="14" aria-hidden="true"><path d="M7 1.5 L13 12 L1 12Z" fill="var(--pub)" stroke="var(--pub)" stroke-width="1" stroke-linejoin="round"/></svg>'
    : `<svg class="pi" width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="6.2" fill="var(--pub)"/>${cross}</svg>`;
}
function typeLabel(h, isC){
  return isC ? t(h.sector === "public" ? "Public · Outpatient specialized centre" : "Private clinic (sample list)")
    : t(h.sector === "public" ? "Public" : "Private") + " · " + t(h.kind === "specialized" ? "Specialized hospital" : "General hospital");
}
/* Kuwait short hotlines (7 digits starting with 1, e.g. 1881122) can't be dialled with +965, so they are dialled as written. */
const telHref = p => "tel:" + (/^1\d{6}$/.test(p) ? p : "+965" + p);
const host = u => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
const callBtn = (h, prim) => h.phone ? `<a class="btn${prim ? " primary" : ""}" href="${telHref(h.phone)}">${ico("phone")}${t("Call {0}", `<span dir="ltr">${esc(h.phone)}</span>`)}</a>` : "";
const webBtn = h => h.web ? `<a class="btn" href="${esc(h.web)}" target="_blank" rel="noopener">${ico("globe")}${t("Website")}</a>` : "";
const mins = m => Math.max(1, Math.round(m));
function routeBox(h){
  if (!state.loc) return "";
  const r = state.route && state.route.to === h.name ? state.route : null;
  if (!r) return `<div class="btns"><button class="btn primary" id="rte">${ico("route")}${t("Show route")}</button></div>`;
  if (r.loading) return `<div class="routebox"><b class="loading">${t("Finding the driving route…")}</b></div>`;
  if (r.fallback) return `<div class="routebox"><span>${t("The road route couldn't be loaded, so this is the straight line: {0} km.", km(r.km))}</span>
    <a class="btn" href="${gdir(h)}" target="_blank" rel="noopener">${ico("nav")}${t("Live traffic in Google Maps")}</a></div>`;
  if (r.live) return `<div class="routebox"><b>${t("{0} km · {1} min in current traffic", km(r.km), mins(r.min))}</b>
    <span class="live ${r.delay >= 1 ? "slow" : ""}">${r.delay >= 1 ? t("Includes about {0} min of traffic delay.", mins(r.delay)) : t("No traffic delay right now.")}</span>
    <span>${t("Live traffic and route by TomTom; your start point is sent to TomTom.")}</span>
    <a class="btn" href="${gdir(h)}" target="_blank" rel="noopener">${ico("nav")}${t("Directions")}</a></div>`;
  return `<div class="routebox"><b>${t("{0} km · about {1} min by car", km(r.km), mins(r.min))}</b>
    <span>${t("Estimated without live traffic. Route by OSRM on OpenStreetMap data; your start point is sent to that routing service.")}</span>
    <a class="btn" href="${gdir(h)}" target="_blank" rel="noopener">${ico("nav")}${t("Live traffic in Google Maps")}</a></div>`;
}
function renderCard(){
  const el = $("#card"), s = state.sel;
  routeChip();
  if (!s) {
    const st = stats();
    el.innerHTML = `<div class="meta">${t("How to use")}</div><h2>${t("Tap a hospital or a governorate")}</h2>
      <p class="meta">${t("Governorates are shaded by <b>hospitals per 100,000 residents</b>: light yellow is the baseline, and the colour gets stronger (orange, then red) where there are more hospitals per person.")}</p>
      <dl class="kv"><dt>${t("Showing")}</dt><dd>${esc(filterText())}</dd><dt>${t("Hospitals")}</dt><dd>${t("{0} of {1}", d3.sum(st, r => r.n), D.hospitals.length)}</dd>
      <dt>${t("Best served")}</dt><dd>${esc(t(st[0].g))}</dd><dt>${t("Least served")}</dt><dd>${esc(t(st[5].g))}</dd></dl>`;
    return;
  }
  if (s.type === "gov") {
    const r = byGov()[s.id], hs = D.hospitals.filter(h => h.gov === s.id && included(h));
    el.innerHTML = `<div class="meta">${t("Governorate")}</div><h2>${esc(t(s.id))}</h2>
      <span class="badge">${t("#{0} of 6 · {1}", r.rank, esc(t(TIER[r.tier])))}</span>
      <dl class="kv"><dt>${t("Population (2021 census)")}</dt><dd>${fmt(r.pop)}</dd>
      <dt>${t("Public hospitals")}</dt><dd>${r.pub}</dd><dt>${t("Private hospitals")}</dt><dd>${r.priv}</dd>
      <dt>${t("Hospitals per 100k")}</dt><dd>${f2(r.per100k)}</dd><dt>${t("Residents per hospital")}</dt><dd>${r.perHosp ? fmt(Math.round(r.perHosp)) : t("no hospital")}</dd></dl>
      ${D.govNotes[s.id] ? `<p class="meta" dir="ltr" lang="en">${esc(D.govNotes[s.id])}</p>` : ""}
      <div class="meta hlist" style="margin-top:8px">${hs.map(h => `<div>${pinIcon(h.sector)} ${esc(nm(h))}</div>`).join("") || t("No hospitals with the current filters.")}</div>
      <div class="note">${t("Counts follow the filters above ({0}).", esc(filterText()))}</div>`;
    return;
  }
  const isC = s.type === "c", h = findFac(s.type, s.id), coord = `${h.lat.toFixed(5)}, ${h.lon.toFixed(5)}`;
  el.innerHTML = `<div class="sheetbar"><button class="grab" id="sheetTog" aria-label="${esc(t("Show more or less"))}"></button><button class="xbtn" id="sheetX" aria-label="${esc(t("Close"))}">×</button></div>
    <div>${pinIcon(isC ? (h.sector === "public" ? "centre" : "clinic") : h.sector)} <span class="badge" style="margin-top:0">${esc(typeLabel(h, isC))}</span></div>
    <h2 style="margin-top:6px">${esc(nm(h))}</h2>${alt(h)}
    <div class="btns acts">${callBtn(h, 1)}<a class="btn${h.phone ? "" : " primary"}" href="${gdir(h)}" target="_blank" rel="noopener">${ico("nav")}${t("Directions")}</a>
    ${webBtn(h)}<button class="btn" id="shr">${ico("share")}<span>${t("Share")}</span></button></div>
    ${routeBox(h)}
    <dl class="kv"><dt>${t("Governorate")}</dt><dd>${esc(t(h.gov))}</dd>${h.area ? `<dt>${t("Area")}</dt><dd>${esc(t(h.area))}</dd>` : ""}
    ${h.ins && h.ins.length ? `<dt>${t("Insurance lists")}</dt><dd dir="ltr">${esc(h.ins.join(", "))}</dd>` : ""}
    ${state.loc ? `<dt>${t("Distance")}</dt><dd>${t("{0} km from you (straight line)", km(dist(state.loc, h)))}</dd>` : ""}</dl>
    ${h.note ? `<p class="meta" dir="ltr" lang="en">${esc(h.note)}</p>` : ""}
    ${staffBox(h)}
    <details class="staff"><summary>${t("More details")}</summary>
    <dl class="kv"><dt>${t("Coordinates")}</dt><dd dir="ltr">${coord}</dd>${h.plus ? `<dt>${t("Plus code")}</dt><dd dir="ltr">${esc(h.plus)}</dd>` : ""}
    <dt>${t("Source")}</dt><dd dir="ltr" lang="en">${esc(h.src || "—")}</dd></dl>
    <div class="btns" style="margin-bottom:10px"><a class="btn" href="${gmaps(h)}" target="_blank" rel="noopener">${ico("mapi")}${t("Open in Google Maps")}</a>
    <button class="btn" id="cpy">${ico("copy")}<span>${t("Copy coordinates")}</span></button></div></details>`;
  $("#cpy").onclick = async e => { const sp = e.currentTarget.querySelector("span"); try { await navigator.clipboard.writeText(coord); sp.textContent = t("Copied ✓"); } catch { sp.textContent = coord; } };
  $("#shr").onclick = e => shareLink("#" + new URLSearchParams([[isC ? "c" : "h", h.name]]).toString(), e.currentTarget.querySelector("span"));
  if ($("#rte")) $("#rte").onclick = () => { el.classList.remove("open"); el.scrollTop = 0; routeTo(s.type, h.name); };
  bindStaff();
  $("#sheetTog").onclick = () => el.classList.toggle("open");
  $("#sheetX").onclick = () => select(null);
  let y0 = null; const bar = el.querySelector(".sheetbar");
  bar.ontouchstart = e => { y0 = e.touches[0].clientY; };
  bar.ontouchend = e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; if (dy < -30) el.classList.add("open"); else if (dy > 30) { if (el.classList.contains("open")) el.classList.remove("open"); else select(null); } };
  el.querySelectorAll("details.staff").forEach(d => d.addEventListener("toggle", () => { if (d.open) el.classList.add("open"); }));
}
function renderLegend(){
  $("#legend").innerHTML = `<span class="it"><b style="color:var(--ink)">${t("Map key")}</b></span>
     <span class="it">${t("Hospitals per 100,000 residents: fewer")} <span class="sw" style="background:var(--t1)"></span><span class="sw" style="background:var(--t2)"></span><span class="sw" style="background:var(--t3)"></span> ${t("more")}</span>
     <span class="it">${pinIcon("public")} ${t("Public hospital")}</span><span class="it">${pinIcon("private")} ${t("Private hospital")}</span>
     <span class="it">${t("small pin = specialized hospital")}</span>
     ${state.clinics ? `<span class="it">${pinIcon("centre")} ${t("Public outpatient centre")}</span><span class="it">${pinIcon("clinic")} ${t("Private clinic (sample)")}</span><span class="it">${t("(clinics & centres are not counted)")}</span>` : ""}
     ${state.loc ? `<span class="it"><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="#fff" stroke="#0b0b0b" stroke-width="2.5"/></svg>${t("You")}</span>` : ""}
     ${state.route && state.route.geo ? `<span class="it"><svg width="22" height="8" aria-hidden="true"><path d="M1 4h20" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/></svg>${t("Driving route")}</span>` : ""}
     ${state.acc ? accLegend() : ""}
     ${state.rings ? `<span class="it">${t("Distance to nearest hospital (straight line):")} <span class="sw" style="background:rgba(43,29,14,.38)"></span>${t("1 km")} <span class="sw" style="background:rgba(43,29,14,.22)"></span>${t("3 km")} <span class="sw" style="background:rgba(43,29,14,.10)"></span>${t("5 km")}</span>` : ""}`;
}

/* ---------- location ---------- */
function dist(a, b){
  const R = 6371, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
const km = d => d < 0.5 ? "< 0.5" : d < 10 ? d.toFixed(1) : Math.round(d);
function locText(){
  const l = state.loc; if (!l) return;
  const label = l.kind === "area" ? t(l.name) + " " + t("(approximate)") : t(l.kind === "gps" ? "your current location" : "point picked on the map");
  const outside = l.lat < 28.5 || l.lat > 30.15 || l.lon < 46.5 || l.lon > 48.6;
  $("#locMsg").innerHTML = t("Location: {0}", esc(label)) + (outside ? ` <span class="meta">${t("(this looks outside Kuwait, so distances will be large)")}</span>` : "");
  $("#goNear").hidden = false;
}
function setLoc(lat, lon, kind, name){
  state.loc = {lat, lon, kind, name};
  clearRoute(); locText();
  if (mapInit) { drawYou(); restyle(); renderLegend(); renderCard(); }
  renderResults();
}
function toResults(){ if (state.view === "find" && state.loc && state.prob) setTimeout(() => $("#results").scrollIntoView({behavior: calm ? "auto" : "smooth", block: "start"}), 90); }
// location messages go to the Find care step and to the Emergency tab; an error never hides a location that is already set
function locNote(msg, err){
  const m = $("#locMsg");
  if (err && state.loc) { locText(); m.insertAdjacentHTML("beforeend", `<div class="locerr">${esc(msg)}</div>`); }
  else { m.textContent = msg; m.classList.toggle("locerr", !!err); }
  const x = $("#sosMsg"); if (x) { x.textContent = msg; x.classList.toggle("locerr", !!err); x.classList.toggle("loading", !err); }
}
$("#gps").onclick = () => {
  if (!navigator.geolocation) { locNote(t("Location isn't available in this browser. Choose your area instead."), true); return; }
  locNote(t("Finding your location…"));
  const ok = p => { $("#area").value = ""; $("#locMsg").classList.remove("locerr"); save(); setLoc(p.coords.latitude, p.coords.longitude, "gps"); toResults(); };
  const fail = e => locNote(t("Couldn't get your location{0}. Choose your area or tap the map instead.", e.code === 1 ? t(" (permission was not given)") : ""), true);
  // GPS can time out indoors: if the precise fix fails for any reason but a refusal, try once more with the quicker network location
  navigator.geolocation.getCurrentPosition(ok,
    e => e.code === 1 ? fail(e) : navigator.geolocation.getCurrentPosition(ok, fail, {enableHighAccuracy: false, timeout: 15000, maximumAge: 300000}),
    {enableHighAccuracy: true, timeout: 10000, maximumAge: 60000});
};
function fillAreas(){
  const sel = $("#area"), keep = sel.value;
  sel.innerHTML = `<option value="">${t("Choose…")}</option>` + GOVS.map(g => {
    const as = D.areas.filter(a => a.gov === g);
    return as.length ? `<optgroup label="${esc(t(g))}">${as.map(a => `<option value="${esc(a.name)}">${esc(t(a.name))}</option>`).join("")}</optgroup>` : "";
  }).join("");
  sel.value = keep;
}
$("#area").onchange = () => { const a = D.areas.find(x => x.name === $("#area").value); if (a) { $("#locMsg").classList.remove("locerr"); setLoc(a.lat, a.lon, "area", a.name); } save(); toResults(); };
$("#pickMap").onclick = () => { state.picking = true; show("map"); $("#pickbar").hidden = false; };
function stopPick(){ state.picking = false; $("#pickbar").hidden = true; }
$("#pickCancel").onclick = e => { e.stopPropagation(); stopPick(); show("find"); };
function pickAt(e){
  const p = d3.pointer(e, root.node()), ll = proj.invert(p);
  stopPick(); $("#area").value = ""; save();
  setLoc(ll[1], ll[0], "pick");
  show("find");
  $("#results").scrollIntoView({behavior: "smooth", block: "start"});
}
function nearestER(){
  if (!state.loc) return null;
  return D.hospitals.filter(h => h.er && !h.restricted).map(h => ({h, d: dist(state.loc, h)})).sort((a, b) => a.d - b.d)[0];
}
$("#goNear").onclick = () => { const n = nearestER(); if (n) routeTo("h", n.h.name); };

/* ---------- find care ---------- */
function fillProbs(){
  $("#prob").innerHTML = `<option value="">${t("Choose…")}</option>` + PROBLEMS.map(p => `<option value="${p.id}">${esc(t(p.label))}</option>`).join("");
  $("#prob").value = state.prob;
}
$("#prob").onchange = e => { state.prob = e.target.value; document.body.classList.toggle("emergency", state.prob === "emergency"); save(); renderResults(); toResults(); };
$$("[data-pref]").forEach(b => b.onclick = () => { state.pref = b.dataset.pref; $$("[data-pref]").forEach(x => x.setAttribute("aria-pressed", x === b)); save(); renderResults(); });
function resCard(f, badges){
  const isC = f.type === "clinic", ty = isC ? "c" : "h";
  return `<div class="res"><div class="rt">${pinIcon(isC ? (f.sector === "public" ? "centre" : "clinic") : f.sector)}<b>${esc(nm(f))}</b><span class="km">${km(f.d)} ${t("km")}</span></div>
    ${alt(f)}
    <div class="meta">${esc(typeLabel(f, isC))} · ${esc(f.area ? t(f.area) : "")}${f.area ? (lang === "ar" ? "، " : ", ") : ""}${esc(t(f.gov))}</div>
    ${badges.map(b => `<span class="badge ${b[1] || ""}">${esc(t(b[0]))}</span>`).join("")}
    ${f.findNote ? `<div class="meta" style="margin-top:6px" dir="ltr" lang="en">${esc(f.findNote)}</div>` : ""}
    <div class="btns">${callBtn(f, 1)}<a class="btn${f.phone ? "" : " primary"}" href="${gdir(f)}" target="_blank" rel="noopener">${ico("nav")}${t("Directions")}</a>
    <button class="btn" data-show="${ty}|${esc(f.name)}">${ico("pin")}${t("Show on map")}</button></div></div>`;
}
function head(a, sub){ return `<div class="sechead"><b>${esc(t(a))}</b>${sub ? `<span>${esc(t(sub))}</span>` : ""}</div>`; }
function badgesFor(f, ctx){
  const b = [];
  if (f.type === "clinic") b.push([f.sector === "public" ? "Outpatient centre" : "Clinic (sample list)"]);
  if (f.sector === "public" && (f.kind === "specialized" || f.kind === "centre")) b.push(["Referral needed", "ref"]);
  if (f.er) b.push(["24-hour emergency", "er"]);
  if (ctx === "confirm") b.push(["Call to confirm they treat this"]);
  if (ctx === "erconfirm" && !f.er) b.push(["Call to confirm emergency service"]);
  if (ctx === "dept") b.push(["Lists a department for this on its website"]);
  (f.ins || []).forEach(i => b.push([i + " list", "ins"]));
  return b;
}
function renderResults(){
  if (state.view === "sos") renderSos();
  const el = $("#results");
  if (!state.loc && !state.prob) { el.innerHTML = ""; return; }
  if (!state.loc) { el.innerHTML = `<div class="card meta">${t("Now set your location (step 1) to see the nearest places.")}</div>`; return; }
  if (!state.prob) { el.innerHTML = `<div class="card meta">${t("Now choose what you need help with (step 2).")}</div>`; return; }
  const P = PROBLEMS.find(p => p.id === state.prob);
  const all = FAC.filter(f => !f.restricted).map(f => ({...f, d: dist(state.loc, f)})).sort((a, b) => a.d - b.d);
  const match = f => (f.tags || []).some(x => (P.tags || []).includes(x));
  let h = `<div class="reshead"><h2>${t("Suggested places")}</h2><button class="btn" id="shareRes">${ico("share")}<span>${t("Share this search")}</span></button></div>`;
  if (P.emergency) {
    h += `<div class="alert">${t("<b>Call <a href=\"tel:112\">112</a> now.</b> If you can travel safely, these are the nearest hospitals with emergency departments. (Shown for both public and private, because it's an emergency.)")}</div>`;
    h += all.filter(f => f.type === "hospital" && f.kind === "general").slice(0, 4).map(f => resCard(f, badgesFor(f, "erconfirm"))).join("");
  } else {
    const pubOK = state.pref !== "private", privOK = state.pref !== "public";
    if (pubOK) {
      h += `<h3>${t("Public care")}</h3>`;
      const q = encodeURIComponent("primary health care center");
      h += `<div class="res hc"><div class="rt"><b>${t("Your nearest public health centre")}</b></div>${lang === "ar" ? "" : `<div class="ar2" dir="rtl" lang="ar">مركز الرعاية الصحية الأولية (المستوصف)</div>`}
        <div class="meta">${t("Start here for most problems. Your health centre can treat you or refer you to a hospital or specialist centre. Kuwait has over 100 health centres, so they aren't on our map; this button searches Google Maps near you.")}</div>
        <div class="btns"><a class="btn primary" href="https://www.google.com/maps/search/${q}/@${state.loc.lat},${state.loc.lon},14z" target="_blank" rel="noopener">${ico("search")}${t("Find nearest health centre")}</a></div></div>`;
      if (P.id !== "general") {
        const sp = all.filter(f => f.sector === "public" && (f.kind === "specialized" || f.kind === "centre") && match(f));
        h += head("Specialist hospitals and centres for this problem", "Public specialist hospitals and centres need a referral from your health centre or a general hospital.");
        h += sp.length ? sp.map(f => resCard(f, badgesFor(f))).join("") : `<p class="meta">${t("No public specialist centre for this in our list. Your health centre or a general hospital will advise you.")}</p>`;
      }
      h += head("Nearest public general hospitals", "For emergencies, and for referrals to specialists.");
      h += all.filter(f => f.sector === "public" && f.kind === "general").slice(0, 2).map(f => resCard(f, badgesFor(f))).join("");
    }
    if (privOK) {
      h += `<h3>${t("Private care")}</h3>`;
      const pm = all.filter(f => f.sector === "private" && match(f) && insOK(f)).slice(0, 3);
      if (state.ins) h += `<p class="meta">${t("Showing only private places on the {0} general network list. Cover depends on your policy.", state.ins)}</p>`;
      if (pm.length) h += head(P.id === "general" ? "Nearest private clinics" : "Private places for this problem") + pm.map(f => resCard(f, badgesFor(f, f.deptTags && f.type === "hospital" ? "dept" : undefined))).join("");
      const shown = new Set(pm.map(f => f.name));
      h += head("Nearest private hospitals", "Most private hospitals have many departments. Call to check before you go.");
      h += all.filter(f => f.sector === "private" && f.type === "hospital" && !shown.has(f.name) && insOK(f)).slice(0, 3).map(f => resCard(f, badgesFor(f, "confirm"))).join("");
    }
  }
  el.innerHTML = h;
  el.querySelectorAll(".res, .alert").forEach((n, i) => n.style.setProperty("--i", Math.min(i, 10)));
  $("#shareRes").onclick = e => { const p = new URLSearchParams(); if ($("#area").value) p.set("area", $("#area").value); p.set("prob", state.prob); if (state.pref !== "either") p.set("pref", state.pref); if (state.ins) p.set("ins", state.ins); shareLink("#" + p.toString(), e.currentTarget.querySelector("span")); };
  el.querySelectorAll("[data-show]").forEach(b => b.onclick = () => { const [type, name] = b.dataset.show.split("|"); goFac(type, name); });
  el.querySelectorAll("[data-route]").forEach(b => b.onclick = () => { const [type, name] = b.dataset.route.split("|"); routeTo(type, name); });
}

/* ---------- data tab ---------- */
function countUp(scope){
  if (calm || document.hidden) return;
  scope.querySelectorAll("[data-cu]").forEach(el => {
    const v = +el.dataset.cu, f = d3.format(",." + (+el.dataset.dec || 0) + "f"), t0 = performance.now(), final = el.textContent;
    const step = now => { const p = Math.min(1, (now - t0) / 700); el.textContent = p < 1 ? f(v * (1 - Math.pow(1 - p, 3))) : final; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
function renderData(){
  renderIE();
  const st = stats(), tot = d3.sum(st, r => r.n), pop = d3.sum(st, r => r.pop), best = st[0], worst = st[5];
  const maxR = d3.max(st, r => r.per100k) || 1, barCol = {3: "var(--t3)", 2: "var(--t2)", 1: "#e3c545"};
  $("#headline").innerHTML =
    `<div class="stat"><div class="k">${t("Best served")}</div><div class="v">${esc(t(best.g))}</div><div class="d">${t("{0} hospitals per 100k residents", f2(best.per100k))}</div></div>
     <div class="stat"><div class="k">${t("Least served")}</div><div class="v">${esc(t(worst.g))}</div><div class="d">${t("{0} per 100k", f2(worst.per100k))} · ${worst.perHosp ? t("{0} residents per hospital", fmt(Math.round(worst.perHosp))) : t("no hospital")}</div></div>
     <div class="stat"><div class="k">${t("Kuwait overall")}</div><div class="v"><span data-cu="${tot / pop * 1e5}" data-dec="2">${f2(tot / pop * 1e5)}</span> ${t("per 100k")}</div><div class="d">${t("{0} hospitals", tot)} · ${esc(filterText())}</div></div>`;
  $("#rank").innerHTML = `<table><thead><tr><th>#</th><th>${t("Governorate")}</th><th>${t("Population")}</th><th>${t("Public")}</th><th>${t("Private")}</th><th>${t("Total")}</th><th>${t("Per 100k")}</th><th>${t("Residents / hospital")}</th></tr></thead><tbody>
    ${st.map(r => `<tr><td>${r.rank}</td><td><span class="sw" style="background:var(--t${r.tier});vertical-align:-2px"></span> ${esc(t(r.g))} <span class="tier">${esc(t(TIER[r.tier]))}</span></td>
    <td data-cu="${r.pop}">${fmt(r.pop)}</td><td>${r.pub}</td><td>${r.priv}</td><td>${r.n}</td><td><span class="pbar"><i style="--w:${(r.per100k / maxR * 100).toFixed(1)}%;background:${barCol[r.tier]}"></i></span><span data-cu="${r.per100k}" data-dec="2">${f2(r.per100k)}</span></td><td>${r.perHosp ? fmt(Math.round(r.perHosp)) : "—"}</td></tr>`).join("")}
    </tbody></table><p class="note">${t("Showing {0}. Ranked by hospitals per 100,000 residents (higher = better served). Top two = best served, bottom two = least served. Population: {1}.", esc(filterText()), esc(D.popSource))}</p>`;
  renderAccess();
  countUp($("#v-data"));
  const fEn = (state.sector === "all" ? "public + private" : state.sector) + " hospitals" + (state.spec ? ", including specialized hospitals" : ", general hospitals only");
  $("#proj").innerHTML = enOnly() + D.projectHTML.replaceAll("{{FILTER}}", esc(fEn))
    .replaceAll("{{BEST}}", esc(st[0].g + " and " + st[1].g)).replaceAll("{{LEAST}}", esc(st[5].g + " and " + st[4].g)).replaceAll("{{WORST}}", esc(st[5].g));
  $("#list").innerHTML = `<h2>${t("All hospitals by governorate")}</h2>` + GOVS.map(g => {
    const hs = D.hospitals.filter(h => h.gov === g).sort((a, b) => a.sector.localeCompare(b.sector) || a.name.localeCompare(b.name));
    return `<details class="gfold"><summary class="ghead">${esc(t(g))} <span>${t("{0} public · {1} private", hs.filter(h => h.sector === "public").length, hs.filter(h => h.sector === "private").length)}</span></summary>` +
      hs.map(h => `<div class="hrow" data-n="${esc(h.name)}">${pinIcon(h.sector)}<span class="nm">${esc(nm(h))}</span><span class="kd">${t(h.kind === "specialized" ? "specialized" : "general")}</span></div>`).join("") + "</details>";
  }).join("") + `<details class="gfold"><summary class="ghead">${t("Clinics & centres (not counted in the ranking)")} <span>${D.clinics.length}</span></summary>` +
    D.clinics.map(c => `<div class="hrow" data-c="${esc(c.name)}">${pinIcon(c.sector === "public" ? "centre" : "clinic")}<span class="nm">${esc(nm(c))}</span><span class="kd">${t(c.sector === "public" ? "public centre" : "private clinic")} · ${esc(t(c.gov))}</span></div>`).join("") + "</details>";
  $$("#list .hrow").forEach(r => r.onclick = () => goFac(r.dataset.c ? "c" : "h", r.dataset.c || r.dataset.n));
}
const enOnly = () => lang === "ar" ? `<p class="note" dir="rtl">${t("This section is available in English only.")}</p>` : "";
function renderAbout(){ const ar = lang === "ar" && D.aboutHTML_ar, el = $("#about"); el.dir = ar ? "rtl" : "ltr"; el.lang = ar ? "ar" : "en"; el.innerHTML = ar ? D.aboutHTML_ar : enOnly() + D.aboutHTML; }

/* ---------- controls ---------- */
function syncControls(){
  $$("[data-sector]").forEach(b => b.setAttribute("aria-pressed", b.dataset.sector === state.sector));
  $$(".tSpec").forEach(b => b.setAttribute("aria-pressed", state.spec));
  $("#tRings").setAttribute("aria-pressed", state.rings);
  $("#tClin").setAttribute("aria-pressed", state.clinics);
  $("#tStreets").setAttribute("aria-pressed", state.streets);
  $("#tAcc").setAttribute("aria-pressed", state.acc);
}
function refresh(){
  if (state.sel && state.sel.type === "h" && !included(findFac("h", state.sel.id))) state.sel = null;
  if (state.sel && state.sel.type === "c" && !state.clinics) state.sel = null;
  if (mapInit) drawMap();
  if (state.view === "data") renderData();
}
function toggle(k){ state[k] = !state[k]; syncControls(); refresh(); }
$$("[data-sector]").forEach(b => b.onclick = () => { state.sector = b.dataset.sector; syncControls(); refresh(); });
$$(".tSpec").forEach(b => b.onclick = () => toggle("spec"));
$("#tRings").onclick = () => toggle("rings");
$("#tClin").onclick = () => toggle("clinics");
$("#tStreets").onclick = () => toggle("streets");
$("#tAcc").onclick = () => toggle("acc");

/* ---------- go to a place, share, search ---------- */
function goFac(type, name, nofit){
  const f = findFac(type, name); if (!f) return;
  if (state.picking) stopPick();
  if (type === "c" && !state.clinics) toggle("clinics");
  if (type === "h" && !included(f)) { state.sector = "all"; state.spec = true; syncControls(); refresh(); }
  show("map"); select({type, id: name}, nofit);
}
function shareLink(hash, label){
  const url = location.origin + location.pathname + hash, old = label.textContent;
  const done = x => { label.textContent = x; setTimeout(() => { label.textContent = old; }, 1800); };
  if (navigator.share) navigator.share({title: t("Kuwait Hospital Finder"), url}).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => done(t("Link copied ✓")), () => prompt(t("Copy this link:"), url));
  else prompt(t("Copy this link:"), url);
}
$$(".qwrap").forEach(w => {
  const inp = w.querySelector("input"), out = w.querySelector(".qres");
  inp.oninput = () => {
    const raw = inp.value.trim(), q = raw.toLowerCase();
    if (q.length < 2) { out.hidden = true; return; }
    const m = FAC.filter(x => x.name.toLowerCase().includes(q) || (x.ar || "").includes(raw) || (x.area || "").toLowerCase().includes(q)).slice(0, 8);
    out.innerHTML = m.length ? m.map(x => { const isC = x.type === "clinic";
      return `<button data-t2="${isC ? "c" : "h"}" data-n="${esc(x.name)}">${pinIcon(isC ? (x.sector === "public" ? "centre" : "clinic") : x.sector)}<span>${esc(nm(x))}</span><small>${esc(t(x.gov))}</small></button>`; }).join("")
      : "";
    const sm = staffMatches(q, m);
    out.innerHTML += sm.map(x => `<button data-t2="h" data-n="${esc(x.f.name)}" data-k="${x.kind}" data-dq="${esc(x.label)}">${ico(x.kind === "doc" ? "person" : "dept")}<span>${esc(x.label)}${x.sub ? ` <small>${esc(x.sub)}</small>` : ""}</span><small>${esc(nm(x.f))}</small></button>`).join("");
    if (!m.length && !sm.length) out.innerHTML = `<div class="meta" style="padding:10px 12px">${t("No hospital or clinic with that name in our list.")}</div>`;
    out.hidden = false;
    out.querySelectorAll("button").forEach(b => b.onclick = () => { out.hidden = true; inp.value = ""; if (b.dataset.k === "doc") state.docQ = b.dataset.dq; if (b.dataset.k === "dept") state.openDept = true; goFac(b.dataset.t2, b.dataset.n); });
  };
  inp.onkeydown = e => { if (e.key === "Escape") out.hidden = true; if (e.key === "Enter") { const b = out.querySelector("button"); if (b && !out.hidden) b.click(); } };
  document.addEventListener("click", e => { if (!w.contains(e.target)) out.hidden = true; });
});

/* ---------- theme, language, remembered choices ---------- */
function save(){ try { localStorage.setItem("khf-choices", JSON.stringify({area: $("#area").value, prob: state.prob, pref: state.pref, ins: state.ins})); } catch (e) {} }
const themeBtn = $("#theme"), langBtn = $("#langBtn");
function setTheme(x, keep){
  document.documentElement.dataset.theme = x;
  themeBtn.innerHTML = ico(x === "dark" ? "sun" : "moon");
  themeBtn.title = t(x === "dark" ? "Light mode" : "Dark mode");
  if (keep) { try { localStorage.setItem("khf-theme", x); } catch (e) {} }
}
themeBtn.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
function applyStatic(){
  $$("[data-t]").forEach(el => { if (!el.dataset.t) el.dataset.t = el.textContent.trim(); el.textContent = t(el.dataset.t); });
  $$("[data-th]").forEach(el => { if (!el.dataset.th) el.dataset.th = el.innerHTML.trim(); el.innerHTML = t(el.dataset.th); });
  $$("[data-tp]").forEach(el => { if (!el.dataset.tp) el.dataset.tp = el.placeholder; el.placeholder = t(el.dataset.tp); el.setAttribute("aria-label", t(el.dataset.tp)); });
  $("#sub").textContent = lang === "ar" ? "Kuwait Hospital Finder" : "دليل المستشفيات في الكويت";
  document.title = t("Kuwait Hospital Finder") + " · IE300 G13";
}
function setLang(l, keep){
  lang = l === "ar" ? "ar" : "en";
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  langBtn.textContent = lang === "ar" ? "EN" : "ع"; langBtn.title = t("Switch language");
  if (keep) { try { localStorage.setItem("khf-lang", lang); } catch (e) {} }
  applyStatic(); fillAreas(); fillProbs(); locText(); renderResults(); renderAbout();
  setTheme(document.documentElement.dataset.theme || "light");
  if (mapInit) drawMap();
  if (state.view === "data") renderData();
  if (state.view === "sos") renderSos();
  $("#ins").value = state.ins;
}
langBtn.onclick = () => setLang(lang === "ar" ? "en" : "ar", true);
function restore(){
  const hp = new URLSearchParams(location.hash.slice(1));
  let c = null;
  if (hp.has("area") || hp.has("prob")) c = {area: hp.get("area"), prob: hp.get("prob"), pref: hp.get("pref") || "either", ins: hp.get("ins") || ""};
  else { try { c = JSON.parse(localStorage.getItem("khf-choices")); } catch (e) {} }
  if (c) {
    if (["GlobeMed","WAPMED"].includes(c.ins)) { state.ins = c.ins; $("#ins").value = c.ins; }
    if (["public","private","either"].includes(c.pref)) { state.pref = c.pref; $$("[data-pref]").forEach(x => x.setAttribute("aria-pressed", x.dataset.pref === c.pref)); }
    if (PROBLEMS.some(p => p.id === c.prob)) { state.prob = c.prob; $("#prob").value = c.prob; document.body.classList.toggle("emergency", c.prob === "emergency"); }
    const a = D.areas.find(x => x.name === c.area);
    if (a) { $("#area").value = a.name; setLoc(a.lat, a.lon, "area", a.name); } else renderResults();
  }
  if (hp.get("h")) goFac("h", hp.get("h")); else if (hp.get("c")) goFac("c", hp.get("c"));
  else if (c && state.view !== "find") show("find");
}

/* ---------- insurance network filter ---------- */
const insOK = f => !state.ins || (f.ins || []).includes(state.ins);
$("#ins").onchange = e => { state.ins = e.target.value; save(); renderResults(); };

/* ---------- drive-time accessibility (computed by tools/drive-time.js) ---------- */
const ACC = (D.access && D.access.areas) || [];
const accCol = m => m <= 10 ? "#1baf7a" : m <= 20 ? "#e3c545" : m <= 30 ? "#f08a24" : "#c62828";
const gAcc = root.insert("g", () => gLab.node());
function drawAccess(){
  const c = gAcc.selectAll("circle").data(state.acc ? ACC : [], d => d.gov + d.name).join("circle").attr("class", "accdot").attr("r", 5.5)
    .attr("fill", d => accCol(d.minER))
    .on("mousemove", (e, d) => tip(e, t("{0}: {1} min to a public emergency hospital, {2} min to any hospital", nm(d), mins(d.minER), mins(d.min))))
    .on("mouseleave", hideTip)
    .on("click", (e, d) => { e.stopPropagation(); if (state.picking) return pickAt(e); tip(e, t("{0}: {1} min to a public emergency hospital, {2} min to any hospital", nm(d), mins(d.minER), mins(d.min))); });
  c.each(function(d){ const p = proj([d.lon, d.lat]); this.dataset.x = p[0]; this.dataset.y = p[1]; });
}
const accLegend = () => `<span class="it">${t("Drive to nearest public emergency hospital:")} ${[[5, "≤10"], [15, "≤20"], [25, "≤30"], [40, ">30"]].map(x => `<span class="sw dot" style="background:${accCol(x[0])}"></span>${x[1]}`).join(" ")} ${t("min")}</span>`;
function renderAccess(){
  const el = $("#access"); if (!el) return;
  if (!ACC.length) { el.hidden = true; return; }
  const row = (g, a) => ({g, n: a.length, any: d3.median(a, p => p.min), er: d3.median(a, p => p.minER),
    in15: a.filter(p => p.minER <= 15).length / a.length, far: a.slice().sort((x, y) => y.minER - x.minER)[0]});
  const rows = GOVS.map(g => row(g, ACC.filter(p => p.gov === g))).filter(r => r.n).sort((a, b) => a.er - b.er), all = row("Kuwait overall", ACC);
  const maxE = d3.max(rows, r => r.er) || 1, f1 = d3.format(".1f"), pc = d3.format(".0%");
  const tr = (r, i) => `<tr${i == null ? ' class="totrow"' : ""}><td>${i == null ? "" : i + 1}</td><td>${esc(t(r.g))}</td><td>${r.n}</td><td>${f1(r.any)}</td>
    <td><span class="pbar"><i style="--w:${(r.er / maxE * 100).toFixed(1)}%;background:${accCol(r.er)}"></i></span>${f1(r.er)}</td><td>${pc(r.in15)}</td>
    <td>${esc(nm(r.far))} <span class="tier">${mins(r.far.minER)} ${t("min")}</span></td></tr>`;
  el.innerHTML = `<h2>${t("Driving time to the nearest hospital")}</h2>
    <p class="meta">${t("Median driving time, in minutes without traffic, from {0} named residential areas to the nearest hospital. Lower is better.", ACC.length)}</p>
    <table><thead><tr><th>#</th><th>${t("Governorate")}</th><th>${t("Areas")}</th><th>${t("To any hospital")}</th><th>${t("To a public emergency hospital")}</th><th>${t("Areas within 15 min")}</th><th>${t("Farthest area")}</th></tr></thead>
    <tbody>${rows.map(tr).join("")}${tr(all, null)}</tbody></table>
    <p class="note">${t("Ranked by driving time to the nearest public general hospital with a 24-hour emergency department. Times are free-flow estimates from OSRM on OpenStreetMap roads ({0}); real trips at busy hours take longer. Areas are not weighted by population. Turn on \"Drive time\" on the Map tab to see every area.", esc(D.access.date))}</p>`;
}

/* ---------- emergency tab: quick actions + a personal card kept only on this device ---------- */
const CARD_KEY = "khf-card", BLOOD = ["", "A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"];
const getCard = () => { try { return JSON.parse(localStorage.getItem(CARD_KEY)) || null; } catch (e) { return null; } };
let cardEdit = false;
function renderSos(){
  const n = nearestER();
  $("#sosNear").innerHTML = n
    ? `<div class="res"><div class="rt">${pinIcon(n.h.sector)}<b>${esc(nm(n.h))}</b><span class="km">${km(n.d)} ${t("km")}</span></div>
        <div class="meta">${t("Nearest hospital with a 24-hour emergency department")}</div>
        <div class="btns"><button class="btn primary" id="sosRoute">${ico("route")}${t("Show route")}</button>
        <a class="btn" href="${gdir(n.h)}" target="_blank" rel="noopener">${ico("nav")}${t("Directions")}</a>${callBtn(n.h)}</div></div>`
    : `<p class="meta">${t("Set your location to see the nearest emergency hospital.")}</p>
       <div class="btns"><button class="btn primary" id="sosLoc">${ico("locate")}${t("Use my location")}</button></div><div id="sosMsg" class="meta" role="status" style="margin-top:8px"></div>`;
  if ($("#sosRoute")) $("#sosRoute").onclick = () => routeTo("h", n.h.name);
  if ($("#sosLoc")) $("#sosLoc").onclick = () => $("#gps").click();
  const c = getCard(), el = $("#mycard");
  const priv = `<p class="note privnote">${ico("pin")}${t("Saved only in this browser on your device. Never sent to this website or to anyone else.")}</p>`;
  if (c && !cardEdit) {
    const tel = (c.cphone || "").replace(/[^\d+]/g, "");
    const kv = [["Name", c.name], ["Blood group", c.blood], ["Allergies and conditions", c.allergy], ["Medicines", c.meds], ["Emergency contact", [c.cname, c.cphone].filter(Boolean).join(" · ")]].filter(x => x[1]);
    el.innerHTML = `<h2>${t("My emergency card")}</h2><dl class="kv">${kv.map(x => `<dt>${t(x[0])}</dt><dd dir="auto">${esc(x[1])}</dd>`).join("")}</dl>
      <div class="btns">${tel ? `<a class="btn go" href="tel:${esc(tel)}">${ico("phone")}${t("Call my emergency contact")}</a>` : ""}
      <button class="btn" id="cardEditBtn">${t("Edit")}</button><button class="btn" id="cardDel">${t("Delete my details")}</button></div>${priv}`;
    $("#cardEditBtn").onclick = () => { cardEdit = true; renderSos(); };
    $("#cardDel").onclick = e => { const bt = e.currentTarget; if (!bt.dataset.sure) { bt.dataset.sure = 1; bt.textContent = t("Tap again to delete"); setTimeout(() => { if (bt.isConnected) { delete bt.dataset.sure; bt.textContent = t("Delete my details"); } }, 4000); return; } try { localStorage.removeItem(CARD_KEY); } catch (e) {} cardEdit = false; renderSos(); };
    return;
  }
  const v = c || {};
  const fld = (id, label, val, type) => `<label class="fld"><span>${t(label)}</span>${type === "area" ? `<textarea id="${id}" rows="2" maxlength="300">${esc(val || "")}</textarea>` : `<input id="${id}" type="${type || "text"}" maxlength="80" value="${esc(val || "")}" autocomplete="${id === "cName" ? "name" : type === "tel" ? "tel" : "off"}"${type === "tel" ? ' inputmode="tel" dir="ltr"' : ""}>`}</label>`;
  el.innerHTML = `<h2>${t("My emergency card")}</h2><p class="meta">${t("Optional. Details a helper or a doctor may need if you can't speak for yourself.")}</p>
    ${fld("cName", "Name", v.name)}
    <label class="fld"><span>${t("Blood group")}</span><select id="cBlood">${BLOOD.map(b => `<option value="${b}"${b === (v.blood || "") ? " selected" : ""}>${b || t("Not known")}</option>`).join("")}</select></label>
    ${fld("cAllergy", "Allergies and conditions", v.allergy, "area")}${fld("cMeds", "Medicines", v.meds, "area")}
    ${fld("cCname", "Emergency contact name", v.cname)}${fld("cCphone", "Emergency contact phone", v.cphone, "tel")}
    <div class="btns"><button class="btn primary" id="cardSave">${t("Save on this device")}</button>${c ? `<button class="btn" id="cardCancel">${t("Cancel")}</button>` : ""}</div>${priv}`;
  $("#cardSave").onclick = () => {
    const d = {name: $("#cName").value.trim(), blood: $("#cBlood").value, allergy: $("#cAllergy").value.trim(), meds: $("#cMeds").value.trim(), cname: $("#cCname").value.trim(), cphone: $("#cCphone").value.trim()};
    if (!Object.values(d).some(Boolean)) return;
    let saved = true; try { localStorage.setItem(CARD_KEY, JSON.stringify(d)); } catch (e) { saved = false; }
    if (!saved) { $("#cardSave").insertAdjacentHTML("afterend", `<span class="locerr">${t("Couldn't save on this device.")}</span>`); return; }
    cardEdit = false; renderSos();
    $("#mycard h2").insertAdjacentHTML("afterend", `<p class="meta okmsg" role="status">${t("Saved on this device ✓")}</p>`);
  };
  if ($("#cardCancel")) $("#cardCancel").onclick = () => { cardEdit = false; renderSos(); };
}

/* ---------- departments and doctors copied from hospital websites (src/staff.json) ---------- */
const STAFF = D.staff || {};
const DEPT_TAGS = [[/cardi|heart/i, "heart"], [/derma|skin/i, "skin"], [/dent|orthodon/i, "dental"], [/ophthal|\beye/i, "eye"],
  [/\bent\b|otolaryn|ear,? nose|otorhino|audiolog/i, "ent"], [/p(a)?ediatr|child|neonat/i, "children"], [/obstet|gyn(a)?ec|maternity/i, "pregnancy"],
  [/urolog/i, "urology"], [/nephro|kidney|dialysis/i, "kidney"], [/orthop(a)?ed/i, "bones"], [/sport/i, "sports"], [/spine|spinal/i, "spine"],
  [/physio|rehab|physical (medicine|therapy)/i, "rehab"], [/pulmo|respir|chest/i, "chest"], [/allerg/i, "allergy"], [/neuro/i, "neuro"],
  [/psych|mental/i, "mental"], [/oncolog|cancer/i, "cancer"], [/plastic|burn/i, "burns"], [/infecti/i, "infection"]];
FAC.forEach(f => {
  const s = STAFF[f.name]; if (!s || !s.depts || f.sector === "public") return;
  const tg = new Set(f.tags || []), n0 = tg.size;
  s.depts.forEach(d => DEPT_TAGS.forEach(([re, tag]) => { if (re.test(d)) tg.add(tag); }));
  if (tg.size > n0) { f.tags = [...tg]; f.deptTags = true; }
});
function staffBox(h){
  const s = STAFF[h.name]; if (!s) return "";
  const src = (u, l) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t(l || "hospital's website")}</a>` : t(l || "hospital's website");
  let o = "";
  if (s.depts && s.depts.length) o += `<details class="staff" id="deptBox"><summary>${t("Departments")} <span>${s.depts.length}</span></summary>
    <div class="chips" dir="ltr" lang="en">${s.depts.map(d => `<span class="badge">${esc(d)}</span>`).join("")}</div>
    <p class="note">${t("Copied from the {0} on {1}.", src(s.deptUrl, s.deptSrc), esc(s.date))}${s.heads ? " " + t("It lists units with beds and departments that have a named head, so outpatient-only clinics may be missing.") : ""}</p></details>`;
  if (s.docs && s.docs.length) o += `<details class="staff" id="docBox"><summary>${t(s.heads ? "Heads of department" : "Doctors")} <span>${s.docs.length}${s.partial ? "+" : ""}</span></summary>
    <input class="q" id="docQ" type="search" placeholder="${esc(t("Filter by name or specialty…"))}" autocomplete="off">
    <div class="doclist" dir="ltr" lang="en">${s.docs.map(d => `<div class="doc"><b>${esc(d.n)}</b><span>${esc([d.s, d.t, d.branch].filter(Boolean).join(" · "))}</span></div>`).join("")}</div>
    <p class="note">${t("Copied from the {0} on {1}. Doctors change often, so check with the hospital before you go.", src(s.docUrl, s.docSrc), esc(s.date))}${s.heads ? " " + t("Only the heads of department are listed; the hospital has many more doctors. Names were written in English from the Arabic text.") : ""}${s.partial ? " " + t("This list may be incomplete.") : ""}</p></details>`;
  return o;
}
function bindStaff(){
  if (state.openDept && $("#deptBox")) { $("#deptBox").open = true; state.openDept = false; }
  const q = $("#docQ"); if (!q) return;
  const rows = [...$$("#docBox .doc")];
  const run = () => { const v = q.value.trim().toLowerCase(); rows.forEach(r => { r.hidden = !!v && !r.textContent.toLowerCase().includes(v); }); };
  q.oninput = run;
  if (state.docQ) { $("#docBox").open = true; q.value = state.docQ; state.docQ = ""; run(); }
}
function staffMatches(q, skip){
  const out = [];
  for (const name in STAFF) {
    const s = STAFF[name], f = FAC.find(x => x.name === name); if (!f) continue;
    const d = (s.depts || []).find(x => x.toLowerCase().includes(q));
    if (d && !skip.includes(f) && out.filter(x => x.kind === "dept").length < 5) out.push({f, kind: "dept", label: d});
    (s.docs || []).forEach(x => { if (x.n.toLowerCase().includes(q) && out.filter(y => y.kind === "doc").length < 6) out.push({f, kind: "doc", label: x.n, sub: x.s}); });
  }
  return out;
}

/* ---------- IE analysis: coverage curve, equity table, one-more-hospital scenario ---------- */
const IE = {site: null, base: null};
function ieBase(){
  if (IE.base) return IE.base;
  const cnt = d3.rollup(ACC, v => v.length, a => a.gov);
  // people per listed area = governorate population split evenly over its listed areas (an assumption, stated on screen)
  const pts = ACC.filter(a => a.minER != null).map(a => ({a, w: (D.pop[a.gov] || 0) / cnt.get(a.gov), t: a.minER}));
  // minutes = c0 + c1 * straight-line km, fitted on the measured area -> nearest emergency hospital pairs
  let sx = 0, sy = 0, sxx = 0, sxy = 0, n = 0;
  pts.forEach(p => { const h = D.hospitals.find(x => x.name === p.a.hER); if (!h) return; const k = dist(p.a, h); sx += k; sy += p.t; sxx += k * k; sxy += k * p.t; n++; });
  const c1 = n > 2 ? (n * sxy - sx * sy) / (n * sxx - sx * sx) : 1, c0 = n > 2 ? (sy - c1 * sx) / n : 4;
  return IE.base = {pts, c0, c1, W: d3.sum(pts, p => p.w)};
}
const ieTimes = site => { const B = ieBase(); return B.pts.map(p => site ? Math.min(p.t, B.c0 + B.c1 * dist(p.a, site)) : p.t); };
function ieMetrics(ts){
  const B = ieBase();
  const cov = T => d3.sum(B.pts, (p, i) => ts[i] <= T ? p.w : 0) / B.W;
  return {mean: d3.sum(B.pts, (p, i) => p.w * ts[i]) / B.W, cov, c10: cov(10), c15: cov(15), max: d3.max(ts)};
}
function ieBest(kind){
  const B = ieBase(); let best = null;
  B.pts.forEach(p => { const m = ieMetrics(ieTimes(p.a)), v = kind === "cover" ? -m.c10 : m.mean; if (!best || v < best.v) best = {v, a: p.a}; });
  return best.a;
}
function renderIE(){
  const el = $("#ie"); if (!el) return;
  if (!ACC.length) { el.hidden = true; return; }
  const B = ieBase(), t0 = ieTimes(null), m0 = ieMetrics(t0), t1 = IE.site ? ieTimes(IE.site) : null, m1 = t1 ? ieMetrics(t1) : null;
  const pc = v => Math.round(v * 100) + "%", mn = v => (Math.round(v * 10) / 10).toFixed(1), an = a => lang === "ar" && a.ar ? a.ar : a.name;
  const worst = B.pts.slice().sort((x, y) => y.t - x.t)[0];
  const ers = D.hospitals.filter(h => h.er && !h.restricted && h.sector === "public");
  // equity rows
  const govs = D.gov ? Object.keys(D.pop) : [], totPop = d3.sum(govs, g => D.pop[g]);
  const rows = govs.map(g => { const ps = B.pts.filter(p => p.a.gov === g); return {g, pop: D.pop[g], er: ers.filter(h => h.gov === g).length,
    mean: d3.mean(ps, p => p.t), c10: ps.length ? ps.filter(p => p.t <= 10).length / ps.length : 0}; }).sort((a, b) => b.mean - a.mean);
  const delta = (a, b, f, good) => `<b>${f(b)}</b> <span class="iedelta ${good ? "good" : ""}">${t("was {0}", f(a))}</span>`;
  el.innerHTML = `<h2>${t("Why this is an industrial engineering problem")}</h2>
    <p class="meta">${t("Where hospitals stand decides how long people travel in an emergency. Choosing those places is a facility location problem: keep the average trip short (p-median) and keep as many people as possible within a time limit (maximal covering).")}</p>
    <div class="headline" style="margin-top:10px">
      <div class="stat"><div class="k">${t("Within 10 minutes of a 24-hour emergency hospital")}</div><div class="v">${pc(m0.c10)}</div><div class="d">${t("of residents (estimate)")}</div></div>
      <div class="stat"><div class="k">${t("Average drive to emergency care")}</div><div class="v">${mn(m0.mean)} ${t("min")}</div><div class="d">${t("{0} public emergency hospitals", ers.length)}</div></div>
      <div class="stat"><div class="k">${t("Farthest area")}</div><div class="v">${esc(an(worst.a))}</div><div class="d">${t("{0} min to {1}", mn(worst.t), esc(worst.a.hER))}</div></div>
    </div>
    <h3>${t("How many people are reached, and how fast")}</h3>
    <div class="ielegend"><span><i class="ln base"></i>${t("Today")}</span>${m1 ? `<span><i class="ln scen"></i>${t("With one more hospital")}</span>` : ""}</div>
    <div class="iechart" id="ieChart" dir="ltr"></div>
    <h3>${t("Is access shared fairly?")}</h3>
    <div class="tablewrap"><table><thead><tr><th>${t("Governorate")}</th><th>${t("Residents")}</th><th>${t("ER hospitals")}</th><th>${t("Average drive")}</th><th>${t("Areas ≤ 10 min")}</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td>${esc(t(r.g))}</td><td>${pc(r.pop / totPop)}</td><td>${r.er}</td><td><span class="accdot" style="background:${accCol(r.mean)}"></span>${mn(r.mean)} ${t("min")}</td><td>${pc(r.c10)}</td></tr>`).join("")}</tbody></table></div>
    <h3>${t("Try it: where should one more emergency hospital go?")}</h3>
    <p class="meta">${t("Pick an area, tap a dot, or let the app search all {0} areas for the best one.", B.pts.length)}</p>
    <label class="sel"><span>${t("New hospital in")}</span><select id="ieSite"><option value="">${t("Choose…")}</option>${B.pts.map(p => p.a).sort((a, b) => an(a).localeCompare(an(b))).map(a => `<option value="${esc(a.name)}"${IE.site === a ? " selected" : ""}>${esc(an(a))} · ${esc(t(a.gov))}</option>`).join("")}</select></label>
    <div class="btns"><button class="btn primary" id="ieMed">${t("Shortest average drive")}</button><button class="btn primary" id="ieCov">${t("Most people within 10 min")}</button>${IE.site ? `<button class="btn" id="ieClr">${t("Clear")}</button>` : ""}</div>
    ${m1 ? `<dl class="kv ieres"><dt>${t("Average drive")}</dt><dd>${delta(m0.mean, m1.mean, v => mn(v) + " " + t("min"), m1.mean < m0.mean - .05)}</dd>
      <dt>${t("Residents within 10 min")}</dt><dd>${delta(m0.c10, m1.c10, pc, m1.c10 > m0.c10 + .004)}</dd>
      <dt>${t("Residents within 15 min")}</dt><dd>${delta(m0.c15, m1.c15, pc, m1.c15 > m0.c15 + .004)}</dd>
      <dt>${t("Longest drive")}</dt><dd>${delta(m0.max, m1.max, v => mn(v) + " " + t("min"), m1.max < m0.max - .05)}</dd></dl>` : ""}
    <div class="iemap" id="ieMap" dir="ltr"></div>
    <div class="legend">${[["#1baf7a", "≤ 10"], ["#e3c545", "10–20"], ["#f08a24", "20–30"], ["#c62828", "> 30"]].map(x => `<span class="it"><span class="accdot" style="background:${x[0]}"></span>${x[1]} ${t("min")}</span>`).join("")}<span class="it"><svg width="12" height="12"><rect x="1" y="1" width="10" height="10" rx="2" fill="var(--ink)"/></svg> ${t("Emergency hospital")}</span><span class="it">${t("Far areas are drawn at the edge.")}</span>${IE.site ? `<span class="it"><svg width="14" height="14"><circle cx="7" cy="7" r="5" fill="none" stroke="var(--accent)" stroke-width="3"/></svg> ${t("New hospital")}</span>` : ""}</div>
    <p class="note">${t("How it is worked out: drive times from each of {0} residential areas to the nearest emergency hospital were measured on the road network (no traffic). Each governorate's 2021 population is split evenly over its listed areas, because area populations are not published, so remote areas count for more than they should. The time to a new hospital is an estimate: {1} min plus {2} min per straight-line km, fitted on the measured trips. The two buttons optimise different goals and can pick different places.", B.pts.length, mn(B.c0), mn(B.c1))}</p>`;
  const pick = a => { IE.site = a; renderIE(); };
  $("#ieSite").onchange = e => pick(B.pts.map(p => p.a).find(a => a.name === e.target.value) || null);
  $("#ieMed").onclick = () => pick(ieBest("median"));
  $("#ieCov").onclick = () => pick(ieBest("cover"));
  if ($("#ieClr")) $("#ieClr").onclick = () => pick(null);

  /* coverage curve */
  const W = 340, H = 190, mg = {l: 34, r: 10, t: 10, b: 30}, TM = 40;
  const x = d3.scaleLinear([0, TM], [mg.l, W - mg.r]), y = d3.scaleLinear([0, 1], [H - mg.b, mg.t]);
  const sv = d3.select("#ieChart").append("svg").attr("viewBox", `0 0 ${W} ${H}`).attr("role", "img").attr("aria-label", t("How many people are reached, and how fast"));
  [0, .25, .5, .75, 1].forEach(v => { sv.append("line").attr("class", "iegrid").attr("x1", mg.l).attr("x2", W - mg.r).attr("y1", y(v)).attr("y2", y(v)); sv.append("text").attr("class", "ietick").attr("x", mg.l - 5).attr("y", y(v) + 3.5).attr("text-anchor", "end").text(Math.round(v * 100) + "%"); });
  [0, 10, 20, 30, 40].forEach(v => sv.append("text").attr("class", "ietick").attr("x", x(v)).attr("y", H - mg.b + 14).attr("text-anchor", "middle").text(v));
  sv.append("text").attr("class", "ietick").attr("x", (mg.l + W - mg.r) / 2).attr("y", H - 2).attr("text-anchor", "middle").text(t("minutes by car to the nearest emergency hospital"));
  sv.append("line").attr("class", "ieguide").attr("x1", x(10)).attr("x2", x(10)).attr("y1", mg.t).attr("y2", H - mg.b);
  const steps = d3.range(0, TM + .01, .5), line = m => d3.line().x(d => x(d)).y(d => y(m.cov(d)))(steps);
  sv.append("path").attr("class", "ieline base").attr("d", line(m0));
  if (m1) sv.append("path").attr("class", "ieline scen").attr("d", line(m1));
  const dot = (m, cls) => sv.append("circle").attr("class", "iedot " + cls).attr("cx", x(10)).attr("cy", y(m.c10)).attr("r", 4);
  dot(m0, "base"); if (m1) dot(m1, "scen");
  const tipG = sv.append("g").style("display", "none"), cross = tipG.append("line").attr("class", "ieguide").attr("y1", mg.t).attr("y2", H - mg.b);
  const tb = tipG.append("rect").attr("class", "ietipbg").attr("rx", 5).attr("height", m1 ? 44 : 30), tt1 = tipG.append("text").attr("class", "ietip"), tt2 = tipG.append("text").attr("class", "ietip"), tt3 = tipG.append("text").attr("class", "ietip");
  const move = e => { const [px] = d3.pointer(e, sv.node()), T = Math.max(0, Math.min(TM, Math.round(x.invert(px)))), w = 132, bx = Math.min(W - mg.r - w, Math.max(mg.l, x(T) + 8));
    tipG.style("display", null); cross.attr("x1", x(T)).attr("x2", x(T)); tb.attr("x", bx).attr("y", mg.t + 2).attr("width", w);
    tt1.attr("x", bx + 7).attr("y", mg.t + 15).text(t("Within {0} min", T));
    tt2.attr("x", bx + 7).attr("y", mg.t + 28).text(t("Today") + ": " + pc(m0.cov(T)));
    tt3.attr("x", bx + 7).attr("y", mg.t + 41).text(m1 ? t("With one more hospital") + ": " + pc(m1.cov(T)) : ""); };
  sv.append("rect").attr("x", mg.l).attr("y", mg.t).attr("width", W - mg.l - mg.r).attr("height", H - mg.t - mg.b).attr("fill", "transparent")
    .on("pointermove pointerdown", move).on("pointerleave", () => tipG.style("display", "none"));

  /* dot map of the areas */
  const MW = 340, MH = 300, qs = (f, q) => d3.quantile(B.pts.map(f).sort(d3.ascending), q), ex = [[qs(p => p.a.lon, .06) - .03, qs(p => p.a.lon, .94) + .03], [qs(p => p.a.lat, .06) - .03, qs(p => p.a.lat, .94) + .03]], kx = Math.cos(29.3 * Math.PI / 180);
  const sc = Math.min((MW - 30) / ((ex[0][1] - ex[0][0]) * kx), (MH - 30) / (ex[1][1] - ex[1][0]));
  const cl = (v, m) => Math.max(9, Math.min(m - 9, v)), px = a => cl(15 + (a.lon - ex[0][0]) * kx * sc, MW), py = a => cl(MH - 15 - (a.lat - ex[1][0]) * sc, MH);
  const mv = d3.select("#ieMap").append("svg").attr("viewBox", `0 0 ${MW} ${MH}`).attr("role", "img").attr("aria-label", t("Try it: where should one more emergency hospital go?"));
  const ts = t1 || t0;
  mv.selectAll("circle.a").data(B.pts).join("circle").attr("class", "a").attr("cx", p => px(p.a)).attr("cy", p => py(p.a)).attr("r", 5)
    .attr("fill", (p, i) => accCol(ts[i])).attr("stroke", "var(--surface)").attr("stroke-width", 1.5).style("cursor", "pointer")
    .on("click", (e, p) => pick(p.a)).append("title").text((p, i) => `${an(p.a)}: ${mn(ts[i])} ${t("min")}`);
  mv.selectAll("rect.e").data(ers).join("rect").attr("class", "e").attr("x", h => px(h) - 5).attr("y", h => py(h) - 5).attr("width", 10).attr("height", 10).attr("rx", 2)
    .attr("fill", "var(--ink)").attr("stroke", "var(--surface)").attr("stroke-width", 1.5).style("pointer-events", "none");
  if (IE.site) mv.append("circle").attr("cx", px(IE.site)).attr("cy", py(IE.site)).attr("r", 10).attr("fill", "none").attr("stroke", "var(--accent)").attr("stroke-width", 3.5).style("pointer-events", "none");
}

/* ---------- start ---------- */
setLang(lang);
restore();
window.addEventListener("hashchange", restore);
let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (state.view === "map" && mapInit) layout(); }, 200); });
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
