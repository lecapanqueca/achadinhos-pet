export type Tom = "carinhoso" | "urgente" | "seco";

export interface EmojiOption {
  emoji: string;
  defaultOn: boolean;
}

export interface ProdutoInfo {
  nome: string;
  precoDe: string;
  precoPor: string;
  link: string;
  cupom: string;
}

export interface EstiloInfo {
  tom: Tom;
  emojis: string[];
}
