import React from 'react';

/**
 * A simple helper to parse basic Markdown syntax into React elements:
 * - Bold: **text**
 * - Blockquotes: > quote
 * - Inline Code: `code`
 * - Paragraphs: separated by double newlines
 * - Bullet Points: lines starting with * or -
 */
export const parseMarkdown = (text) => {
  if (!text) return null;

  // Split into paragraphs/blocks first
  const blocks = text.split('\n\n');

  return blocks.map((block, bIdx) => {
    // Check if block is a blockquote
    if (block.startsWith('> ')) {
      const quoteText = block.replace(/^>\s+/, '');
      return (
        <blockquote key={bIdx} className="border-l-4 border-mentor-accent pl-4 my-3 italic text-mentor-text-secondary bg-mentor-card/30 py-2 pr-2 rounded-r-md">
          {parseInlineMarkdown(quoteText)}
        </blockquote>
      );
    }

    // Check if block is a bullet list
    if (block.startsWith('* ') || block.startsWith('- ')) {
      const lines = block.split('\n');
      return (
        <ul key={bIdx} className="list-disc pl-5 my-2 space-y-1 text-mentor-text-secondary">
          {lines.map((line, lIdx) => {
            const cleanLine = line.replace(/^[\*\-]\s+/, '');
            return <li key={lIdx}>{parseInlineMarkdown(cleanLine)}</li>;
          })}
        </ul>
      );
    }

    // Code blocks are handled by the main MarkdownRenderer, but inline blocks or paragraphs are here
    return (
      <p key={bIdx} className="mb-3 leading-relaxed text-mentor-text-secondary last:mb-0">
        {parseInlineMarkdown(block)}
      </p>
    );
  });
};

const parseInlineMarkdown = (text) => {
  const parts = [];
  let index = 0;

  // Regular expression to find **bold** and `code`
  const regex = /(\*\*.*?\*\*|`.*?`)/g;
  const matches = [...text.matchAll(regex)];

  if (matches.length === 0) {
    return text;
  }

  matches.forEach((match) => {
    const matchText = match[0];
    const matchIndex = match.index;

    // Add plain text before match
    if (matchIndex > index) {
      parts.push(text.substring(index, matchIndex));
    }

    // Format matches
    if (matchText.startsWith('**') && matchText.endsWith('**')) {
      const content = matchText.substring(2, matchText.length - 2);
      parts.push(<strong key={matchIndex} className="font-bold text-mentor-text">{content}</strong>);
    } else if (matchText.startsWith('`') && matchText.endsWith('`')) {
      const content = matchText.substring(1, matchText.length - 1);
      parts.push(
        <code key={matchIndex} className="px-1.5 py-0.5 rounded bg-mentor-card border border-white/5 font-mono text-sm text-mentor-accent">
          {content}
        </code>
      );
    }

    index = matchIndex + matchText.length;
  });

  // Add remaining plain text
  if (index < text.length) {
    parts.push(text.substring(index));
  }

  return parts;
};
