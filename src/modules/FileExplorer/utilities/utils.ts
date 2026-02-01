export const isOdd = (num: number): boolean => num % 2 !== 0;

export const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}.${month}.${year}, ${hours}:${minutes}`;
};

export const formatFileSize = (size: number) => {
    // If size is less than 1 KB, return size in bytes
    if (size < 1024) return `${size} bytes`;

    // If size is less than 1 MB, return size in KB with 1 decimal point
    if (size < 1048576) return `${(size / 1024).toFixed(1)} KB`;
    
    // If size is less than 1 GB, return size in MB with 1 decimal point
    if (size < 1073741824) return `${(size / 1048576).toFixed(1)} MB`;
    
    // For larger sizes, return size in GB with 1 decimal point
    return `${(size / 1073741824).toFixed(1)} GB`;
};