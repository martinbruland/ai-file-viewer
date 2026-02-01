import MarkdownReader from "./components/MarkdownReader/MarkdownReader";
import SyntaxReader from "./components/SyntaxReader/SyntaxReader";
import { textBasedFileTypes } from "./constants/filetypes";
import useFileReader from "./hooks/useFileReader";


interface FileReaderInterface {
    file: File;
}

const FileReaderModule = ({ file }: FileReaderInterface) => {

    const { fileContent, fileType, fileExtension } = useFileReader(file);

    const isImage = fileType === "image";
    const isMarkdown = fileExtension === "md" || fileExtension === "markdown";
    const isText = fileType && textBasedFileTypes.includes(fileType);
    const isCode = isText && !isMarkdown;
    const isUnsupported = !isImage && !isMarkdown && !isCode;
    const isUnknown = !fileType;

    return (
        <>
            {/* Render Image */}
            {fileContent && isImage && (
                <img
                    src={fileContent.toString()}
                    alt={file.name}
                    className="w-full aspect-auto"
                />
            )}

            {/* Render Markdown */}
            {fileContent && isMarkdown && (
                <MarkdownReader content={fileContent.toString()} />
            )}

            {/* Render Code (Syntax Highlighting) */}
            {fileContent && isCode && (
                <SyntaxReader content={fileContent.toString()} type={fileExtension} />
            )}

            {/* Render Plain Text (Unsupported text file types) */}
            {fileContent && isUnsupported && (
                <pre className="p-2 bg-gray-100 rounded overflow-auto text-xs">
                    {fileContent.toString()}
                </pre>
            )}

            {/* Fallback for unsupported files */}
            {fileContent && isUnknown && (
                <p className="text-gray-500">File loaded successfully, but preview is unavailable.</p>
            )}
        </>
    );
};

export default FileReaderModule;