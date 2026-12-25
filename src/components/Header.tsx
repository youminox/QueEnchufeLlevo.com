"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qell-region-change", onChange);
    return () => window.removeEventListener("qell-region-change", onChange);
  }, []);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#162130]/10 bg-[#faf5ee]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#162130] text-sm font-black text-[#f2c598] shadow-sm transition-transform group-hover:scale-105">
            🔌
          </span>
          <span className="font-display text-xl font-black tracking-tight text-[#162130] lowercase">
            queenchufellevo<span className="text-[#d95d39]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          <Link
            href="/calculadora/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#162130] hover:bg-[#f2c598]/55 transition-colors"
          >
            Calculadora de Enchufes
          </Link>
          <Link
            href="/categoria/adaptadores-universales/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a495c] hover:bg-[#f2c598]/55 hover:text-[#162130] transition-colors"
          >
            Adaptadores
          </Link>
          <Link
            href="/categoria/convertidores-de-voltaje/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a495c] hover:bg-[#f2c598]/55 hover:text-[#162130] transition-colors"
          >
            Voltaje
          </Link>
          <Link
            href="/categoria/cargadores-gan-viaje/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a495c] hover:bg-[#f2c598]/55 hover:text-[#162130] transition-colors"
          >
            Cargadores GaN
          </Link>
          <Link
            href="/categoria/enchufes-por-pais/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a495c] hover:bg-[#f2c598]/55 hover:text-[#162130] transition-colors"
          >
            Países
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#3a495c] hover:bg-[#f2c598]/55 hover:text-[#162130] transition-colors"
          >
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-[#162130]/15 bg-[#f6ede2] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Tienda Amazon preferida"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#162130] text-[#faf5ee]"
                  : "text-[#3a495c] hover:text-[#162130]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#162130] text-[#faf5ee]"
                  : "text-[#3a495c] hover:text-[#162130]"
              }`}
            >
              US/Latam
            </button>
          </div>

          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#162130] px-4 py-2 text-xs font-extrabold text-[#faf5ee] hover:bg-[#24364d] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#162130]/15 bg-white text-sm font-bold text-[#162130] lg:hidden cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#162130]/10 bg-[#faf5ee] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-bold text-[#162130]">
            <Link href="/calculadora/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#f2c598]/60 px-3.5 py-2.5">
              🌍 Calculadora de Enchufes Origen → Destino
            </Link>
            <Link href="/categoria/adaptadores-universales/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🔌 Adaptadores Universales GaN
            </Link>
            <Link href="/categoria/adaptadores-por-tipo-enchufe/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🌍 Adaptadores por Clavija (Tipo A–O)
            </Link>
            <Link href="/categoria/convertidores-de-voltaje/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⚡ Convertidores de Voltaje 220V ↔ 110V
            </Link>
            <Link href="/categoria/cargadores-gan-viaje/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🔋 Cargadores GaN Multipuerto
            </Link>
            <Link href="/categoria/baterias-externas-avion/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ✈️ Power Banks para Avión (&lt; 100 Wh)
            </Link>
            <Link href="/categoria/enchufes-por-pais/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🗺️ Enchufes por País
            </Link>
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
