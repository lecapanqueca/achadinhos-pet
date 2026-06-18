import type { ProdutoInfo } from "../types";

interface ProductFormProps {
  produto: ProdutoInfo;
  onChange: (campo: keyof ProdutoInfo, valor: string) => void;
}

const inputClass =
  "w-full rounded-md border-[1.5px] border-border bg-white px-3.5 py-2.5 font-sans text-[0.875rem] text-ink-primary outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink-tertiary focus:border-brand-primary focus:shadow-[0_0_0_3px_rgba(27,169,122,0.12)]";

const labelClass = "mb-1.5 block text-[0.78rem] font-medium text-ink-secondary";

export function ProductForm({ produto, onChange }: ProductFormProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-card">
      <div className="card-title mb-[1.1rem] flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink-tertiary before:block before:h-[3px] before:w-3 before:rounded-sm before:bg-brand-accent before:content-['']">
        Informações do produto
      </div>

      <div>
        <label htmlFor="nome" className={labelClass}>
          Nome do produto
        </label>
        <input
          id="nome"
          type="text"
          className={inputClass}
          placeholder="ex: Ração Premium para Gatos Castrados 10kg"
          value={produto.nome}
          onChange={(e) => onChange("nome", e.target.value)}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 items-end gap-3">
        <div>
          <label htmlFor="preco_de" className={labelClass}>
            Preço original (R$)
          </label>
          <input
            id="preco_de"
            type="number"
            step="0.01"
            className={inputClass}
            placeholder="129,90"
            value={produto.precoDe}
            onChange={(e) => onChange("precoDe", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="preco_por" className={labelClass}>
            Preço com desconto (R$)
          </label>
          <input
            id="preco_por"
            type="number"
            step="0.01"
            className={inputClass}
            placeholder="89,90"
            value={produto.precoPor}
            onChange={(e) => onChange("precoPor", e.target.value)}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="link" className={labelClass}>
          Link de afiliado
        </label>
        <input
          id="link"
          type="url"
          className={inputClass}
          placeholder="https://s.shopee.com.br/..."
          value={produto.link}
          onChange={(e) => onChange("link", e.target.value)}
        />
      </div>

      <div className="mt-4">
        <label htmlFor="cupom" className={labelClass}>
          Cupom de desconto <span className="font-normal text-ink-tertiary">(opcional)</span>
        </label>
        <input
          id="cupom"
          type="text"
          className={`${inputClass} uppercase`}
          placeholder="ex: PETSHOP10"
          value={produto.cupom}
          onChange={(e) => onChange("cupom", e.target.value)}
        />
      </div>
    </div>
  );
}
