import { useState } from "react";
import { agora } from "../utils";
import { FormattedMessage } from "./FormattedMessage";

interface WhatsAppPreviewProps {
  mensagem: string;
}

export function WhatsAppPreview({ mensagem }: WhatsAppPreviewProps) {
  const [copiado, setCopiado] = useState(false);
  const temMensagem = mensagem.trim().length > 0;

  async function copiar() {
    if (!temMensagem) return;
    await navigator.clipboard.writeText(mensagem);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2200);
  }

  return (
    <section className="sticky top-5">
      <div className="rounded-xl border border-border bg-white p-6 shadow-card">
        <div className="mb-[1.1rem] flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink-tertiary before:block before:h-[3px] before:w-3 before:rounded-sm before:bg-brand-accent before:content-['']">
          Prévia — WhatsApp
        </div>

        <div className="min-h-[120px] rounded-lg bg-[#ECE5DD] p-3.5">
          <div className="relative min-h-[80px] rounded-[0_12px_12px_12px] border-l-4 border-brand-accent bg-white px-4 py-3.5 text-[0.84rem] leading-[1.65] text-[#111] shadow-[0_1px_3px_rgba(0,0,0,0.12)]">
            {temMensagem ? (
              <FormattedMessage text={mensagem} />
            ) : (
              <span className="text-[0.84rem] italic text-ink-tertiary">
                Preencha os campos ao lado para ver a mensagem aqui…
              </span>
            )}
          </div>
          <div className="mt-1.5 text-right text-[0.72rem] text-[#92A8A0]">
            {temMensagem ? `${agora()} ✓✓` : ""}
          </div>
        </div>

        <button
          onClick={copiar}
          disabled={!temMensagem}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-md border-none px-4 py-3.5 font-sans text-[0.95rem] font-semibold text-white shadow-btn transition-[background,transform,box-shadow] duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${
            copiado ? "bg-brand-primary shadow-none" : "bg-brand-accent hover:bg-brand-accent-dark hover:shadow-btn-hover"
          }`}
        >
          {copiado ? "✅ Copiado!" : "📋 Copiar mensagem"}
        </button>
        <p className="mt-[7px] text-center text-[0.75rem] text-ink-tertiary">Cole direto no grupo do WhatsApp 🐾</p>
      </div>
    </section>
  );
}
