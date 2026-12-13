"use client";

import { useState } from "react";
import { useLanguage } from "./Language";
import Icon from "./Icon";

export default function CopyEmail({email, compact=false}) {
  const [status, setStatus] = useState("");
  const english = useLanguage().language === "en";
  const label = english ? "Copy email address" : "复制邮箱";
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return <span className="copy-wrap">
    <button type="button" onClick={copy} className={compact ? "social-button" : "contact-button"} aria-label={`${label} ${email}`} title={label}><Icon name="mail"/>{!compact && email}</button>
    <span className="feedback" role="status">{status === "copied" ? (english ? "Copied" : "已复制") : status === "manual" ? email : ""}</span>
  </span>;
}
