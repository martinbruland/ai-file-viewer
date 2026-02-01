import React, { createContext, Dispatch, SetStateAction, useEffect, useState } from 'react'
import { Session } from '@supabase/supabase-js'
import supabase from '../services/supabase'

interface ContextProps {
  session: Session | null
  setSession: Dispatch<SetStateAction<Session | null>>
}

interface ProviderInterface { 
    children: React.ReactNode 
}

export const AuthContext = createContext<ContextProps | undefined>(undefined);

const AuthProvider = ({ children }: ProviderInterface) => {

    const [session, setSession] = useState<Session | null>(null);

    useEffect(() => {
        try {
          const { data } = supabase.auth.onAuthStateChange((event, session) => {
            setSession(session);
          });
      
          return () => {
            data.subscription?.unsubscribe();
          };
        } catch (error) {
          console.error("Error setting up auth state listener:", error);
        }
      }, []);

    return (
        <AuthContext.Provider value={{ session, setSession}}> 
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider