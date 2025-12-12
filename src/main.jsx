import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import EntryPoint from '@/layout/entry.point';
import { Provider } from 'react-redux';
import { store, persistor } from '@/store/store';
import { BrowserRouter } from 'react-router-dom';
import { PersistGate } from 'redux-persist/integration/react';
import AuthBootstrapper from '@/router/auth.bootstrapper';
import '@/registerSW';
import '@/index.css';
import "yet-another-react-lightbox/styles.css";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter basename={import.meta.env.VITE_SUBURL}>
            <Provider store={store}>
                <PersistGate loading={null} persistor={persistor}>
                    <AuthBootstrapper /> {/* ✅ Validate token on load */}
                    <EntryPoint />
                </PersistGate>
            </Provider>
        </BrowserRouter>
    </StrictMode>,
);