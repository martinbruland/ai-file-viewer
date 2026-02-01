import React from "react";
import { formatDate, formatFileSize, isOdd } from "./utilities/utils";
import useFileStructure from "./hooks/useFileStructure";
import { FileStructure, Icons, Labels } from "./types/types";

interface FileExplorerInterface {
    files: File[];
    selectAction: (file: File) => void;
    icons?: Icons
    labels?: Labels
}

const FileExplorer = ({ files, selectAction, icons, labels }: FileExplorerInterface) => {

    const columnLabels = [
        labels?.name ?? "Name", 
        labels?.modified ?? "Last Modified", 
        labels?.size ?? "Size"
    ];

    const { fileStructure, expandedPaths, toggleExpand } = useFileStructure(files);

    const selectFileHandler = (file: FileStructure) => {
        selectAction(file.file);
    };

    const renderFiles = (files: FileStructure[], depth = 0, rowIndex = { index: 0 }) => {
        return files.map((file) => {
            const currentRowIndex = rowIndex.index++; // Increment the global row index for each row
            return (
                <React.Fragment key={file.path}>
                    <tr className={`w-full ${isOdd(currentRowIndex) ? 'bg-slate-100' : 'bg-slate-200'} hover:bg-slate-300 text-sm`}>
                        <td className="text-left p-4" style={{ paddingLeft: `${depth > 0 ? depth * 20 + 16 : 16}px` }}>
                            {file.isDirectory ? (
                                <span onClick={() => toggleExpand(file.path)} className="cursor-pointer flex gap-2 items-center">
                                    {icons?.folder}
                                    {file.name}
                                </span>
                            ) : (
                                <span onClick={() => selectFileHandler(file)} className="cursor-pointer flex gap-2 items-center">
                                    {icons?.file}
                                    {file.name}
                                </span>
                            )}
                        </td>
                        <td className="text-left p-2">{file.isDirectory ? '--' : formatDate(new Date(file.file.lastModified))}</td>
                        <td className="text-left p-2">{file.isDirectory ? '--' : formatFileSize(file.file.size)}</td>
                    </tr>
                    {file.isDirectory && expandedPaths.includes(file.path) && file.children && renderFiles(file.children, depth + 1, rowIndex)}
                </React.Fragment>
            );
        });
    };

    return (
        <div className='flex flex-col gap-4'>
            <table>
                <thead>
                    <tr>
                        {columnLabels.map(col => 
                            <th className="text-left p-2 text-sm" key={col}>{col}</th>
                        )}
                    </tr>
                </thead>
                <tbody>{renderFiles(fileStructure)}</tbody>
            </table>
        </div>
    );
};

export default FileExplorer;