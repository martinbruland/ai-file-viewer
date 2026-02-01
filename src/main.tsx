import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router";
import { routes } from './constants/routes';

import DashboardPage from './pages/dashboard/Page';
import IndexPage from './pages/Page';
import Layout from './pages/Layout';

import ToasterProvider from './modules/Toaster/providers/ToasterProvider';
import AuthProvider from './providers/AuthProvider';
import I18NProvider from './providers/i18nProvider';

import './styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <I18NProvider>
        <ToasterProvider>
          <BrowserRouter>
            <Routes>

              <Route element={<Layout />}>
                <Route index path={routes.index} element={<IndexPage />} />
                <Route path={routes.dashboard} element={<DashboardPage />} />
              </Route>

            </Routes>
          </BrowserRouter>
        </ToasterProvider>
      </I18NProvider>

    </AuthProvider>
  </StrictMode>
)