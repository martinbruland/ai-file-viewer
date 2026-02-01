import ReactMarkdown, { Components } from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

const components: Components = {
  h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mt-0 mb-4" {...props} />,
  h2: ({ node, ...props }) => <h2 className="text-xl font-bold mt-0 mb-4" {...props} />,
  h3: ({ node, ...props }) => <h3 className="text-lg font-bold mt-0 mb-4" {...props} />,
  p: ({ node, ...props }) => <p className="text-base mt-0 mb-4" {...props} />,
  blockquote: ({ node, ...props }) => (
    <blockquote className="border-l-4 pl-4 text-gray-600 italic my-4" {...props} />
  ),
  ul: ({ node, ...props }) => <ul className="pl-5 mt-0 mb-4 list-disc" {...props} />,
  li: ({ node, ...props }) => <li className="my-1" {...props} />,
  a: ({ node, ...props }) => <a className="text-blue-600 underline" {...props} />,
  img: ({ node, ...props }) => <img className="max-w-full rounded my-4" {...props} />,
  code({ className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || '');
    return match ? (
      <SyntaxHighlighter
        style={vscDarkPlus}
        language={match[1]}
        PreTag="div"
        className={"rounded-md"}
        customStyle={{margin: "0"}}
      >
        {String(children).trim()}
      </SyntaxHighlighter>
    ) : (
      <code
        style={{
          backgroundColor: '#f5f5f5',
          padding: '2px 4px',
          borderRadius: '4px',
        }}
        className={className}
        {...props}
      >
        {children}
      </code>
    );
  },
};

interface Interface {
  content: string;
}

const MarkdownReader = ({ content }: Interface) => {
  
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={components}
    >
      {content}
    </ReactMarkdown>
  )
};

export default MarkdownReader;