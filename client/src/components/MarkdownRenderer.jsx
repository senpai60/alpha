import React, { useState } from 'react';
import { parseMarkdown } from '../utils/markdownParser';
import { IoCopyOutline, IoCheckmark } from 'react-icons/io5';

const MarkdownRenderer = ({ content }) => {
  const [copiedId, setCopiedId] = useState(null);

  if (!content) return null;

  // Split content by triple backtick code blocks: ```lang\ncode\n```
  const parts = content.split(/(```[\s\S]*?```)/g);

  const handleCopy = (codeText, blockId) => {
    navigator.clipboard.writeText(codeText);
    setCopiedId(blockId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="markdown-body text-sm leading-relaxed">
      {parts.map((part, idx) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          // Extract block code details
          const lines = part.split('\n');
          const firstLine = lines[0]; // e.g. "```javascript"
          const lang = firstLine.replace('```', '').trim() || 'code';
          
          // Join the middle lines, omitting the first (```lang) and last (```)
          const codeText = lines.slice(1, lines.length - 1).join('\n');
          const blockId = `block-${idx}`;

          return (
            <div key={idx} className="my-4 rounded-lg overflow-hidden border border-white/5 bg-zinc-950 font-mono text-xs">
              {/* Code block Header */}
              <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-white/5 text-zinc-400 select-none">
                <span className="text-[10px] font-semibold uppercase tracking-wider">{lang}</span>
                <button
                  onClick={() => handleCopy(codeText, blockId)}
                  className="flex items-center space-x-1 hover:text-white transition-colors"
                >
                  {copiedId === blockId ? (
                    <>
                      <IoCheckmark className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-[10px] text-emerald-500 font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <IoCopyOutline className="w-3.5 h-3.5" />
                      <span className="text-[10px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
              {/* Code Content */}
              <pre className="p-4 overflow-x-auto text-amber-100 font-mono leading-relaxed select-text">
                <code>{codeText}</code>
              </pre>
            </div>
          );
        } else {
          // Parse standard inline markdown and paragraph structures
          return <React.Fragment key={idx}>{parseMarkdown(part)}</React.Fragment>;
        }
      })}
    </div>
  );
};

export default MarkdownRenderer;
