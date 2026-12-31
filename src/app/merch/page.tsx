import type { Metadata } from 'next';
import { ExternalLink, MessageCircle, ShoppingBag } from 'lucide-react';
import { MerchShowcase } from '@/components/MerchGrid';
import { SOCIAL_LINKS, getMerchWhatsappUrl } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Merch Oficial',
  description: 'Camisetas, moletons e acessórios oficiais da banda Atropina em parceria com a Lado B Store.',
};

export default function MerchPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-16 pb-10 relative">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-5 w-[300px] h-[300px] bg-[#8b0000]/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-20 left-5 w-[240px] h-[240px] bg-[#c8ff00]/5 rounded-full blur-[110px] pointer-events-none z-0" />

      <header className="relative z-10 mb-14 text-center">
        <h1 className="font-heading text-5xl md:text-7xl text-[#c8ff00] text-glow-red uppercase tracking-widest">
          Merch Oficial
        </h1>
        <div className="w-24 h-[1px] bg-[#8b0000] mx-auto mt-4" />
      </header>

      {/* Banner da parceria oficial com a Lado B Store */}
      <section className="relative z-10 mb-14 bg-[#0f0f0f]/60 border border-[#1a1a1a] p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 box-glow-red rounded-sm">
        <div className="text-center lg:text-left max-w-2xl">
          <h2 className="font-heading text-2xl md:text-3xl text-[#c8ff00] uppercase tracking-wider mb-2">
            Venda Oficial — Lado B Store
          </h2>
          <p className="text-[#c8ff00]/80 text-sm md:text-base font-body leading-relaxed">
            Todo o material oficial da Atropina — camisetas, manga longa, moletom e acessórios — é comercializado em parceria com a{' '}
            <strong className="text-[#c8ff00]">Lado B Store</strong>. Clique em qualquer peça para ampliar os detalhes ou finalize seu pedido pelo Instagram (
            <span className="font-mono text-xs md:text-sm">@ladobstore_tt</span>) ou pelo WhatsApp.
          </p>
        </div>

        <div className="shrink-0 w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-3">
          <a
            href={SOCIAL_LINKS.merch}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 lg:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#8b0000] hover:bg-[#b91c1c] text-white font-heading text-sm sm:text-lg tracking-wider sm:tracking-widest uppercase px-4 sm:px-7 py-3 border border-transparent hover:border-[#c8ff00]/40 transition-all duration-300"
          >
            <ShoppingBag size={18} className="shrink-0" />
            <span>Instagram da Lado B Store</span>
            <ExternalLink size={15} className="shrink-0" />
          </a>

          <a
            href={getMerchWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 lg:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#15803d] hover:bg-[#16a34a] text-white border border-[#25D366]/40 hover:border-[#25D366] font-heading text-sm sm:text-lg tracking-wider sm:tracking-widest uppercase px-4 sm:px-7 py-3 transition-all duration-300"
          >
            <MessageCircle size={18} className="shrink-0" />
            <span>WhatsApp da Lado B Store</span>
            <ExternalLink size={15} className="shrink-0" />
          </a>
        </div>
      </section>

      <MerchShowcase />
    </div>
  );
}
