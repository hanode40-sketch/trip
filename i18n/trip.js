/* ترجمة إضافية لمسار الرحلة: نافذة رفع الروستر (المقارنة وآخر رفع واللصق) */
NWI18N.add({
  '📋 لصق من الحافظة': '📋 Paste from clipboard', 'مسح': 'Clear', '📋 نسخ عمودي الواجب والرحلة': '📋 Copy duty and trip columns', 'أو ارفع ملف بدل اللصق:': 'or upload a file instead:',
  '🔄 جاري المقارنة مع آخر رفع...': '🔄 Comparing with the last upload...', '⚠️ تعذّرت المقارنة مع آخر رفع': '⚠️ Could not compare with the last upload',
  'أول رفع لتاريخ': 'First upload for', 'ما في روستر قبله': 'no earlier roster', 'ما في أي تغيير': 'No changes', 'عن آخر رفع': 'from the last upload', 'فيه تغييرات': 'Changes',
  'رحلة تغيّر كابتنها': 'trip(s) with a changed captain', 'رحلة جديدة': 'new trip(s)', 'رحلة انشالت': 'trip(s) removed', 'التفاصيل': 'Details',
  '📌 جاري معرفة آخر روستر مرفوع...': '📌 Finding the last uploaded roster...', 'آخر روستر مرفوع:': 'Last uploaded roster:', 'لتاريخ': 'for', 'رحلة': 'trips', 'انرفع': 'uploaded',
  'بواسطة': 'by', '📌 ما لقيت روستر مرفوع خلال آخر 10 أيام': '📌 No roster uploaded in the last 10 days', 'تاريخ': 'Date', 'مرفوع له روستر قبل': 'already has a roster',
  'الحفظ بيستبدله': 'saving will replace it', 'ما انرفع له روستر للحين': 'has no roster yet', '📌 تعذّر معرفة آخر روستر مرفوع': '📌 Could not find the last uploaded roster',
  'المتصفح ما سمح بقراءة الحافظة — اضغط داخل المربع ثم Ctrl + V': "The browser didn't allow reading the clipboard — click inside the box then Ctrl + V",
  'الحافظة فاضية — ارجع للإكسل وحدد الخلايا واضغط Ctrl + C (مو زر النسخ في الشريط)، وبعدين اضغط هنا': 'The clipboard is empty — go back to Excel, select the cells and press Ctrl + C (not the ribbon copy button), then press here',
  'ما وصل شي من الحافظة — ارجع للإكسل وحدد الخلايا واضغط Ctrl + C (مو زر النسخ في الشريط) وبعدين الصق هنا': 'Nothing arrived from the clipboard — go back to Excel, select the cells and press Ctrl + C (not the ribbon copy button), then paste here',
  'المفروض': 'expected', 'صف (نفس عدد رحلات القالب)': 'rows (same as the template trips)', 'عدد الصفوف الملصوقة': 'Pasted rows'
}, [
  [/^(\d+) رحلة تغيّر كابتنها$/, '$1 trips with a changed captain'], [/(\d+) رحلة جديدة/g, '$1 new trips', 1], [/(\d+) رحلة انشالت/g, '$1 trips removed', 1], [/(\d+) رحلة تغيّر كابتنها/g, '$1 trips with a changed captain', 1], [/(^|[^ء-ي])(\d+) (رحلة|صف)(?=$|[^ء-ي])/g, function (m, p, n, w) { return p + n + (w === 'صف' ? ' rows' : ' trips'); }, 1]
]);

