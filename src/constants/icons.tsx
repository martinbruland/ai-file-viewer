import { BiError } from 'react-icons/bi';
import { IoMdAttach, IoMdAdd, IoMdSettings, IoMdMenu, IoMdDocument, IoMdImage, IoMdLogOut, IoMdTrash, IoMdCreate, IoMdArrowDropdown, IoMdMore, IoMdPerson, IoMdSend, IoIosCloseCircleOutline, IoMdThumbsUp, IoIosThumbsDown, IoMdCheckmark, IoIosCopy } from 'react-icons/io';
import { IoDocumentOutline, IoLanguageOutline } from 'react-icons/io5';
import { MdAudioFile, MdDone, MdOutlineFolder, MdOutlinePendingActions, MdOutlineStopCircle, MdVideoFile } from "react-icons/md";
import { VscRobot } from "react-icons/vsc";

export const icons = {

  pages: {
    auth: {
      login: 'Sign in',
      logout: <IoMdLogOut size={14} />,
      register: 'Create account',
      forgot: 'Forgot password?',
      reset: 'Reset password',
    },
    helpdesk: {
      about: 'About',
      contact: 'Contact',
      terms: 'Terms and Conditions',
      support: 'Support',
      legal: 'Legal',
      questions: 'Questions and Answers',
    },
    application: {
      dashboard: 'Dashboard',
      settings: 'Settings',
      account: 'Account',
    }
  },

  actions: {
    menu: <IoMdMenu size={20} />,
    more: <IoMdMore size={20} />,
    options: <IoMdSettings size={14} />,
    close: <IoIosCloseCircleOutline size={20} />,
    open: 'Open',
    submit: <IoMdCheckmark size={15} />,
    send: <IoMdSend size={20} />,
    upload: 'Upload',
    download: 'Download',
    cancel: 'Cancel',
    stop: <MdOutlineStopCircle size={20} />,
    search: 'Search',
    reset: 'Reset',
    continue: 'Continue',
    return: 'Return',
    next: 'Next',
    previous: 'Previous',
    copy: <IoIosCopy size={15} />,
    cut: 'Cut',
    paste: 'Paste',
    exit: 'Exit',
    enable: 'Enable',
    disable: 'Disable',
    activate: 'Activate',
    deactivate: 'Deactivate',
    create: 'Create',
    add: <IoMdAdd size={20} />,
    update: 'Update',
    delete: <IoMdTrash size={14} />,
    rename: <IoMdCreate size={14} />,
    save: 'Save',
    preview: 'Preview',
    edit: 'Edit',
    translate: 'Translate',
    sort: 'Sort',
    filter: 'Filter',
    upvote: <IoMdThumbsUp size={15} />,
    downvote: <IoIosThumbsDown size={15} />,
    language: <IoLanguageOutline style={{width: '100%', height: '100%'}} />,
    dropdown: <IoMdArrowDropdown size={20} />,
  },

  feedback: {
    pending: <MdOutlinePendingActions size={20} />,
    success: <MdDone size={20} />,
    error: <BiError size={20} />,
    complete: 'Completed',
  },

  filetype: {
    image: <IoMdImage size={14} />,
    document: <IoMdDocument size={14} />,
    video: <MdVideoFile size={20} />,
    audio: <MdAudioFile size={20} />,
    file: <IoDocumentOutline size={20} />,
    folder: <MdOutlineFolder size={20} />,
    website: 'Website',
    attachment: <IoMdAttach size={20} />,

    office365Word: <img
    src="/assets/word_48x1.svg" // https://developer.microsoft.com/en-us/fluentui#/styles/web/m365-product-icons
    width="20"
    height="20"
    alt="Word product icon"
    />,
    office365PowerPoint: <img
      src="/assets/powerpoint_48x1.svg" // https://developer.microsoft.com/en-us/fluentui#/styles/web/m365-product-icons
      width="20"
      height="20"
      alt="PowerPoint product icon"
    />,
    office365Excel: <img
      src="/assets/excel_48x1.svg" // https://developer.microsoft.com/en-us/fluentui#/styles/web/m365-product-icons
      width="20"
      height="20"
      alt="Excel product icon"
    />,
    adobePDF: <img
      src="/assets/PDF_32.png" // https://www.adobe.com/no/legal/permissions/icons-web-logos.html#pdfs
      width="20"
      height="20"
      alt="Adobe PDF product icon"
    />,
  },

  chat: {
    robot: <VscRobot size={20} />,
    person: <IoMdPerson size={20} />,
  },
  
} as const;

export type IconKey = keyof typeof icons;