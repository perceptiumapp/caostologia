import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#050505' }}>
      <div className="text-center px-5 max-w-md">
        <div className="mb-8">
          <span className="text-6xl font-display font-light text-[#C6A15B]/40">404</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-display font-light text-[#F3EAD8] mb-4">
          Página não encontrada
        </h1>

        <p className="text-sm text-[#A7A29A] mb-8 leading-relaxed">
          A página que você está procurando não existe ou foi movida.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 text-xs font-sans font-medium tracking-[0.12em] uppercase border border-[#C6A15B] text-[#C6A15B] hover:bg-[#C6A15B]/8 transition-all duration-300"
          >
            Voltar ao Início
          </Link>
          <Link
            href="/contato"
            className="px-6 py-3 text-xs font-sans font-medium tracking-[0.12em] uppercase border border-[#A7A29A]/15 text-[#A7A29A] hover:text-[#E6D3A4] hover:border-[#C6A15B]/30 transition-all duration-300"
          >
            Contato
          </Link>
        </div>
      </div>
    </div>
  )
}
