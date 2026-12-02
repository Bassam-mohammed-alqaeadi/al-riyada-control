# DOC-014 — Local Environment | البيئة المحلية
- الإصدار: 0.3.0 | الحالة: draft | التاريخ: 2026-12-02 | المالك: التشغيل
- المصدر: تقرير المستخدم في المحادثة و[الخطة](../PROJECT-BLUEPRINT.md). لا وصول مباشر للجهاز، لا تحقق من وجود/توافق هذه النسخ.

| الأداة | القيمة المبلغ عنها |
|---|---|
| OS | Windows |
| PHP | 8.5.0 NTS VC++ 2022 x64، C:\php\php.exe |
| Composer | 2.9.2 |
| Laravel | ^12.0 |
| PostgreSQL | 16.4 |
| Node.js | v22.23.2 |
| npm | 12.0.2 |
| React / React DOM / types | ^19 |
| Next.js | 16.4.6 مع Turbopack |
| lucide-react | ^1.16.0 |
| @base-ui/react | ^1.5.0 |
| Web | http://localhost:3000 |
| API | http://127.0.0.1:8000 |
| DB | 127.0.0.1:5432 |

## قائمة تحقق M01 (PowerShell؛ لم تُشغل)
    Get-Command php, composer, node, npm, psql, git
    php -v
    php --ini
    php -m
    composer --version
    node --version
    npm --version
    psql --version
    git --version
    pg_isready -h 127.0.0.1 -p 5432
    Get-NetTCPConnection -LocalPort 3000,8000,5432 -ErrorAction SilentlyContinue
تحقق من extensions المطلوبة لـ Laravel وPostgreSQL (pdo_pgsql وغيرها حسب الحزم)، اتصال DB بحساب محدود وDB منفصلة local/test، مسار Git/line endings، TLS عند الحاجة. تحقق من توفر الإصدارات الفعلية ودورات الدعم ومتطلبات peer dependencies عبر وثائق رسمية وpackage metadata وقت التهيئة؛ لا تحديث تلقائي للإصدارات المبلغ عنها. سجل أي تعارض في CON-003 وADR، اختر نسخة مدعومة بموافقة. لا تستخدم credentials في أوامر محفوظة أو screenshots.
بعد إنشاء التطبيقات فقط: composer install / npm ci مع lockfiles موجودة، composer check-platform-reqs، php artisan about، npm ls، migrations على DB test أولاً. التشغيل: من apps/api: php artisan serve --host=127.0.0.1 --port=8000؛ من apps/web: npm run dev (port 3000). لا تفترض وجود المجلدات الآن. CORS/CSRF/cookies تختبر فعلياً مع اختلاف localhost و127.0.0.1؛ قد يلزم proxy أو توحيد hostname بقرار ADR.
## قابلية التكرار
.env.example آمن بلا secrets؛ .env محلي خارج Git، إعدادات الخادم منفصلة عن business config. scripts PowerShell أو أوامر cross-platform موثقة للتحقق/setup/start/test/stop. لا Docker مفروض؛ قيّم عند الحاجة. README أو runbook يوضح متطلبات وتشغيل وإيقاف وحل تعارض منافذ وrollback للمهاجرات التجريبية. سجل نتائج الجهاز والتاريخ والأمر لا بيانات حساسة؛ CI لا يغني عن اختبار Windows.

## ملاءمة التطوير المحلي
ابدأ بأدوات Windows المذكورة دون حاويات أو خدمات إضافية. مراعاة تنزيل الاعتماديات مرة واحدة مع lockfiles وcache آمن، تشغيل بسيط قابل للتكرار، لا حزم ثقيلة دون حاجة. لغة النظام العربية واتجاه RTL، locale/timezone وعملة قابلة للتكوين (Asia/Aden وYER افتراضيان مقترحان). لا تغيير الإصدارات أو ادعاء توافق قبل TASK-M01-001. لا شبكة محلية خارجية أو بيانات عملاء حقيقية أثناء الاختبار.

## أدوات M01 الفعلية
[تقرير التشغيل](../implementation/M01-BOOTSTRAP.md) يملك حالة الاختبار. `scripts/check-environment.ps1` و`setup-local.ps1` و`smoke-local.ps1` متوفرة في فرع M01، لم تُشغّل على Windows. في بيئة Linux المتاحة هنا PHP 8.4.24 وNode 22.16.0 وnpm 10.9.2، بلا Composer أو PostgreSQL؛ اتصال npm غير متاح. لا تعتبر هذه إصدارات جهاز المستخدم. APP_TIMEZONE UTC للتخزين، توطين العرض Asia/Aden عند تنفيذ الإعدادات. الحزم المرئية مؤجلة لحين الحاجة.
