import React from "react";

export function formatMarkdown(text: string): React.ReactNode {
  if (!text) return "";

  // Split by links: [text](url)
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    const plainText = text.substring(lastIndex, match.index);
    if (plainText) {
      parts.push(...formatInlineStyles(plainText));
    }
    const linkText = match[1];
    const linkUrl = match[2];
    
    if (linkUrl.startsWith("/")) {
      parts.push(
        <a key={match.index} href={linkUrl} className="text-amber-accent hover:underline font-semibold">
          {formatInlineStyles(linkText)}
        </a>
      );
    } else {
      parts.push(
        <a key={match.index} href={linkUrl} target="_blank" rel="noopener noreferrer" className="text-amber-accent hover:underline font-semibold">
          {formatInlineStyles(linkText)}
        </a>
      );
    }
    lastIndex = linkRegex.lastIndex;
  }

  const remainingText = text.substring(lastIndex);
  if (remainingText) {
    parts.push(...formatInlineStyles(remainingText));
  }

  return <>{parts}</>;
}

function formatInlineStyles(text: string): React.ReactNode[] {
  // Split by bold `**`
  const boldParts = text.split(/\*\*([^*]+)\*\*/g);
  return boldParts.flatMap((part, idx): React.ReactNode[] => {
    if (idx % 2 === 1) {
      const strongEl: React.ReactNode = (
        <strong key={`b-${idx}`} className="font-semibold text-primary-text">
          {formatItalics(part)}
        </strong>
      );
      return [strongEl];
    }
    return formatItalics(part);
  });
}

function formatItalics(text: string): React.ReactNode[] {
  // Split by italic `*`
  const italicParts = text.split(/\*([^*]+)\*/g);
  return italicParts.map((part, idx): React.ReactNode => {
    if (idx % 2 === 1) {
      return <em key={`i-${idx}`} className="italic text-primary-text/90">{part}</em>;
    }
    return part;
  });
}
