# ARC-DIAGRAM-001 — سجل المخططات الهندسية
- الإصدار: 0.1.0 | الحالة: draft | التاريخ: 2026-12-02 | المالك: المعماري
- المخططات Mermaid نصية داخل الوثائق المرجعية لتسهيل مراجعتها في Git، لا نسخ مستقلة متعارضة. جميعها تصاميم أولية؛ فحص العرض/render في GitHub مطلوب ولا ندعي تشغيل parser أو UML validator.

| ID | المخطط | النوع | المصدر |
|---|---|---|---|
| DIA-001 | النظام والجهات الخارجية | C4-like context | [DOC-006](DOC-006-TECHNICAL-ARCHITECTURE.md) |
| DIA-002 | الحاويات وعلاقات التشغيل | C4-like container | [DOC-006](DOC-006-TECHNICAL-ARCHITECTURE.md) |
| DIA-003 | المكونات واتجاه التبعيات | C4-like component | [DOC-006](DOC-006-TECHNICAL-ARCHITECTURE.md) |
| DIA-004 | التوزيع المحلي والإنتاج المرشح | deployment | [DOC-006](DOC-006-TECHNICAL-ARCHITECTURE.md) |
| DIA-005 | علاقات مجال الأعمال | logical domain model | [DOC-005](DOC-005-DOMAIN-MODEL.md) |
| DIA-006 | دورة خدمة نموذجية | state machine | [DOC-005](DOC-005-DOMAIN-MODEL.md) |
| DIA-007 | دورة طلب متجر | sequence | [DOC-005](DOC-005-DOMAIN-MODEL.md) |
| DIA-008 | تشغيل محركات metadata | component/data flow | [DOC-007](DOC-007-DYNAMIC-ARCHITECTURE.md) |
| DIA-009 | نشر التهيئة | sequence | [DOC-007](DOC-007-DYNAMIC-ARCHITECTURE.md) |
| DIA-010 | المؤسسة والهوية والكتالوج | ERD logical | [DOC-008](DOC-008-DATABASE.md) |
| DIA-011 | التهيئة وسير العمل | ERD logical | [DOC-008](DOC-008-DATABASE.md) |
| DIA-012 | التجارة والعمليات والمخزون والمالية | ERD logical | [DOC-008](DOC-008-DATABASE.md) |
| DIA-013 | هيكل تجربة المستخدم | navigation | [DOC-010](DOC-010-DESIGN-SYSTEM.md) |
| DIA-014 | حدود الثقة | threat/data flow | [DOC-011](DOC-011-SECURITY.md) |
| DIA-015 | قرار التفويض | activity/decision | [DOC-012](DOC-012-ROLES-PERMISSIONS.md) |
| DIA-016 | نشر التطبيق | deployment workflow | [DOC-016](DOC-016-DEPLOYMENT.md) |
| DIA-017 | تبعيات المعالم | dependency | [DOC-017](DOC-017-ROADMAP.md) |
| DIA-018 | عقود وفئات محرك التهيئة | class diagram | [DOC-007](DOC-007-DYNAMIC-ARCHITECTURE.md) |

## سياسة المخططات
تستخدم أسماء المجالات والعقود من DOC-004 وDOC-013. كل مخطط يحدد المستوى (context/container/component/class/sequence/state/ERD)، النطاق والمالك والافتراضات؛ التغيير في schema أو contract يراجع المخطط في PR نفسه. لا نسخ صور ثابتة دون مصدر. مخططات C4-like ليست تطبيقاً لأداة C4 أو UML رسمي؛ Mermaid للوضوح. المخطط المنطقي لا يساوي migration. قبل تنفيذ كل مجال، أضف physical ERD وdata dictionary وsequence/error paths وAPI contract واختبارات بحسب الحاجة؛ قبل تكامل أمني أضف trust boundaries ومصفوفة التهديدات؛ قبل إطلاق أضف topology واستعادة. لا نولد عشرات مخططات غير متصلة بعقود لمجرد العدد.
