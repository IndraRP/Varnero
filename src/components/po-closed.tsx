import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SiShopee } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";

const SHOPEE_URL = "https://shopee.co.id/shop/597783876";

export default function POClosedPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* TOP BAR / BACK NAVIGATION */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-black/80 px-6 py-4 backdrop-blur-md md:px-10">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all group-hover:border-white group-hover:bg-white group-hover:text-black">
            ←
          </span>
          <span>Kembali</span>
        </button>

        <span className="text-[10px] font-mono tracking-[0.3em] text-white/40">
          VARNERO / NOTICE
        </span>
      </header>

      {/* MAIN CONTENT */}
      <main className="relative flex flex-1 items-center justify-center px-4 py-16 overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-white/[0.04] blur-[120px]" />

        <div className="relative w-full max-w-lg overflow-hidden border border-white/10 bg-[#0b0b0b] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.8)] sm:p-12">
          {/* Top Accent Line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          {/* Status Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
              Pre-Order Ended
            </span>
          </div>

          {/* Icon */}
          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
            <SiShopee className="h-8 w-8 text-white" />
          </div>

          {/* Title */}
          <h1 className="mb-4 text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-4xl">
            PO Telah Selesai<span className="text-white/30">.</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mb-8 max-w-sm text-sm leading-7 text-white/55">
            Mohon maaf, periode Pre-Order sudah ditutup. Anda tetap dapat memesan
            produk Varnero langsung melalui toko resmi kami di Shopee.
          </p>

          <div className="mb-8 h-px w-full bg-white/10" />

          {/* Primary CTA: Shopee */}
          <a
            href={SHOPEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mb-3 flex w-full items-center justify-between bg-white px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-black transition-all duration-300 hover:bg-white/90 active:scale-[0.99]"
          >
            <span className="flex items-center gap-3">
              <SiShopee className="h-4 w-4" />
              Pesan di Shopee
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Secondary CTA: Back to Home */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex w-full items-center justify-center border border-white/15 bg-transparent px-6 py-4 text-[10px] font-medium uppercase tracking-[0.25em] text-white/70 transition-all duration-300 hover:border-white/40 hover:bg-white/[0.04] hover:text-white"
          >
            Kembali ke Beranda
          </button>

          <p className="pt-6 text-[9px] uppercase tracking-[0.3em] text-white/25">
            Varnero Official Store
          </p>
        </div>
      </main>
    </div>
  );
}
