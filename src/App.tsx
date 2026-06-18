import { useMemo, useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ProductForm } from "./components/ProductForm";
import { StyleForm } from "./components/StyleForm";
import { WhatsAppPreview } from "./components/WhatsAppPreview";
import { EMOJI_OPTIONS } from "./config";
import type { ProdutoInfo, Tom } from "./types";
import { generateMessage } from "./utils";

const EMOJIS_INICIAIS = EMOJI_OPTIONS.filter((e) => e.defaultOn).map((e) => e.emoji);

export default function App() {
  const [produto, setProduto] = useState<ProdutoInfo>({
    nome: "",
    precoDe: "",
    precoPor: "",
    link: "",
    cupom: "",
  });
  const [tom, setTom] = useState<Tom>("carinhoso");
  const [emojis, setEmojis] = useState<string[]>(EMOJIS_INICIAIS);

  function handleProdutoChange(campo: keyof ProdutoInfo, valor: string) {
    setProduto((prev) => ({ ...prev, [campo]: valor }));
  }

  function handleToggleEmoji(emoji: string) {
    setEmojis((prev) => (prev.includes(emoji) ? prev.filter((e) => e !== emoji) : [...prev, emoji]));
  }

  const mensagem = useMemo(
    () => generateMessage({ ...produto, tom, emojis }),
    [produto, tom, emojis]
  );

  return (
    <div className="min-h-screen bg-page text-ink-primary flex flex-col">
      <Header />

      <main className="flex-1 mx-auto grid max-w-[880px] grid-cols-1 items-start gap-5 px-4 py-7 pb-12 sm:grid-cols-2 sm:px-5">
        <section>
          <ProductForm produto={produto} onChange={handleProdutoChange} />
          <StyleForm tom={tom} emojis={emojis} onTomChange={setTom} onToggleEmoji={handleToggleEmoji} />
        </section>

        <WhatsAppPreview mensagem={mensagem} />
      </main>

      <Footer />
    </div>
  );
}
