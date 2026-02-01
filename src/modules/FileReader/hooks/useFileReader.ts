import { useEffect, useState } from "react";
import { textBasedFileTypes } from "../constants/filetypes";


const useFileReader = (file: File | undefined) => {

    const [fileContent, setFileContent] = useState<string | ArrayBuffer | null>(null);
    
    const [fileType, setFileType] = useState<string>();

    const [fileExtension, setFileExtension] = useState<string>();

    const getFileExtension = (filename: string) => filename.split('.').pop()?.toLowerCase();

    useEffect(() => {
        
        if (!file) return;

        const extension = getFileExtension(file.name);
        
        const isTextFile = file.type.startsWith("text/") || (extension && textBasedFileTypes.includes(extension));
        
        const isImageFile = file.type.startsWith("image/");
        
        setFileExtension(extension);
        
        const reader = new FileReader();

        reader.onload = (event) => {
            if (event.target) {
                setFileContent(event.target.result);
            }
        };

        reader.onerror = () => {
            console.error("File reading failed");
            setFileContent(null);
        };

        if (isTextFile) {
            reader.readAsText(file);
            setFileType(extension || "text");
        } else if (isImageFile) {
            reader.readAsDataURL(file);
            setFileType("image");
        } else {
            setFileType(undefined); // Unsupported type
            setFileContent(null);
            setFileExtension(undefined);
        }

        return () => {
            reader.abort();
        };
    }, [file]);

    return {
        fileContent,
        fileType,
        fileExtension
    };
};

export default useFileReader;