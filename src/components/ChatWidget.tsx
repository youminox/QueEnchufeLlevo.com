"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatAmazonFetchedAt } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  title: string;
  badge?: string | null;
  category?: string | null;
  asin?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
  region?: AmazonStoreRegion;
  live?: boolean;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor eléctrico de viajes de QueEnchufeLlevo.com. Dime desde qué país sales, adónde viajas y qué dispositivos llevas (móvil, portátil, Dyson, plancha de pelo, CPAP...) y te digo exactamente qué enchufe, adaptador o convertidor necesitas.";

const INITIAL_SUGGESTIONS = [
  "¿Qué enchufe necesito para viajar a Japón o EE. UU. desde España?",
  "¿Puedo usar mi Dyson Airwrap o plancha GHD en otro voltaje?",
  "¿Qué adaptador GaN o power bank (<100Wh) me recomiendas para avión?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qell-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const detail = (ev as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qell-region-change", onRegionChange);

    try {
      let vid = localStorage.getItem("qell_visitor_id");
      if (!vid) {
        vid = `qell-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qell_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener("qell-region-change", onRegionChange);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackChatProductClick(prod: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: prod.asin || "chat-amazon-product",
        article_title: prod.title,
        category: prod.category || "chat-product",
        target_url: prod.url,
        page_url: window.location.href,
      });
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never block navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const products: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply, recommended_products: products },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o usa nuestra Calculadora Interactiva Origen → Destino arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, consulta nuestra Calculadora Interactiva para comprobar el enchufe y voltaje de tu destino.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[540px] w-[375px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#162130]/15 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#162130] px-4 py-3 text-[#faf5ee]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f2c598] text-xs font-black text-[#162130]">
                🔌
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor QueEnchufeLlevo
                </p>
                <p className="font-mono text-[10px] text-[#f2c598]">
                  En línea · Enchufes, Voltaje &amp; Amazon {region}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-[#f2c598] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf5ee] p-3.5 text-xs">
            {messages.map((m, idx) => {
              const liveESWithTimestamp =
                m.recommended_products?.find(
                  (p) => p.region === "ES" && p.live && p.price_display && p.fetched_at
                )?.fetched_at || null;

              return (
                <div key={idx} className="space-y-2">
                  <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[#162130] text-[#faf5ee]"
                          : "border border-[#e6d7c6] bg-white text-[#162130] shadow-xs"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {m.role === "assistant" &&
                    m.recommended_products &&
                    m.recommended_products.length > 0 && (
                      <div className="space-y-2 pl-1">
                        {m.recommended_products.map((prod, pIdx) => {
                          const isLiveES = prod.region === "ES" && prod.live === true;
                          const showLivePrice =
                            isLiveES && Boolean(prod.price_display) && !prod.is_out_of_stock;

                          return (
                            <div
                              key={`${prod.asin || prod.title}-${pIdx}`}
                              className="flex items-center gap-2.5 rounded-2xl border border-[#e6d7c6] bg-white p-2.5 shadow-xs"
                            >
                              {isLiveES && prod.image_url && (
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#f0e4d6] bg-white p-1">
                                  <img
                                    src={prod.image_url}
                                    alt={prod.title}
                                    loading="lazy"
                                    onError={(e) => {
                                      (e.currentTarget.parentElement as HTMLElement).style.display =
                                        "none";
                                    }}
                                    className="max-h-full max-w-full object-contain"
                                  />
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                {prod.badge && (
                                  <span className="inline-block rounded-full bg-[#f2c598]/60 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#162130]">
                                    {prod.badge}
                                  </span>
                                )}
                                <p className="mt-0.5 line-clamp-2 font-display text-[12px] font-black leading-snug text-[#162130]">
                                  {prod.title}
                                </p>

                                {/* Strict Hybrid Mode: live price/discount/stock ONLY when region === "ES" && live === true */}
                                {showLivePrice && (
                                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                    <span className="font-mono text-xs font-black text-[#162130]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !== prod.price_display && (
                                        <span className="font-mono text-[10px] text-[#5d6c7e] line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {prod.savings_percentage && prod.savings_percentage > 0 && (
                                      <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                        -{prod.savings_percentage}%
                                      </span>
                                    )}
                                    {prod.in_stock && (
                                      <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-800">
                                        ✓ En stock
                                      </span>
                                    )}
                                  </div>
                                )}

                                {isLiveES && prod.is_out_of_stock && (
                                  <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-extrabold text-amber-900">
                                    Temporalmente sin stock
                                  </span>
                                )}

                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackChatProductClick(prod)}
                                  className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#162130] px-2.5 py-1 text-[10px] font-extrabold text-[#faf5ee] hover:bg-[#24364d] transition-colors"
                                >
                                  <span>
                                    {prod.region === "US"
                                      ? "Ver en Amazon USA/Latam →"
                                      : "Ver en Amazon.es →"}
                                  </span>
                                </a>
                              </div>
                            </div>
                          );
                        })}

                        {liveESWithTimestamp && (
                          <p className="px-1 text-[9px] text-[#5d6c7e]">
                            Precios de Amazon.es actualizados el{" "}
                            {formatAmazonFetchedAt(liveESWithTimestamp)}. Sujetos a cambios.
                          </p>
                        )}
                      </div>
                    )}
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e6d7c6] bg-white px-3.5 py-2 text-[#5d6c7e]">
                  Verificando estándar IEC, voltaje y compatibilidad...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e6d7c6] bg-white px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#e6d7c6] bg-[#faf5ee] px-2.5 py-1 text-[10px] font-semibold text-[#162130] hover:bg-[#f2c598]/45 transition-colors cursor-pointer text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-[#e6d7c6] bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Viajo de México a Italia con plancha..."
              className="flex-1 rounded-full border border-[#e6d7c6] bg-[#faf5ee] px-3.5 py-2 text-xs text-[#162130] placeholder:text-[#7c8b9e] focus:border-[#d95d39] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#162130] px-4 py-2 text-xs font-extrabold text-[#faf5ee] hover:bg-[#24364d] disabled:opacity-45 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-[#162130] px-4 py-3 text-xs font-extrabold text-[#faf5ee] shadow-xl hover:bg-[#24364d] transition-transform hover:-translate-y-0.5 cursor-pointer"
          aria-label="Abrir chat asesor de enchufes"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f2c598] text-xs text-[#162130]">
            🔌
          </span>
          <span>¿Qué enchufe llevo?</span>
        </button>
      )}
    </div>
  );
}
