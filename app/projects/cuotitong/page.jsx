import Link from "next/link";

export const metadata = {
  title: "iMath",
  alternates: { canonical: "https://nangoo.cn/projects/imath" },
  robots: { index: false, follow: true },
};

export default function LegacyProjectPage() {
  return <>
    <meta httpEquiv="refresh" content="0;url=/projects/imath" />
    <p className="wrap"><Link href="/projects/imath">前往 iMath 高中数学工作台 →</Link></p>
  </>;
}
