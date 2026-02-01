export type Labels = {
    name: string
    modified: string
    size: string
}

export type Icons = {
    folder: React.ReactNode
    file: React.ReactNode
}

export type FileStructure = {
    file: File;
    name: string;
    path: string;
    isDirectory: boolean;
    children?: FileStructure[];
};