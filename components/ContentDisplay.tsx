import React from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';

interface ContentDisplayProps {
  content: string;
}

const ContentDisplay: React.FC<ContentDisplayProps> = ({ content }) => {
  return (
    <div className="prose prose-invert max-w-none prose-neutral text-gray-300 leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h1: ({node, ...props}) => <h1 className="text-3xl font-bold text-cyan-300 border-b border-gray-700 pb-2 mb-4 mt-6 first:mt-0" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-2xl font-bold text-cyan-300 border-b border-gray-700 pb-2 mb-4 mt-6" {...props} />,
          h3: ({node, ...props}) => <h3 className="text-xl font-bold text-cyan-400 mb-3 mt-5" {...props} />,
          p: ({node, ...props}) => <p className="mb-4" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
          ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2" {...props} />,
          li: ({node, ...props}) => <li className="pl-2" {...props} />,
          blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-cyan-400 pl-4 italic text-gray-400 my-4" {...props} />,
          code: ({node, inline, className, children, ...props}) => {
            if (inline) {
              return <code className="bg-gray-700/50 text-amber-300 rounded-md px-1.5 py-0.5 font-mono" {...props}>{children}</code>;
            }
            const match = /language-(\w+)/.exec(className || '');
            return <code className={className} {...props}>{children}</code>
          },
          pre: ({node, ...props}) => <pre className="bg-black/50 p-4 rounded-lg shadow-inner overflow-x-auto" {...props} />,
          table: ({node, ...props}) => <table className="w-full my-6 border-collapse text-left" {...props} />,
          thead: ({node, ...props}) => <thead className="bg-gray-800/50" {...props} />,
          th: ({node, ...props}) => <th className="p-3 font-semibold border border-gray-700" {...props} />,
          td: ({node, ...props}) => <td className="p-3 border border-gray-700 align-top" {...props} />,
          tr: ({node, ...props}) => <tr className="even:bg-gray-900/50" {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default ContentDisplay;