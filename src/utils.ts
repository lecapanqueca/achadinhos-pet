import { CONFIG } from "./config";
import type { ProdutoInfo, Tom } from "./types";

export function fmtPreco(val: number): string {
  return val.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function calcDesconto(de: number, por: number): number | null {
  if (!de || !por || de <= por) return null;
  return Math.round(((de - por) / de) * 100);
}

export function agora(): string {
  const d = new Date();
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

interface GenerateMessageParams extends ProdutoInfo {
  tom: Tom;
  emojis: string[];
}

/**
 * Replica a lógica da função gerar() do script.js original, mas como
 * função pura: recebe o estado do formulário e devolve o texto pronto
 * (com a marcação *negrito*, ~tachado~ e _itálico_ usada no WhatsApp).
 */
export function generateMessage({
  nome,
  precoDe,
  precoPor,
  link,
  cupom,
  tom,
  emojis,
}: GenerateMessageParams): string {
  const nomeTrim = nome.trim();
  const linkTrim = link.trim();
  const cupomTrim = cupom.trim().toUpperCase();
  const de = parseFloat(precoDe);
  const por = parseFloat(precoPor);
  const emojisStr = emojis.join(" ");

  if (!nomeTrim && !linkTrim) return "";

  const temPrecos = !isNaN(de) && !isNaN(por);
  const descPct = temPrecos ? calcDesconto(de, por) : null;

  let msg = "";

  if (tom === "carinhoso") {
    msg += `${emojisStr} *ACHADINHO PARA OS SEUS PETS!* ${emojisStr}\n\n`;
    if (nomeTrim) msg += `📦 ${nomeTrim}\n\n`;
    if (temPrecos) {
      msg += `~De: R$ ${fmtPreco(de)}~\n`;
      msg += `💛 *Por apenas R$ ${fmtPreco(por)}*`;
      if (descPct) msg += ` *(${descPct}% OFF!)*`;
      msg += `\n\n`;
    }
    if (cupomTrim) msg += `🏷️ Use o cupom: *${cupomTrim}*\n\n`;
    if (linkTrim) msg += `🔗 Compre aqui:\n${linkTrim}\n\n`;
    msg += `_${CONFIG.rodapeCarinhoso}_ 🐱💚\n`;
    msg += `\n⚠️ _Promoção por tempo limitado. Consulte o frete para sua região._`;
  } else if (tom === "urgente") {
    msg += `🔥🔥 *OFERTA RELÂMPAGO — CORRE!* 🔥🔥\n\n`;
    if (nomeTrim) msg += `📦 ${nomeTrim}\n\n`;
    if (temPrecos) {
      msg += `~De: R$ ${fmtPreco(de)}~\n`;
      msg += `💥 *AGORA R$ ${fmtPreco(por)}*`;
      if (descPct) msg += ` — *${descPct}% de desconto!*`;
      msg += `\n\n`;
    }
    if (cupomTrim) msg += `🏷️ Cupom: *${cupomTrim}*\n\n`;
    if (linkTrim) msg += `👇 Link do produto:\n${linkTrim}\n\n`;
    msg += `⏳ *Estoque limitado! Não perde!*\n\n`;
    msg += `_${CONFIG.rodapeUrgente}_ 🐱💚`;
  } else {
    if (nomeTrim) msg += `*${nomeTrim}*\n\n`;
    if (temPrecos) {
      msg += `De: R$ ${fmtPreco(de)}\n`;
      msg += `*Por: R$ ${fmtPreco(por)}*`;
      if (descPct) msg += ` (${descPct}% OFF)`;
      msg += `\n\n`;
    }
    if (cupomTrim) msg += `Cupom: *${cupomTrim}*\n\n`;
    if (linkTrim) msg += `Link: ${linkTrim}\n\n`;
    msg += `_${CONFIG.rodapeSeco}_`;
  }

  return msg;
}
