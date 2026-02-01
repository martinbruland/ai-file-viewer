import { useEffect, useState } from "react";
import { FileStructure } from "../types/types";

const useFileStructure = (files: File[]) => {

    const [fileStructure, setFileStructure] = useState<FileStructure[]>([]);
    const [expandedPaths, setExpandedPaths] = useState<string[]>([]);

    useEffect(() => {
        const structure = buildFileStructure(files);
        setFileStructure(structure);
        const paths = collectPathsByLevel(structure, 1);
        setExpandedPaths(paths);
    }, [files])

    const buildFileStructure = (files: File[]): FileStructure[] => {
        const structure: FileStructure[] = [];

        files.forEach((file) => {
            const parts = file.webkitRelativePath ? file.webkitRelativePath.split('/') : file.name.split('/');
            let currentLevel = structure;

            parts.forEach((part, index) => {
                const existing = currentLevel.find((item) => item.name === part);

                if (!existing) {
                    const newItem: FileStructure = {
                        file: file,
                        name: part,
                        path: parts.slice(0, index + 1).join('/'),
                        isDirectory: index < parts.length - 1,
                        children: index < parts.length - 1 ? [] : undefined,
                    };

                    currentLevel.push(newItem);
                    currentLevel = newItem.children || [];
                } else {
                    currentLevel = existing.children || [];
                }
            });
        });

        return structure;
    };

    const collectPathsByLevel = (files: FileStructure[], level: number, currentLevel: number = 0): string[] => {
        if (currentLevel >= level) return [];

        let paths: string[] = [];

        files.forEach((file) => {
            if (file.isDirectory) {
                paths.push(file.path);
                if (file.children) {
                    paths = paths.concat(collectPathsByLevel(file.children, level, currentLevel + 1));
                }
            }
        });

        return paths;
    };

    const toggleExpand = (path: string) => {
        setExpandedPaths((prev) =>
            prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
        );
    };

    return {
        fileStructure,
        expandedPaths,
        toggleExpand
    }
}

export default useFileStructure