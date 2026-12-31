"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  compact?: boolean;
  className?: string;
  liveUrl?: string | null;
  priceDisplay?: string | null;
  live?: boolean;
  isOutOfStock?: boolean;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  compact = false,
  className = "",
  liveUrl = null,
  priceDisplay = null,
  live = false,
  isOutOfStock = false,
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qell-region-change", onChange);
    return () => window.removeEventListener("qell-region-change", onChange);
  }, []);

  const useLiveES = region === "ES" && live;
  const href =
    useLiveES && liveUrl
      ? liveUrl
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeName = region === "ES" ? "Amazon España" : "Amazon USA/Latam";

  const showLivePriceInCta = useLiveES && Boolean(priceDisplay) && !isOutOfStock;
  const buttonText =
    label ||
    (showLivePriceInCta
      ? `Ver en Amazon.es · ${priceDisplay}`
      : isOutOfStock && useLiveES
        ? "Comprobar en Amazon.es"
        : `Ver en ${storeName}`);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#162130] font-extrabold text-[#faf5ee] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#24364d] ${
        compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-xs sm:text-sm"
      } ${className}`}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f2c598] text-[10px] font-black text-[#162130]">
        →
      </span>
      <span>{buttonText}</span>
    </a>
  );
}
