export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/queenchufellevo-chat";

export const OPEN_CHAT_EVENT = "qell-open-chat";
export const PREFILL_CALC_EVENT = "qell-prefill-calc";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToCalculator(preset?: { origin?: string; destination?: string }) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_CALC_EVENT, { detail: preset }));
  }
  const el = document.getElementById("calculadora-enchufes");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calculadora/";
  }
}
