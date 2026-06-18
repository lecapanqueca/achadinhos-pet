import React from "react";

/**
 * Converte a marcação estilo WhatsApp (*negrito*, ~tachado~, _itálico_)
 * em elementos React, linha a linha — sem usar dangerouslySetInnerHTML.
 */
export function FormattedMessage({ text }: { text: string }) {
  const linhas = text.split("\n");

  return (
    <>
      {linhas.map((linha, i) => (
        <React.Fragment key={i}>
          {parseInline(linha)}
          {i < linhas.length - 1 && <br />}
        </React.Fragment>
      ))}
    </>
  );
}

function parseInline(linha: string): React.ReactNode[] {
  const partes = linha.split(/(\*[^*]+\*|~[^~]+~|_[^_]+_)/g);

  return partes.map((parte, i) => {
    if (parte.startsWith("*") && parte.endsWith("*") && parte.length > 1) {
      return <strong key={i}>{parte.slice(1, -1)}</strong>;
    }
    if (parte.startsWith("~") && parte.endsWith("~") && parte.length > 1) {
      return <s key={i}>{parte.slice(1, -1)}</s>;
    }
    if (parte.startsWith("_") && parte.endsWith("_") && parte.length > 1) {
      return <em key={i}>{parte.slice(1, -1)}</em>;
    }
    return <React.Fragment key={i}>{parte}</React.Fragment>;
  });
}
