import Image from "next/image";

export function BrandLogo() {
  return (
    <div className="brand">
      <Image src="/brand/company-mark.webp" alt="" width={58} height={58} unoptimized />
      <div>
        <span className="brand-name">الريادة كنترول</span>
        <span className="brand-caption">للخدمات البيئية</span>
      </div>
    </div>
  );
}
