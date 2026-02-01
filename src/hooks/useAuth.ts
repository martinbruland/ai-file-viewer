import { useContext, useState } from 'react';
import { AuthContext } from '../providers/AuthProvider';
import supabase from '../services/supabase';

const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  const { session, setSession } = context;

  const isAuthenticated = session?.access_token;

  const origin = import.meta.env.VITE_APP_ORIGIN;
  
  const [isLoading, setIsLoading] = useState<boolean>(false);


  // Login
  const signInWithPassword = async (email: string, password: string) => {

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      console.error(error.message);
    }

    return {
      data: data,
      error: error
    };

  }

  const signInWithOTP = async (email: string) => {
    
    setIsLoading(true)

    const { data, error } = await supabase.auth.signInWithOtp({
      email: email,
      options: {
        // set this to false if you do not want the user to be automatically signed up
        shouldCreateUser: true
      }
    })

    setIsLoading(false)

    return {
      data: data,
      error: error
    };

  }

  const signInWithMagicLink = async (email: string, redirectPath: string) => {

    const { data, error } = await supabase.auth.signInWithOtp({
      email: email,
      options: {
        // set this to false if you do not want the user to be automatically signed up
        shouldCreateUser: false,
        emailRedirectTo: redirectPath,
      }
    })

    return {
      data: data,
      error: error
    };

  }


  // Verification
  const verifyEmailOTP = async (email: string, token: string) => {

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: token,
      type: 'email',
    });

    if (error) {
      console.error(error.message);
    }

    return {
      data: data,
      error: error
    };
  }

  const verifyMagicLinkOTP = async (token_hash: string) => {

    const { data, error } = await supabase.auth.verifyOtp({
      token_hash,
      type: "magiclink"
    })

    if (error) {
      console.error(error.message);
    }

    return {
      data: data,
      error: error
    };

  }


  // Misc
  const signOut = async () => {

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error.message);
    }

  }

  const signUp = async (email: string, password: string) => {

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
      },
    })

    if (error) {
      console.error(error.message);
    }

    return {
      data: data,
      error: error
    };

  }

  const forgotPassword = async (email: string, redirectPath: string) => {

    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: redirectPath
    })

    if (error) {
      console.error(error.message);
    }

    return {
      data: data,
      error: error
    };

  }

  const resetPassword = async (password: string) => {

    const { data, error } = await supabase.auth.updateUser({
      password: password,
    })

    if (error) {
      console.error(error.message);
    }

    return {
      data: data,
      error: error
    };

  }

  const updatePassword = async (password: string) => {

    const { data, error } = await supabase.auth.updateUser({ password: password })

    if (error) {
      console.error(error.message);
    }

    return {
      data: data,
      error: error
    };

  }

  const getUser = async () => {

    const { data, error } = await supabase.auth.getUser();

    if (error) {
      console.error(error.message);
    }

    return {
      data: data,
      error: error
    };
  }


  return {
    session,
    isAuthenticated,
    isLoading,

    signInWithPassword,
    signInWithMagicLink,
    signInWithOTP,

    verifyEmailOTP,
    verifyMagicLinkOTP,

    signOut,
    signUp,
    forgotPassword,
    resetPassword,
    updatePassword,
    getUser,
  };
};

export default useAuth;