import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';

interface SyntaxReaderInterface {
    content: string;
    type: string | undefined;
}

const SyntaxReader = ({ content, type }: SyntaxReaderInterface) => {
    return (
        <SyntaxHighlighter style={vscDarkPlus} customStyle={{margin: "0"}} language={type} className={"rounded-md"}>
            {content}
        </SyntaxHighlighter>
    );
};

export default SyntaxReader;