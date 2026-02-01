import { useNavigate } from "react-router";
import Card from "../../components/Card/Card";

import { useEffect, useState } from "react";
import Navigation from "../../modules/Stepper/components/Navigation/Navigation";
import useStepper from "../../modules/Stepper/hooks/useStepper";
import Loader from "../../modules/Stepper/components/Loader/Loader";
import UploadModule from "../../modules/Upload/Upload";
import FileExplorer from "../../modules/FileExplorer/FileExplorer";
import FileReaderModule from "../../modules/FileReader/FileReader";
import { Icons as FileExplorerIcons, Labels as FileExplorerLabels } from "../../modules/FileExplorer/types/types";
import { icons } from "../../constants/icons";
import { Labels as UploadLabels, Icons as UploadIcons } from "../../modules/Upload/types/types";
import useAuth from "../../hooks/useAuth";
import { useTranslation } from "react-i18next";
import { Labels as StepperLabels } from "../../modules/Stepper/types/types";
import { routes } from "../../constants/routes";
import useFileReader from "../../modules/FileReader/hooks/useFileReader";
import useOpenAI from "../../hooks/useOpenAI";
import MarkdownReader from "../../modules/FileReader/components/MarkdownReader/MarkdownReader";
import Button from "../../components/Button/Button";
import useToaster from "../../modules/Toaster/hooks/useToaster";


const Page = () => {

  const [files, setFiles] = useState<File[]>([]);

  const [selectedFile, setSelectedFile] = useState<File>();

  const [analysedText, setAnalysedText] = useState<string>();



  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const { isAuthenticated, isLoading } = useAuth();

  const { currentStep, nextStep, prevStep, resetStep, renderComponents } = useStepper();

  const { fileContent } = useFileReader(selectedFile);

  const { isLoading: isAILoading, runDocumentAnalysis } = useOpenAI();

  const { addToast } = useToaster();


  useEffect(() => {
    if (!isAuthenticated) {
      navigate(routes.index)
    }
  }, [isAuthenticated])

  if (!isAuthenticated) return null;





  const uploadIcons: UploadIcons = {
    pending: icons.feedback.pending,
    success: icons.feedback.success,
    error: icons.feedback.error,
    completed: icons.feedback.complete,
    delete: icons.actions.delete,
    file: icons.filetype.file,
    image: icons.filetype.image,
    audio: icons.filetype.audio,
    video: icons.filetype.video,
    pdf: icons.filetype.adobePDF,
    msWord: icons.filetype.office365Word,
    msExcel: icons.filetype.office365Excel,
    msPowerpoint: icons.filetype.office365PowerPoint,
  }

  const labels = {
    error: t('feedback-error')
  };

  const uploadLabels: UploadLabels = {
    checkbox: t('upload.checkbox'),
    drop: t('upload.drop'),
    reset: t('upload.reset'),
    select: t('upload.select'),
    upload: t('upload.upload'),
    files: t('upload.files'),
    pending: t('upload.pending'),
    loading: t('upload.loading'),
    success: t('upload.success'),
    error: t('upload.error')
  };

  const fileExplorerIcons: FileExplorerIcons = {
    file: icons.filetype.file,
    folder: icons.filetype.folder,
  }

  const fileExplorerLabels: FileExplorerLabels = {
    name: t('files.name'),
    modified: t('files.modified'),
    size: t('files.size')
  }

  const stepperNavigationLabels: StepperLabels = {
    next: t('next'),
    previous: t('previous'),
    done: t('done')
  }

  const onUploadHandler = async (file: File) => {
    setFiles((prev) => [...prev, file])
  };

  const onRemoveUploadHandler = async (file?: File) => {
    if (!file) {
      setFiles([]);
    }
    setFiles((prev) => file ? prev.filter(x => x.name !== file.name) : prev)
  };

  const onSelectFileHandler = (file: File) => {
    setSelectedFile(file)
  };

  const onAnalyseTextHandler = async () => {
    
    const text = fileContent?.toString();
    
    if (!text) return;
    
    const { data, error } = await runDocumentAnalysis(text, i18n.language)

    if (error) {
      addToast(`${labels.error}: ${error}`, 'error');
      return;
    };

    if (data) {
      setAnalysedText(data)
    }
  }



  const onNextStepHandler = () => {
    nextStep();
  };

  const onPreviousStepHandler = () => {
    prevStep();
    if (currentStep === 3) {
      setSelectedFile(undefined);
      setAnalysedText(undefined);
    }
  };

  const onCompleteHandler = () => {
    resetStep();
    setFiles([]);
    setSelectedFile(undefined);
    setAnalysedText(undefined);
  };

  const renderStepperViews = () => {

    const upload = <>
      <Card className="overflow-hidden bg-white mb-auto">
        <div className="overflow-scroll">
          <UploadModule onUpload={onUploadHandler} onRemove={onRemoveUploadHandler} icons={uploadIcons} labels={uploadLabels} uploaded={files} />
        </div>
      </Card>
      <Navigation nextAction={onNextStepHandler} disabled={files.length <= 0} labels={stepperNavigationLabels} />
    </>;

    const explorer = <>
      <Card className="overflow-hidden bg-white mb-auto">
        <div className="overflow-scroll">
          <FileExplorer files={files} selectAction={onSelectFileHandler} icons={fileExplorerIcons} labels={fileExplorerLabels} />
        </div>
      </Card>
      <Navigation prevAction={onPreviousStepHandler} nextAction={onNextStepHandler} disabled={!selectedFile} labels={stepperNavigationLabels} />
    </>

    const viewer = <>
      <Card className="bg-white mb-auto">

        <div className="flex justify-between">
          <p className="text-xl font-semibold">{selectedFile?.name}</p>
          <Button label="Analyze Text" action={onAnalyseTextHandler} />
        </div>

        <div className="flex gap-10 overflow-hidden">

          <div className="w-full h-full overflow-scroll">
            {selectedFile ? <FileReaderModule file={selectedFile} /> : null}
          </div>

          {(isAILoading && !analysedText) || analysedText ?
            <Card loading={isAILoading} className="w-2/5 min-h-1/3 h-fit gap-2 flex flex-col bg-slate-100 overflow-scroll">
              {analysedText ? <MarkdownReader content={analysedText} /> : null}
            </Card> :
            null}
        </div>

      </Card>

      <Navigation prevAction={onPreviousStepHandler} doneAction={onCompleteHandler} labels={stepperNavigationLabels} />
    </>

    const elements = [upload, explorer, viewer];

    return renderComponents(elements)
  };

  return (
    <div className="w-full h-full pt-10 pb-20 flex flex-col justify-between gap-4">
      {renderStepperViews()}
      <Loader currentStep={currentStep - 1} maxSteps={2} />
    </div>
  )
}

export default Page