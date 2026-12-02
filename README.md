# AL-RIYADA CONTROL — Dynamic Business Platform

منصة أعمال ديناميكية لشركة الريادة كنترول في اليمن، لإدارة الخدمات والمنتجات والطلبات والتجارة تدريجياً.

- الحالة: راجع سجل المعالم؛ M00 مغلق كنطاق تأسيسي؛ M01 قيد التنفيذ. ملفات التطبيقات الأولية موجودة، والتشغيل المحلي لم يتحقق بعد.
- الوثيقة المرجعية: [الخطة المؤسسية الموسعة](docs/PROJECT-BLUEPRINT.md).
- المعمارية المستهدفة: React + Next.js / Laravel API / PostgreSQL.
- المبدأ الحاكم: لا ترتبط المنصة بمنتج أو خدمة أو قطاع بعينه؛ يتم تكوين الأعمال من لوحة التحكم وفق ضوابط آمنة.

## الحوكمة والتوثيق
- [إطار الحوكمة DOC-020](docs/governance/DOC-020-PROJECT-GOVERNANCE.md)
- [سجل الوثائق المرجعية](docs/governance/DOCUMENT-REGISTRY.md)
- [بوابات المعالم وحالة التنفيذ](docs/governance/MILESTONE-GATES.md)
- [تتبع المتطلبات](docs/governance/DOC-019-TRACEABILITY.md)
- [سجل القرارات](docs/governance/DOC-018-ADR.md)
- [سجل المخاطر والتعارضات](docs/governance/CONTROL-REGISTER.md)

نطاق R1 خط أساس معتمد؛ بقية الوثائق الهندسية تستكمل عند التنفيذ. لا حماية GitHub أو CI أو اختبارات تشغيل مثبتة حتى الآن.

## المعمارية والمخططات
- [سجل الوثائق الكامل DOC-001..020](docs/governance/DOCUMENT-REGISTRY.md)
- [سجل المجالات والملكية](docs/foundation/DOC-004-SYSTEM-REGISTRY.md)
- [المعمارية التقنية](docs/foundation/DOC-006-TECHNICAL-ARCHITECTURE.md) و[المعمارية الديناميكية](docs/foundation/DOC-007-DYNAMIC-ARCHITECTURE.md)
- [مخطط قاعدة البيانات](docs/foundation/DOC-008-DATABASE.md) و[فهرس المخططات](docs/foundation/DIAGRAM-INDEX.md)
- [نطاق الإصدارات](docs/foundation/DOC-003-SCOPE.md) و[خارطة التنفيذ](docs/foundation/DOC-017-ROADMAP.md)
- [تعليمات الوكلاء](AGENTS.md) و[حوكمة AI](docs/governance/AI-ENGINEERING-GOVERNANCE.md)
- [تقرير مراجعة M00](docs/foundation/M00-REVIEW.md)

## الإصدار الأول والسوق المحلي
الموقع العربي والكتالوج الديناميكي والطلبات والعملاء وعروض الأسعار ولوحة إدارة واضحة؛ القدرات المتقدمة تضاف عند حاجة مثبتة. العربية أولاً، الهاتف والاتصال الضعيف، التخصيص من لوحة التحكم، موافقات حسب الخطر. [نطاق R1](docs/foundation/DOC-003-SCOPE.md) · [مخططات R1](docs/foundation/R1-DIAGRAMS.md). لا ERP شامل أو SaaS أو بنية موزعة كشرط إطلاق. راجع سجل القرارات قبل إضافة تعقيد.

## البدء المحلي — M01
راجع [تقرير التأسيس البرمجي وتشغيل Windows](docs/implementation/M01-BOOTSTRAP.md). من جذر الفرع شغّل `./scripts/check-environment.ps1` ثم `./scripts/setup-local.ps1`. اضبط قاعدة PostgreSQL محلياً، وشغّل التطبيقين في طرفيتين ثم `./scripts/smoke-local.ps1`. لا ترفع `.env` أو `.env.local` أو كلمات المرور. تم التحقق من التشغيل المحلي على Windows وتوليد `composer.lock` و`package-lock.json` (بانتظار مراجعة المالك وإعداد CI). عقد API: [OpenAPI](contracts/openapi.yaml).

## M01 source structure and design foundation
See [API development](apps/api/README.md), [web development](apps/web/README.md), [brand reference](design/brand/README.md) and DOC-006/010. The root route now displays real liveness and database readiness, not a simulated dashboard. Windows setup previously passed at commit 7285b03; run local checks again after this update. No final public or admin screen yet.
