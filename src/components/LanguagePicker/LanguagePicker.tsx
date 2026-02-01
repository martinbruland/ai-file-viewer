import { useState } from "react";
import { IoLanguageOutline } from "react-icons/io5";

export type Language = {
  id: string,
  label: string,
  icon: string,
}

interface Interface {
  languages: Language[]
  changeLanguage: (value: string) => void
}

const LanguagePicker = ({languages, changeLanguage}: Interface) => {

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const onButtonClickHandler = () => {
    setIsOpen(!isOpen);
  };

  const onSelectLanguageButtonClickHandler = (locale: string) => {
    changeLanguage(locale);
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">

      <button
        className="flex items-center justify-center cursor-pointer h-5"
        onClick={onButtonClickHandler}
      >
        <IoLanguageOutline style={{width: '100%', height: '100%'}} />
      </button>

      {isOpen ?
      <div className={"absolute right-0 top-10 z-10 flex flex-col gap-2 rounded-md shadow-md overflow-hidden bg-white"}>
        {Object.values(languages).map((lang) => (
          <button
            key={lang.id}
            onClick={() => onSelectLanguageButtonClickHandler(lang.id)}
            className="flex gap-2 items-center px-6 py-2 w-full hover:bg-gray-100 cursor-pointer"
          >
            <span>{lang.icon}</span>
            <p className="font-medium text-sm">{lang.label}</p>
          </button>
        ))}
      </div> 
      : null }
    </div>
  );
};

export default LanguagePicker;