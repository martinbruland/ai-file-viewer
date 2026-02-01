import Button from "./components/Button/Button";
import Checkbox from "./components/Checkbox/Checkbox";
import DropZone from "./components/DropZone/DropZone";
import Loader from "./components/Loader/Loader";
import Tooltip from "./components/Tooltip/Tooltip";
import useFileUpload from "./hooks/useFileUpload";
import { Icons, Labels } from "./types/types";
import { formatFileSize, getFileTypeIcon } from "./utilities/utils";

interface ModuleInterface {
  uploaded?: File[]; // Optional value for inserting already uploaded files. Used for preserving state.
  onUpload: (file: File) => Promise<void>; // Callback for uploading files.
  onRemove: (file?: File) => Promise<void>; // Callback for removing already uploaded files.
  icons?: Icons // Optional object for overwriting icons.
  labels?: Labels // Optional object for overwriting labels.
}

const UploadModule = ({onUpload, onRemove, icons, labels, uploaded}: ModuleInterface) => {

  const {
    inputRef,
    isFolderUpload,
    files,
    toggleSelect,
    toggleUpload,
    toggleFolderUpload,
    handleClick, 
    handleDrop, 
    handleRemove,
    handleReset
  } = useFileUpload({onUploadCallback: onUpload, onRemoveCallback: onRemove, uploaded});
  
  const label: Labels = labels ?? {
    checkbox: "Enable Folder Upload:",
    drop: "Click or drop files here to upload",
    reset: "Remove all",
    select: "Select files",
    upload: "Upload",
    files: "Files",
    pending: "Upload is pending",
    loading: "Uploading...",
    success: "Upload successful",
    error: "Upload failed"
  };

  return (
    <div className='flex flex-col gap-4'>

      <input
        type="file"
        multiple
        onChange={handleClick}
        className='hidden'
        ref={inputRef}
      />

      <div className='flex justify-between items-center gap-2'>

        <Checkbox label={label.checkbox} action={toggleFolderUpload} checked={isFolderUpload} />

        <Button label={label.select} action={toggleSelect} />

      </div>

        <DropZone label={label.drop} selectAction={toggleSelect} dropAction={handleDrop} />

        <div>

          {/* ACTIONBAR */}
          <div className='flex items-end justify-between gap-2 border-b border-black pb-2'>
            
            <h3 className='text-sm font-semibold mr-auto'>{label.files} ({files.length})</h3>
                        
            <Button label={label.reset} action={handleReset} disabled={!files.length} />

            <Button label={label.upload} action={toggleUpload} disabled={!files.length} />

          </div>

          {/* FILES - LIST VIEW */}
          {files.length > 0 && (
            
            <ul className='flex flex-col gap-2'>
              {files.map((file, index) => (
                  
                  <li className='list-decimal list-inside text-sm flex items-center gap-2 border-b h-10' key={index}>

                      <span>{getFileTypeIcon(file.file.type, icons)}</span>

                      <span>{file.file.webkitRelativePath ? file.file.webkitRelativePath : file.file.name} - {formatFileSize(file.file.size)}</span>

                      <span className="ml-auto h-6 aspect-square flex items-center justify-center">
                        
                        {file.uploaded === 'pending' && (
                          <Tooltip label={label.pending} position='left'>
                            {icons?.pending}
                          </Tooltip>
                        )}
                        
                        {file.uploaded === 'loading' && (
                          <Tooltip label={label.loading} position='left'>
                              <Loader />
                          </Tooltip>
                        )}
                        
                        {file.uploaded === 'success' && (
                          <Tooltip label={label.success} position='left'>
                            {icons?.success}
                          </Tooltip>
                        )}
                        
                        {file.uploaded === 'error' && (
                          <Tooltip label={label.error} position='left'>
                            {icons?.error}
                          </Tooltip>
                        )}

                      </span>

                      <button onClick={() => handleRemove(index)}>
                          {icons?.delete}
                      </button>

                  </li>
              ))}
            </ul>
            
          )}

        </div>

    </div>
  );
};

export default UploadModule;