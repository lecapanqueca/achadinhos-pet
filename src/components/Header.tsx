export function Header() {
  return (
    <header className="bg-gradient-to-br from-brand-primary to-brand-primary-dark px-4 py-6 text-white sm:px-8 sm:pb-7 sm:pt-6">
      <div className="mx-auto flex max-w-[880px] items-center gap-3.5">
        <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center overflow-hidden rounded-md bg-transparent">
          <img src="/icon-logo.png" alt="Logo" className="h-full w-full object-cover rounded-md bg-transparent" />
        </div>
        <div>
          <h1 className="text-[1.2rem] font-bold tracking-tight">Gerador de Achadinhos Pet</h1>
          <p className="mt-0.5 text-[0.825rem] opacity-80">Ferramenta de divulgação para afiliados</p>
          <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/[0.18] px-3 py-1 text-[0.78rem] font-medium">
            💚 ONG Amigos Salvando Amigos
          </div>
        </div>
      </div>
    </header>
  );
}
