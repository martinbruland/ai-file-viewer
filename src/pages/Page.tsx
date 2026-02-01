import { useNavigate } from 'react-router'
import { routes } from '../constants/routes'
import useToaster from '../modules/Toaster/hooks/useToaster'
import useAuth from '../hooks/useAuth'
import { useTranslation } from 'react-i18next'
import Card from '../components/Card/Card'
import Form from '../components/Form/Form'
import Input from '../components/Input/Input'
import Link from '../components/Link/Link'
import { useEffect, useState } from 'react'


const Page = () => {

  const navigate = useNavigate();

  const { t } = useTranslation();

  const { addToast } = useToaster();

  const { session, isAuthenticated, isLoading, signInWithOTP, verifyEmailOTP } = useAuth();

  const [ didSendEmail, setDidSendEmail] = useState<boolean>(false);


  const labels = {
    title: t('signin'),

    email: t('email'),
    password: t('token'),
    emailPlaceholder: t('email-placeholder'),
    passwordPlaceholder: t('token-placeholder'),
    submitLabel: t('send-email'),
    submitLabel2: t('signin'),

    missingEmail: t('email-required'),
    missingEmailAndToken: t('missing-email-and-token'),
    error: t('feedback-error'),
    
    passwordLogin: t('password-login'),
    forgotPassword: t('forgot-password'),
    register: t('no-account'),
    signup: t('signup')
  };


  const onSubmitFormHandler = async (data: FormData) => {

    const email = data.get("email")?.toString();
    const token = data.get("token")?.toString();

    // Step 1: Send OTP on email.
    if (!email) {
      addToast(labels.missingEmail, 'error')
      return;
    }

    if (!didSendEmail) {
      
      setDidSendEmail(true);

      const { error } = await signInWithOTP(email);
      
      if (error) {
        addToast(labels.error, 'error')
        return;
      };
      
      return;
    }

    // Step 2: OTP Verification.
    if (!token) {
      addToast(labels.missingEmailAndToken, 'error')
      return;
    }

    const { error } = await verifyEmailOTP(email, token);
    if (error) {
      addToast(labels.error, 'error')
      return;
    };

    navigate(routes.dashboard)

  };

    useEffect(() => {
      if (isAuthenticated) {
        navigate(routes.dashboard)
      }
    }, [isAuthenticated])
  
    if (isAuthenticated) return null;

  return (
    <Card className="w-1/3 h-2/3 bg-white rounded-sm p-10">

      <p className='text-xl font-semibold cursor-default text-left'> {labels.title} </p>

      <Form submitLabel={!didSendEmail ? labels.submitLabel : labels.submitLabel2} onSubmit={onSubmitFormHandler} >
        <Input id='email' name='email' type='email' placeholder={labels.emailPlaceholder} label={labels.email}  />
        { didSendEmail ? <Input id='token' name='token' placeholder={labels.passwordPlaceholder} label={labels.password} type='password' required /> : null }
      </Form>

      <div className="mt-auto flex flex-col gap-2">
        
        <Link label={labels.passwordLogin} src={''} />

        <Link label={labels.forgotPassword} src={''} />

        <p className="text-xs text-foreground">
          {labels.register}
          <Link label={labels.signup} src={''} />
        </p>

      </div>

    </Card>
  )
}

export default Page