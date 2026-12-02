# M01 — التأسيس البرمجي | Bootstrap
- الحالة: in-progress؛ هذا التقرير دليل عمل وليس إغلاقاً.
- الفرع: feature/m01-bootstrap، مصدر النطاق [DOC-003](../foundation/DOC-003-SCOPE.md).
- المعمارية المرشحة: تطبيق Laravel 12 واحد، Next.js 16.4.6/React 19، PostgreSQL. لا Redis أو Docker أو microservices. لا حزم UI قبل الحاجة.
- المصدر الرسمي: https://laravel.com/docs/12.x/installation و https://nextjs.org/docs/app/getting-started/installation ؛ حزمة Next 16.4.6 موجودة في npm، لكن لم يتم resolve للـ peer dependencies في هذه البيئة.

## مهام M01
| ID | المخرج | الحالة |
|---|---|---|
| TASK-M01-001 | تحقق Windows والإصدارات وامتدادات PHP وDB | blocked: جهاز المالك مطلوب |
| TASK-M01-002 | ملفات Laravel وReact/Next.js الأولية وبيئة آمنة | implemented: مصادر فقط |
| TASK-M01-003 | OpenAPI لعمليتي health/ready واختبارات أولية | implemented: غير مشغلة |
| TASK-M01-004 | تثبيت الاعتماديات وlockfiles والتحقق من التوافق | blocked: اتصال وأدوات |
| TASK-M01-005 | إعداد قاعدة محلية محدودة الصلاحية وتجربة التكامل | planned |
| TASK-M01-006 | lint/typecheck/build/test وCI أولي وأتمتة المخططات | planned |

## الأدلة والقيود
تم فحص بيئة العمل المتاحة: Linux؛ PHP 8.4.24، Node 22.16.0، npm 10.9.2؛ composer وpsql غير موجودين، وفشل DNS إلى registry.npmjs.org. ليست بيئة Windows المبلغ عنها. لم يتم تثبيت vendor/node_modules أو توليد lockfiles أو تشغيل Laravel/Next/DB أو CI. مصادر التهيئة ليست تطبيقاً مختبراً. لا migrations أعمال في M01؛ مخطط مادي للنواة قبل M02، وتفاصيل metadata قبل M03. لا Auth أو CMS أو منتجات فعلية بعد. اختبار readiness المبدئي يختبر الاتصال فقط وليس بنية DB.

## تشغيل Windows من الفرع
1. افتح PowerShell في جذر المستودع بعد جلب الفرع.
2. شغّل scripts/check-environment.ps1، ثم scripts/setup-local.ps1. لا تغيّر execution policy على مستوى النظام؛ استخدم جلسة مسموحة وفق إعداداتك. راجع أخطاء تثبيت npm 12 ولا توافق على install scripts غير معروفة.
3. أنشئ قاعدة PostgreSQL محلية باسم al_riyada_control وحساباً غير superuser بصلاحيات القاعدة فقط عبر pgAdmin أو psql، بكلمة مرور محلية قوية. عدّل apps/api/.env بقيمك الخاصة؛ لا ترفع الملف أو كلمة المرور. لا تجرّب على قاعدة إنتاج. APP_KEY يولد مرة واحدة فقط.
4. افتح طرفيتين: في apps/api شغّل php artisan serve --host=127.0.0.1 --port=8000، وفي apps/web شغّل npm run dev.
5. من الجذر شغّل scripts/smoke-local.ps1. افتح http://localhost:3000 وشاهد حالة الاتصال؛ /api/v1/ready يتحقق من PostgreSQL دون تفاصيل.
6. داخل apps/api: vendor/bin/phpunit (على Windows: vendor\bin\phpunit.bat)، composer check-platform-reqs؛ داخل apps/web: npm run lint، npm run typecheck، npm run build. أرسل النتائج دون أسرار. اختبارات readiness تستخدم mocks؛ smoke يختبر قاعدة حقيقية.
7. راجع composer.lock وpackage-lock.json الناتجين وادفعهما ضمن فرع M01 بعد التحقق. بعد ذلك يستخدم composer install وnpm ci.

## قرارات تحتاج تحقق
ADR-0002..0010 ما زالت مقترحة أو تحتاج تجارب M01. اعتماد baseline R1 ليس اعتماد كل حزمة أو سياسة أمن أو دفع. لا auth cookie عبر origins قبل حل CORS/CSRF في ADR-0006. الاتصال الأول server-side فقط. تشغيل localhost للتطوير، لا نشر إنتاج. CI بعد lockfiles؛ لا استهلاك Actions الآن.
