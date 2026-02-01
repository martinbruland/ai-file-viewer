import { useEffect, useRef, useState } from "react";
import { FileItem } from "../types/types";

interface HookInterface {
    uploaded?: File[]
    onUploadCallback: (file: File) => Promise<void>;
    onRemoveCallback: (file?: File) => Promise<void>;
}

const useFileUpload = ({onUploadCallback, onRemoveCallback, uploaded}: HookInterface) => {

    const fileItems: FileItem[] = uploaded?.map(file => ({
        file,
        uploaded: "success",
    })) || [];

    const [isFolderUpload, setIsFolderUpload] = useState<boolean>(true);

    const [files, setFiles] = useState<FileItem[]>(fileItems);

    const inputRef = useRef<HTMLInputElement>(null);
  
    useEffect(() => {
        if (!inputRef.current) return;
        if (isFolderUpload) {
            inputRef.current.setAttribute("webkitdirectory", "");
            inputRef.current.setAttribute("directory", "");
        } else {
            inputRef.current.removeAttribute("webkitdirectory");
            inputRef.current.removeAttribute("directory");
        }
    }, [isFolderUpload, inputRef]);

    const toggleFolderUpload = () => {
        setIsFolderUpload(!isFolderUpload)
    }

    const toggleSelect = () => {
        if (!inputRef.current) return;
        return inputRef.current.click();
    };

    const toggleUpload = async () => {
        
        setFiles(files.map(file => ({ ...file, uploaded: "loading" })));
    
        for (const [index, fileItem] of files.entries()) {
            try {

                await onUploadCallback(fileItem.file);
    
                setFiles(prevFiles => 
                    prevFiles.map((item, i) => i === index ? { ...item, uploaded: "success" } : item)
                );

            } catch (error) {

                setFiles(prevFiles => 
                    prevFiles.map((item, i) => i === index ? { ...item, uploaded: "error" } : item)
                );

                console.warn("Error uploading file");

            }
        }
    };

    const handleFiles = (fileList: FileList | null) => {
        if (!fileList) return;
    
        const newFiles: FileItem[] = Array.from(fileList).map(file => ({
            file,
            uploaded: "pending",
        }));
    
        setFiles((prevFiles) => {
            const filteredNewFiles = newFiles.filter(newFile => 
                !prevFiles.some(prevFile => {
                    // Use `webkitRelativePath` if available; otherwise, fall back to `name` and `lastModified`
                    const newFilePath = newFile.file.webkitRelativePath || newFile.file.name;
                    const prevFilePath = prevFile.file.webkitRelativePath || prevFile.file.name;
                    
                    return newFilePath === prevFilePath && newFile.file.lastModified === prevFile.file.lastModified;
                })
            );
    
            // Append only unique new files
            return [...prevFiles, ...filteredNewFiles];
        });
    
        // Reset input value to allow re-adding the same file
        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        handleFiles(event.dataTransfer.files);
    }

    const handleClick = (event: React.ChangeEvent<HTMLInputElement>) => {
        handleFiles(event.target.files);
    }

    const handleRemove = async (fileIndex: number) => {
        const updatedFiles = files.filter((_, index) => index !== fileIndex);
        setFiles(updatedFiles);

        const removedFile = files.at(fileIndex);
        if (!removedFile) return;
        await onRemoveCallback(removedFile.file);
    }

    const handleReset = async () => {
        const updatedFiles: FileItem[] = [];
        setFiles(updatedFiles);
        await onRemoveCallback();
    }

    return {
        inputRef,
        isFolderUpload,
        files,
        toggleSelect,
        toggleUpload,
        toggleFolderUpload,
        handleDrop,
        handleClick,
        handleRemove,
        handleReset,
    }

}

export default useFileUpload;