import { EMOJI_OPTIONS } from "../config";
import type { Tom } from "../types";

interface StyleFormProps {
  tom: Tom;
  emojis: string[];
  onTomChange: (tom: Tom) => void;
  onToggleEmoji: (emoji: string) => void;
}

export function StyleForm({ tom, emojis, onTomChange, onToggleEmoji }: StyleFormProps) {
  return (
    <div className="mt-4 rounded-xl border border-border bg-white p-6 shadow-card">
      <div className="mb-[1.1rem] flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink-tertiary before:block before:h-[3px] before:w-3 before:rounded-sm before:bg-brand-accent before:content-['']">
        Estilo da mensagem
      </div>

      <div>
        <label htmlFor="tom" className="mb-1.5 block text-[0.78rem] font-medium text-ink-secondary">
          Tom
        </label>
        <select
          id="tom"
          value={tom}
          onChange={(e) => onTomChange(e.target.value as Tom)}
          className="select-arrow w-full cursor-pointer appearance-none rounded-md border-[1.5px] border-border bg-white px-3.5 py-2.5 pr-9 font-sans text-[0.875rem] text-ink-primary outline-none transition-[border-color,box-shadow] duration-150 focus:border-brand-primary focus:shadow-[0_0_0_3px_rgba(27,169,122,0.12)]"
        >
          <option value="carinhoso">🐱 Carinhoso — amor pelos pets</option>
          <option value="urgente">🔥 Urgente — corre que acaba!</option>
          <option value="seco">📦 Direto ao ponto</option>
        </select>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-[0.78rem] font-medium text-ink-secondary">Emojis extras</label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {EMOJI_OPTIONS.map(({ emoji }) => {
            const ativo = emojis.includes(emoji);
            return (
              <span
                key={emoji}
                onClick={() => onToggleEmoji(emoji)}
                className={`cursor-pointer select-none rounded-sm border-[1.5px] px-[7px] py-[5px] text-[19px] leading-none transition-all duration-[130ms] ${
                  ativo
                    ? "border-brand-primary bg-brand-primary-light"
                    : "border-border bg-page hover:border-brand-primary hover:bg-brand-primary-light"
                }`}
              >
                {emoji}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
