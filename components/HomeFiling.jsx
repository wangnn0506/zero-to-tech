"use client";

import { usePathname } from "next/navigation";

export default function HomeFiling() {
  if (usePathname() !== "/") return null;

  return (
    <p className="footer-filing" lang="zh-CN">
      <a href="https://beian.mps.gov.cn/web/business/businessHome/website" target="_blank" rel="noopener noreferrer">
        浙ICP备2026107231号-1
      </a>
    </p>
  );
}
