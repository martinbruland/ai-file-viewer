
import React, { createContext, Dispatch, SetStateAction, useState } from 'react'
import Toaster from '../Toaster'
import { Toast } from '../types/types'

interface ToasterContextProps {
  toasts: Toast[]
  setToast: Dispatch<SetStateAction<Toast[]>>
}

export const ToasterContext = createContext<ToasterContextProps>({
    toasts: [],
    setToast: () => {},
})

interface ToasterProviderInterface { 
    children: React.ReactNode 
}

const ToasterProvider = ({ children }: ToasterProviderInterface) => {

  const [toasts, setToast] = useState<Toast[]>([])

  return (
    <ToasterContext.Provider value={{ toasts, setToast }}> 
        {children}
        <Toaster />
    </ToasterContext.Provider>
  )
}

export default ToasterProvider