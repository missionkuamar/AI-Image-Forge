// src/components/HistoryEntry.jsx
import React from 'react';

const HistoryEntry = ({ entry }) => {
  if (entry.type === 'command') {
    return (
      <div className="flex flex-wrap items-start gap-2 border-l-2 border-[#2aff2a]/40 pl-2 py-1">
        <div className="flex-shrink-0 text-[#2aff2a] font-mono text-sm">
          <span>└─[$]</span>
          <span className="mx-1 text-[#88ff88]">[{entry.dir || '~'}]</span>
        </div>
        <div className="text-[#d0ffd0] font-mono text-sm break-all">
          {entry.content}
        </div>
      </div>
    );
  }
  
  if (entry.type === 'response') {
    return (
      <div className="ml-0 md:ml-6 pl-2 border-l border-[#2aff2a]/30 py-1 response-text">
        {typeof entry.content === 'string' ? (
          <div className="whitespace-pre-wrap break-words">{entry.content}</div>
        ) : (
          <div>{entry.content}</div>
        )}
      </div>
    );
  }
  
  // system message (welcome etc)
  return (
    <div className="text-[#88ff88]/80 font-mono text-sm italic border-b border-[#2aff2a]/20 pb-1 mb-1">
      ⚡ {entry.content}
    </div>
  );
};

export default HistoryEntry;