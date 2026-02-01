import { Icons } from "../types/types";

export const formatFileSize = (size: number) => {
    // If size is less than 1 KB, return size in bytes
    if (size < 1024) return `${size} bytes`;

    // If size is less than 1 MB, return size in KB with 1 decimal point
    if (size < 1048576) return `${(size / 1024).toFixed(1)} KB`;
    
    // If size is less than 1 GB, return size in MB with 1 decimal point
    if (size < 1073741824) return `${(size / 1048576).toFixed(1)} MB`;
    
    // For larger sizes, return size in GB with 1 decimal point
    return `${(size / 1073741824).toFixed(1)} GB`;
}

export const getFileTypeIcon = (type: string, icons?: Icons) => {
    if (!icons) return null;
    // Image File
    if (type.startsWith("image/")) return icons.image;
        
    // Video File
    if (type.startsWith("video/")) return icons.video;
    
    // Audio File
    if (type.startsWith("audio/")) return icons.audio;


    // Adobe PDF Document
    if (type === "application/pdf") return icons.pdf;
  
    // MS Word Document
    if (type === "application/msword") return icons.msWord;
  
    // MS Excel Document
    if (type === "application/vnd.ms-excel") return icons.msExcel;
  
    // MS PowerPoint Document
    if (type === "application/vnd.ms-powerpoint") return icons.msPowerpoint;
  
  
    // Default fallback for unknown file types
    return icons.file;
}