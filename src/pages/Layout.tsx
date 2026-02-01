import { Outlet, useNavigate } from 'react-router'

import { routes } from '../constants/routes'
import { locales } from '../constants/locales'
import useToaster from '../modules/Toaster/hooks/useToaster'
import useAuth from '../hooks/useAuth'
import { useTranslation } from 'react-i18next'

import Header from '../components/Header/Header'
import Content from '../components/Content/Content'
import Button from '../components/Button/Button'

import LanguagePicker, { Language } from '../components/LanguagePicker/LanguagePicker'

interface Interface {
    children?: React.ReactNode;
}

const Layout = ({children}: Interface) => {

  const navigate = useNavigate();

  const { addToast } = useToaster();

  const { t, i18n } = useTranslation();

  const { isAuthenticated, signOut } = useAuth();

  const labels = {
    title: t('title'),
    pages: {
      dashboard: t('pages.dashboard'),
      about: t('pages.about'),
      contact: t('pages.contact'),
      terms: t('pages.terms'),
    },
    buttons: {
      signout: t('signout'),
    },
    feedback: {
      signout: t('signout-confirmation')
    }
  }

  const languages: Language[] = Object.values(locales)

  const onChangeLanguageHandler = (lng: string) => {

    const hasTranslations = i18n.hasResourceBundle(lng, 'translation');

    if (hasTranslations) {
      i18n.changeLanguage(lng)
    }
  };
  
  const onLogoutRouteButtonClickHandler = async () => {
    await signOut()
    navigate(routes.index);
    addToast(labels.feedback.signout, "info")
  };
  
  return (
    <>
      <Header>
          <h1 className='font-semibold cursor-default'> {labels.title} </h1>
          <div className='flex items-center gap-4'>
            { isAuthenticated ? <Button label={labels.buttons.signout} action={onLogoutRouteButtonClickHandler} /> : null }
            <LanguagePicker languages={languages} changeLanguage={onChangeLanguageHandler} />
          </div>
      </Header>
      
      <Content>
        {children || <Outlet />}
      </Content>
    </>
  )
}

export default Layout