/* ترجمة الإضافات الجديدة: مركز التحكم CDC، إبلاغ الحافلة، المهام الخاصة، متابعة الورديات، أرقام الواتساب */
NWI18N.add({
  'Northwest Bus · مسار الرحلة': 'Northwest Bus · Trip Management', 'Northwest Bus · إدارة الرحلات': 'Northwest Bus · Trip Management', '🛰️ مركز التحكم CDC (تجريبي)': '🛰️ Operations Control Center CDC (beta)', '👁 متابعة الورديات': '👁 Shift Monitor',
  '📱 أرقام الواتساب': '📱 WhatsApp Numbers', '🚌 مهمة خاصة / اختبار': '🚌 Special Mission / Test', 'ورديتك': 'Your shift', 'إبلاغ الحافلة': 'Bus notice',
  '🚌 سكّن الحافلة ▾': '🚌 Assign bus ▾', '🚌 سكّن الحافلة': '🚌 Assign bus', 'إخفاء التفاصيل ▴': 'Hide details ▴', '🚌 التسكين وجدول الرحلة:': '🚌 Bus assignment & trip schedule:',
  '🚌 تسكين الحافلة': '🚌 Bus assignment', '⚠️ ما تسكّنت — required before sending the trip schedule': '⚠️ Not assigned — required before notifying the captain',
  '⚠️ ما تسكّنت': '⚠️ Not assigned', '👥 الكابتن الثاني (Captain #2)': '👥 Second captain (Captain #2)', '📋 الصق هويات الكباتن هنا': '📋 Paste captain IDs here',
  'لوحة متابعة الورديات — للمشرف والمدير': 'Shift monitor — for supervisors and managers', 'خروج حافلة خارج جدول الرحلات: مهمة خاصة أو اختبار حافلة': 'Bus leaving outside the schedule: special mission or bus test',
  'مسار ما انرسل': 'Route not sent', 'رقم الحافلة': 'Bus number', 'اختر رقم الإرسال': 'Choose the sending number', '📞 جوال الاتصال': '📞 Call number', 'غير مسجّل': 'Not registered',
  'الرقم اللي ينرسل له (تقدر تعدّله)': 'Number to send to (editable)', '⚠️ هذا رقم معدّل على هذا الجهاز — رقم الكابتن الأصلي:': "⚠️ This number was edited on this device — captain's original number:",
  'رجّع الأصلي': 'Restore original', 'احفظ هذا الرقم للكابتن (بدّل رقمه المسجل على هذا الجهاز)': "Save this number for the captain (replaces the number stored on this device)",
  'السابقة': 'Previous', 'الحالية': 'Current', 'الجاية': 'Next', '🚌 التسكين والجداول': '🚌 Assignment & schedules', '🚌 فتح الباصات': '🚌 Open buses',
  'اختر الواجب اللي تعطّلت حافلته — كل الكراجات، لليوم': 'Choose the duty whose bus broke down — all depots, today', 'وأمس': 'and yesterday', '→ رجوع للوحة الإرسال': '→ Back to the sending board',
  '🚌 سجل المهام الخاصة واختبار الحافلات': '🚌 Special missions & bus tests log', '➕ تسجيل مهمة خاصة / اختبار حافلة': '➕ Register a special mission / bus test',
  'ما فيه مهام خاصة مسجّلة في هذا اليوم.': 'No special missions registered on this day.',
  // مركز التحكم CDC
  '🟢 جارية (0)': '🟢 Running (0)', '✅ وصلت (0)': '✅ Arrived (0)', '⚠️ أعطال مفتوحة (0)': '⚠️ Open issues (0)', 'التحديث تلقائي كل دقيقة · اضغط الزر عند كل حدث — ينحفظ مباشرة': 'Auto-refresh every minute · tap the button at each event — saved instantly',
  '🔴 ما تسجّلت مغادرتها': '🔴 Departure not recorded', '▲ إخفاء': '▲ Hide', '▼ التفاصيل': '▼ Details', 'المجدول': 'Scheduled', 'الكابتن:': 'Captain:', 'بدأ': 'started', 'وصل': 'arrived',
  '❔ بدون موقع': '❔ No location', '✅ عند المحطة': '✅ At the stop', '✓ اعتمد': '✓ Approve', '⏱️ متأخرة — وش السبب؟': '⏱️ Late — what is the reason?', '🚦 زحمة': '🚦 Traffic',
  '🔧 عطل الحافلة': '🔧 Bus breakdown', '🏢 تأخر الخروج من الكراج': '🏢 Late depot departure', '👥 الركاب': '👥 Passengers', '🌧️ الطقس': '🌧️ Weather', '🚧 حادث / نقطة تفتيش': '🚧 Accident / checkpoint', 'أخرى': 'Other',
  '▲ إخفاء التفاصيل': '▲ Hide details', '✏️ تعديل الأوقات والتفاصيل': '✏️ Edit times & details', 'المحطة (المجدول)': 'Stop (scheduled)', 'الوصول الفعلي': 'Actual arrival',
  'المغادرة الفعلية': 'Actual departure', 'ركوب': 'Boarded', 'نزول': 'Alighted', 'داخل الباص': 'On board', 'الآن': 'Now', '⏭ سكيب': '⏭ Skip', '⚠️ تسجيل عطل / مشكلة': '⚠️ Report issue',
  '🎙️ الراديو — قبل المغادرة': '🎙️ Radio — before departure', 'الخروج من الكراج': 'Depot exit', 'الويلشير': 'Wheelchair lift', 'شاشة العرض': 'Info display', 'مانيفست المغادرة': 'Departure manifest',
  '⏱️ التأخير (CDC)': '⏱️ Delay (CDC)', 'الرحلة متأخرة': 'Trip is late', 'السبب': 'Reason', 'التواصل مع السائق': 'Communication with driver', 'وصف التأخير': 'Delay description',
  '🏁 الوصول والكراج': '🏁 Arrival & depot', 'مانيفست الوصول': 'Arrival manifest', 'الدخول للكراج': 'Depot entry', 'حالة الحافلة': 'Bus status', '✅ الاعتمادات': '✅ Approvals',
  'اعتماد التغيير': 'Change approval', 'مراجعة الروستر': 'Roster check', 'ملاحظات': 'Notes', '💾 حفظ بيانات الرحلة': '💾 Save trip data', 'ما سجّل البداية': 'start not recorded',
  '⏳ لم تبدأ': '⏳ Not started', 'عدد الركاب': 'Passengers', 'الويلشير يشتغل؟': 'Wheelchair lift working?', 'شاشة العرض تشتغل؟': 'Info display working?', 'المانيفست (اختياري)': 'Manifest (optional)',
  '✓ تسجيل المغادرة': '✓ Record departure', '✓ تسجيل الوصول': '✓ Record arrival', 'عدد الركاب النازلين': 'Passengers alighting', 'مانيفست الوصول (اختياري)': 'Arrival manifest (optional)',
  'نعم': 'Yes', 'لا': 'No', 'إلغاء': 'Cancel', '✓ حفظ': '✓ Save', 'اختر المحطات اللي ما وقف فيها الباص (حسب أفاقي)': "Choose the stops the bus didn't stop at (per Afaqi)",
  '🏁 الحافلة دخلت الكراج الآن': '🏁 Bus entered the depot now', '✅ اكتملت الرحلة': '✅ Trip completed', 'سبب التأخير:': 'Delay reason:', '⏭ محطات متخطاة (من أفاقي)': '⏭ Skipped stops (from Afaqi)',
  // الإبلاغ برقم الحافلة
  '🚌 أبلغ برقم الحافلة': '🚌 Notify bus number', '🚌 أبلغ الكابتن برقم الحافلة': '🚌 Notify the captain of the bus number', '✓ انبلغ بالحافلة': '✓ Bus notified',
  '🚌 أبلغ برقم الحافلة (بعد حفظ الحافلة)': '🚌 Notify bus number (after assigning the bus)', '🚌 إبلاغ الكابتن برقم الحافلة': '🚌 Notify the captain of the bus number', '📤 إرسال المسار': '📤 Send route'
}, [
  [/^(\d+) بلاغ حافلة إسناد مفتوح$/, '$1 open support-bus report'],
  [/^— مهمة: حدّد مصير الحافلة المتعطلة .*$/, '— Task: set the outcome of the broken-down bus (repaired / withdrawn / returned / swapped) and close the report.'],
  [/^(\d+) انرسل متأخر \(بعد نهاية وردية التجهيز\)$/, '$1 sent late (after the prep shift ended)'], [/(\d+) انرسل م\S*\s*\(بعد نهاية \S+ التجهيز\)/g, '$1 sent late (after the prep shift ended)', 1],
  [/^(\d+) من (\d+) كابتن$/, '$1 of $2 captains'], [/^أرسل: (.*)$/, 'Sent by: $1'], [/^⏳ ناقص (\d+) واجب$/, '⏳ $1 duties missing'], [/^⏳ ناقص (\d+) \S+$/, '⏳ $1 duties missing'],
  [/^🔴 (\d+) واجب ما انرسل والوردية انتهت$/, '🔴 $1 duties not sent and the shift ended'], [/^🔴 (\d+) \S+ ما انرسل وال\S+ انتهت$/, '🔴 $1 duties not sent and the shift ended'],
  [/^🔴 (\d+) \S+ خرج من \S+ وناقصه باص أو جدول$/, '🔴 $1 duties left the depot missing a bus or notice'],
  [/^واجب (\S+)(.*)$/, 'Duty $1$2'], [/^🚌 غادرت (.+) الآن$/, '🚌 Departed $1 now'], [/^📍 وصلت المحطة الأخيرة (.+) الآن$/, '📍 Arrived at final stop $1 now'], [/^📍 وصلت (.+) الآن$/, '📍 Arrived $1 now'],
  [/^🚌 مغادرة (\S+) من (.+) —/, '🚌 Departure $1 from $2 —'], [/^📍 وصول (\S+) إلى (.+) —/, '📍 Arrival $1 at $2 —'], [/^فتح موقع (\d+) محطة بدون تسجيل$/, 'opened $1 stop map(s) without check-in'],
  [/^سجّل (\d+) محطة بالطريق$/, 'checked in at $1 stops on the way'], [/^⚠️ بعيد (.+)$/, '⚠️ Far ($1)'], [/^↺ تراجع (\d+) مرة$/, '↺ undone $1 time(s)'],
  [/^📡 الجارية والقريبة \((\d+)\)$/, '📡 Running & upcoming ($1)'], [/^🔴 متأخرة \((\d+)\)$/, '🔴 Late ($1)'], [/^🟢 جارية \((\d+)\)$/, '🟢 Running ($1)'], [/^✅ وصلت \((\d+)\)$/, '✅ Arrived ($1)'],
  [/^⚠️ أعطال مفتوحة \((\d+)\)$/, '⚠️ Open issues ($1)'], [/^الكل \((\d+)\)$/, 'All ($1)'], [/^🔴 جارية — متأخرة (\d+) د$/, '🔴 Running — $1 min late'], [/^متبقي (.*) د$/, '$1 min left'],
  [/(\d+)h (\d+) د/g, '$1h $2m', 1], [/left (\d+) د/g, 'left $1m', 1]
]);
NWI18N.add({}, [[/^⛔ سكيب — بعيد (.+) كم$/, '⛔ Skipped — $1 km away'], [/^⚠️ بعيد (\d+) م$/, '⚠️ Far ($1 m)']]);
NWI18N.add({}, [[/^⚠️ قبل الموعد بـ(\d+) د — تأكد من أفاقي قبل الاعتماد$/, '⚠️ $1 min before schedule — check Afaqi before approving'], [/^🚨 بلاغ الكابتن$/, '🚨 Captain report'], [/^📍 موقعه$/, '📍 location']]);
NWI18N.add({}, [[/^📍 كان عند (.+)$/, '📍 was at $1']]);
NWI18N.add({}, [[/^⚠️ لم يتم تسجيل الوصول — المجدول (\S+) \(فات (\d+) (س|د)\)$/, (m, t, n, u) => '⚠️ Arrival not recorded — scheduled ' + t + ' (' + n + (u === 'س' ? ' h' : ' min') + ' ago)']]);
/* مركز التحكم CDC: العرض المختصر، بلاغات الكباتن، الواتساب، حالات المغادرة وزر «غادرت» */
(function () {
  const ISS = { 'طريق مقفول': 'Road closed', 'عطل في الحافلة': 'Bus breakdown', 'حادث': 'Accident', 'زحمة / تأخير': 'Traffic / delay', 'مشكلة راكب': 'Passenger issue', 'مشكلة ثانية': 'Other issue' };
  const iss = t => ISS[t] || t;
  NWI18N.add(Object.assign({
    'أمس': 'Yesterday', '💬 واتساب:': '💬 WhatsApp:', '💬 واتساب': '💬 WhatsApp', 'التطبيق': 'App', 'ويب': 'Web',
    '☰ العرض الكامل': '☰ Full view', '▦ العرض المختصر': '▦ Compact view', 'عرض': 'Show', 'إخفاء': 'Hide',
    '🚨 بلاغات الكباتن — كلها تم التعامل معها': '🚨 Captain reports — all handled', '✓ تم التعامل': '✓ Handled',
    '🔴 يحتاج إجراء': '🔴 Needs action', '🚨 بلاغات كباتن': '🚨 Captain reports', '🟢 جارية تمام': '🟢 Running OK', '⏳ قادمة خلال ساعتين': '⏳ Next 2 hours',
    '📍 وصلت (الأخيرة)': '📍 Arrived (last)', '📍 وصلت الآن': '📍 Arrived now', '🚌 غادرت الآن': '🚌 Departed now', '🏁 دخلت الكراج': '🏁 Entered depot',
    '🟢 جارية': '🟢 Running', 'غادرت': 'Departed', 'وصلت': 'Arrived', '📍 موقعه': '📍 location',
    '⚠️ ما ضغط «غادرت» — المغادرة تقديرية': '⚠️ Did not tap «Departed» — departure is estimated',
    '⚠️ غادر قبل ما يضغط «غادرت» (ضغطه بعيد عن المحطة)': '⚠️ Left before tapping «Departed» (tapped away from the stop)',
    '✖ إلغاء الرحلة': '✖ Cancel trip', '⛔ الرحلة ملغاة': '⛔ Trip cancelled', '↩ تراجع': '↩ Undo'
  }, ISS), [
    [/^✅ ما فيه (?:رحلات|trips) تحتاج إجراء الحين$/, '✅ No trips need action now'],
    [/^🚨 بلاغات الكباتن — (\d+) بانتظار التعامل$/, '🚨 Captain reports — $1 awaiting action'],
    [/^(عرض|إخفاء) المنتهية \((\d+)\)$/, (m, a, n) => (a === 'عرض' ? 'Show' : 'Hide') + ' handled (' + n + ')'],
    [/^🔴 يحتاج إجراء \((\d+)\)$/, '🔴 Needs action ($1)'], [/^🟢 جارية تمام \((\d+)\)$/, '🟢 Running OK ($1)'],
    [/^⏳ قادمة خلال ساعتين \((\d+)\)$/, '⏳ Next 2 hours ($1)'], [/^✅ وصلت \((\d+)\)$/, '✅ Arrived ($1)'],
    [/^⚪ ما انسجلت مغادرتها \(فات أكثر من ساعة\) \((\d+)\)$/, '⚪ Departure not recorded (over 1 h ago) ($1)'],
    [/^⚠️ مخالفة (?:مغادرة|Dep|Departure) في (\d+) محطة$/, '⚠️ Departure violation at $1 stop(s)'],
    [/^(\d+) (?:من|of) (\d+) محطات$/, '$1 of $2 stops'],
    [/^غادر ([A-Za-z0-9].*)$/, 'Departed $1'], [/^وصل ([A-Za-z0-9].*)$/, 'Arrived $1'],
    [/^Early · مبكر (\d+) د$/, 'Early · $1 min early'], [/^(On-time|Delayed) · متأخر (\d+) د$/, '$1 · $2 min late'],
    [/^مبكر (\d+) د$/, '$1 min early'], [/^متأخر (\d+) د$/, '$1 min late'], [/^في الوقت$/, 'On time'],
    [/^·\s*سجّل (\d+) محطة بالطريق(\s*·)?$/, (m, n, d) => '· checked in at ' + n + ' stops on the way' + (d ? ' ·' : '')],
    [/^:\s*(.+?)\s*·$/, (m, t) => ': ' + iss(t) + ' ·'], [/^بلاغ: (.+)$/, (m, t) => 'Report: ' + iss(t)],
    [/^الكابتن \(تلقائي\)(.*)$/, 'Captain (auto)$1'],
    [/^≈ (?:المغادرة|Departure) تقديرية \((?:الوصول|Arrival) \+ مدة الوقوف\)$/, '≈ Estimated departure (arrival + dwell time)'],
    [/^⚠️ غالباً غادر قبل الموعد ~(\d+) د$/, '⚠️ Likely left early ~$1 min'],
    [/^حسب وصوله للمحطة اللي بعدها \(غادر تقريباً (.+)\)$/, 'based on arrival at the next stop (left ≈ $1)'],
    [/^واجب (.+)$/, 'Duty $1'], [/^✓ تم التعامل —(.*)$/, '✓ Handled —$1']
  ]);
})();
NWI18N.add({ 'المغادرة': 'Departure', 'الوصول': 'Arrival' }, [
  [/^وصول (\d\d:\d\d) · مغادرة (\d\d:\d\d)$/, 'Arr $1 · Dep $2'], [/^مغادرة (\d\d:\d\d)$/, 'Dep $1'], [/^وصول (\d\d:\d\d)$/, 'Arr $1']
]);
NWI18N.add({ '📤 إرسال البلاغ للكراج': '📤 Send report to depot', '🔒 إغلاق البلاغ': '🔒 Close report', '🚨 بلاغات الكباتن — كلها مغلقة': '🚨 Captain reports — all closed' }, [
  [/^🚨 بلاغات الكباتن — (\d+) مفتوحة$/, '🚨 Captain reports — $1 open'],
  [/^(عرض|إخفاء) المغلقة \((\d+)\)$/, (m, a, n) => (a === 'عرض' ? 'Show' : 'Hide') + ' closed (' + n + ')'],
  [/^🔒 مغلق —(.*)$/, '🔒 Closed —$1']
]);
NWI18N.add({ '💬 فتح الواتساب': '💬 Open WhatsApp', '🏢 أرسل البلاغ لكراج:': '🏢 Send the report to depot:', '🛠 طلب حافلة إسناد من هذا الكراج': '🛠 Request a support bus from this depot' }, []);
/* الحافلة المقترحة في لوحة الترحيل */
NWI18N.add({ '💡 المقترح:': '💡 Suggested:', '✅ اعتماد': '✅ Approve', 'مراجعة واعتماد الكل': 'Review & approve all', '💡 جاري تجهيز الحافلة المقترحة…': '💡 Preparing the suggested bus…',
  'واجب له حافلة مقترحة': 'duties have a suggested bus', 'حافلة بتكمل أكثر من يوم واقفة': 'bus(es) will be idle over a day', 'لو ما اشتغلت اليوم (تدوير):': 'if not used today (rotation):' },
 [[/^ما فيه حافلة جاهزة في (.+) وصلت قبل الخروج بـ (\d+) ساعات$/, 'No ready bus in $1 that arrived $2 hours before departure']]);
