import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap max-w-2xl text-center">
        <span className="inline-flex rounded-full bg-[#f2c598] px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#162130]">
          Error 404 · Página no encontrada
        </span>
        <h1 className="mt-5 font-display text-4xl font-black tracking-tight text-[#162130] sm:text-5xl">
          Ese enchufe no existe en nuestra red
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3a495c]">
          La ruta que buscas no está disponible o ha cambiado. Puedes usar nuestra calculadora interactiva Origen → Destino para consultar la compatibilidad eléctrica de más de 195 países.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#162130] px-6 py-3 text-sm font-extrabold text-[#faf5ee] hover:bg-[#24364d]"
          >
            Volver al Inicio
          </Link>
          <Link
            href="/calculadora/"
            className="rounded-full border border-[#162130]/20 bg-white px-6 py-3 text-sm font-extrabold text-[#162130] hover:border-[#162130]"
          >
            Abrir Calculadora de Enchufes
          </Link>
        </div>
      </div>
    </section>
  );
}
