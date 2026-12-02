# DOC-010 — Design System | نظام التصميم والتجربة
- الإصدار: 0.3.0 | الحالة: draft | التاريخ: 2026-12-02 | المالك: التصميم
- [الرؤية](DOC-001-VISION.md)، [الديناميكية](DOC-007-DYNAMIC-ARCHITECTURE.md). لا تصميم Figma معتمد أو assets عالية الدقة بعد.

## طبقات التصميم
Brand assets (شعار الريادة كنترول المرفق، كحلي/ذهبي/أحمر/أبيض استرشادي) → primitives (color, space, typography, radius, elevation, motion) → semantic tokens (surface, text, action, status, focus) → component tokens → components → patterns → templates → pages. الألوان النهائية تقاس للتباين؛ لا تعتمد قيم من صورة منخفضة الدقة دون مراجعة. الأصول الأصلية تحفظ دون إعادة رسم صامتة. الثيمات المنشورة versioned، تعديل tokens مسموح فقط ضمن أنواع ونطاقات وقواعد التباين؛ حماية حالات الأمان والوضوح.

## عائلات المكونات
Navigation/sidebar/breadcrumbs/command palette، buttons/inputs/combobox/date/file fields، data table/filter/saved view/bulk actions، cards/tabs/dialogs/drawer، progress/skeleton/empty/error/offline/permission states، timeline/audit/approval، dynamic form/page/record renderer، charts accessible، status and alerts. لكل component contract: props، variants، states، responsive/RTL، focus، validation، events، tokens، tests، documentation.
لا HTML حر أو CSS/JS عشوائي من لوحة الإدارة. component registry keys ثابتة؛ props schema مقيد؛ unknown key يمنع نشر التهيئة أو يعرض fallback آمناً.

## هندسة التنقل
![DIA-013 — Engineering diagram](../diagrams/DIA-013.svg)

<details>
<summary>Mermaid source — DIA-013 (editable)</summary>

```text
flowchart TB
  ROOT["Digital experience"] --> PUBLIC["Public site / catalog"]
  ROOT --> ADMIN["Enterprise administration"]
  ROOT --> PORTAL["Customer portal"]
  ROOT --> FIELD["Employee / field workspace"]
  ADMIN --> OPS["Business modules"]
  ADMIN --> STUDIO["Platform Studio"]
  ADMIN --> GOV["Governance and settings"]
  OPS --> RECORD["List / details / actions"]
  STUDIO --> EDIT["Draft / preview / publish"]
  PORTAL --> HISTORY["Requests / orders / documents"]
  FIELD --> TASK["Visits / tasks / reports"]
```

</details>
القائمة عربية افتراضياً وتقرأ قدرات الوحدة وصلاحياتها؛ إخفاء عنصر ليس تفويضاً. فصل مساحة التهيئة عن العمليات. بحث شامل بمصادر مصرح بها؛ deep links؛ فلاتر محفوظة مع scope؛ تحذير قبل ترك مسودة؛ حالات شبكة ضعيفة دون إعادة طلب مالي تلقائي بلا idempotency.

## معايير القبول
RTL/LTR باستخدام logical properties، تنسيق locale، focus order وkeyboard navigation، labels/errors مقروءة، عدم الاعتماد على اللون وحده، reduced motion، تباين واستجابة عبر أحجام شاشات تمثل الاستخدام. الهدف المقترح WCAG 2.2 AA بعد تحديد المعيار في الاعتماد. تصميم حالات loading/success/error/empty/partial/no permission/long wait؛ لا بيانات افتراضية كأنها حقيقية. Storybook أو بديل يختار بعد تجربة M06؛ اختبارات بصرية/وظيفية وتحقق renderer. تكوين النماذج والصفحات والتقارير من محركات مشتركة؛ لا نسخ UI لكل مجال. مصدر التوكنز المنفذ الآن apps/web/src/styles/tokens.css؛ design/brand مرجع أصول الهوية والإرشادات، لا ملف توكنز موازٍ. عند إضافة تخصيص runtime تبقى القيم الحالية fallback آمن وتطبق القيم المحققة عبر عقد مقيد.

## تنظيم واجهة الإدارة للسوق المحلي (R1)
| مساحة العمل | الظهور |
|---|---|
| الرئيسية | ملخص طلبات اليوم، حالات وعمليات سريعة، لا مؤشرات وهمية |
| الموقع الإلكتروني | صفحات ومحتوى ووسائط ومظهر وقوائم |
| المنتجات والخدمات | سجلات وتصنيفات وأنواع وخصائص وأسعار |
| الطلبات والمبيعات | طلبات منتجات/خدمات وعروض سعر ومتابعة؛ المبيعات المباشرة عند التفعيل |
| العملاء | الأفراد والمؤسسات والتواصل |
| التخصيص | أنواع وحقول ونماذج وقوالب، للمدير المخول فقط |
| الإعدادات | الشركة والمستخدمون والتغطية والاتصال والنسخ |
المخزون والمالية والعمليات الميدانية والتقارير المتقدمة تظهر فقط عند تنفيذها وتفعيلها. لا واجهات مستقلة للموظف أو العميل في R1 إلا حاجة مثبتة؛ يمكن استخدام مساحات بحسب الدور. DIA-013 يصف القنوات المستهدفة طويلة الأجل وليس قائمة R1.
## قواعد سهولة الاستخدام
العربية RTL أولاً، الإنجليزية اختيارية؛ مصطلحات عربية عملية بدل اختصارات ERP/PIM أمام المستخدم. نموذج إضافة المنتج يبدأ باختيار النوع ثم البيانات الأساسية، والخيارات المتقدمة مطوية. لا تفرض حقولاً كيميائية على كل منتج. زر إجراء رئيسي واضح، رسائل خطأ عربية بجانب الحقل، حفظ مسودة عند الحاجة، نشر مباشر للمخول للتغيير منخفض المخاطر. تخطيط هاتف أولاً للموقع وطلبات العملاء، لوحة الإدارة متجاوبة، صور محسنة وتحميل تدريجي، لا حركة تعطل الاستخدام، حالات انقطاع واستئناف مع حماية التكرار. اختبر عملياً رحلة ضيف وعرض سعر وإضافة نوع منتج على هاتف وسطح مكتب قبل قبول R1.

## أساس التصميم المنفذ M01
لغة بصرية عربية مهنية هادئة: محاذاة واتجاه منطقي RTL، مساحة محتوى 1080px، تدرج طباعي واضح، خلفية محايدة، حدود رقيقة، زوايا 4–8px، أزرار 44px، تباين حالات مع نص، حركة محدودة، دون زخارف أو أرقام أعمال مختلقة أو قوائم غير عاملة. الألوان working palette #11163d / #f5a023 / #c91f2b. المكونات الأولية Button وTextField وStatusBadge وEmptyState وBrandLogo وDevelopmentShell؛ loading/error/not-found. لا ادعاء اعتماد WCAG أو مراجعة بصرية فعلية حتى اختبار المتصفح. الشعار المصغر مشتق من صورة المالك؛ الأصل الكامل لم يودع بعد. راجع [إرشادات الهوية](../../design/brand/README.md). الشاشات العامة والإدارية النهائية ضمن M06/M09، لا dashboard مزيف في M01.
