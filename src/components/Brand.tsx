import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Mansi Roadways home">
      <Image
        src="/logo/mansi-roadways.svg"
        alt="Mansi Roadways"
        width={820}
        height={220}
        priority
      />
    </Link>
  );
}
