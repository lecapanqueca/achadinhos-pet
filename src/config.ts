import type { EmojiOption } from "./types";

export const CONFIG = {
  nome: "ONG Amigos Salvando Amigos",
  descricaoOng: "mais de 50 gatinhos resgatados",
  rodapeCarinhoso:
    "A ONG *Amigos Salvando Amigos* cuida de mais de 50 gatinhos resgatados. Cada compra pelo nosso link ajuda a continuar esse trabalho feito com muito amor.",
  rodapeUrgente:
    "Comprando pelo nosso link você apoia a ONG Amigos Salvando Amigos e nossos mais de 50 gatinhos resgatados.",
  rodapeSeco:
    "Compra pelo link apoia a ONG Amigos Salvando Amigos. Promoção por tempo limitado.",
};

export const EMOJI_OPTIONS: EmojiOption[] = [
  { emoji: "🐱", defaultOn: true },
  { emoji: "💛", defaultOn: true },
  { emoji: "🐶", defaultOn: false },
  { emoji: "❤️", defaultOn: false },
  { emoji: "🎁", defaultOn: false },
  { emoji: "✅", defaultOn: false },
  { emoji: "🏷️", defaultOn: false },
  { emoji: "⭐", defaultOn: false },
];
