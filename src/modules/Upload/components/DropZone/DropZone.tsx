interface DropZoneInterface {
    label: string;
    selectAction: () => void;
    dropAction: (event: React.DragEvent<HTMLDivElement>) => void
    disabled?: boolean;
};

const DropZone = ({label, selectAction, dropAction}: DropZoneInterface) => {
    return (
        <div
          onClick={selectAction}
          onDrop={dropAction}
          onDragOver={(e) => e.preventDefault()}
          className='h-40 p-4 text-sm border border-dashed border-black flex items-center justify-center'
        >
          <p>{label}</p>
        </div>
    )
};

export default DropZone;