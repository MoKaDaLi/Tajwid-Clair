import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';

// Local bundled fonts — precached by the Service Worker for 100% offline typography
import '@fontsource/scheherazade-new/arabic-400.css';
import '@fontsource/scheherazade-new/arabic-700.css';
import '@fontsource/scheherazade-new/latin-400.css';
import '@fontsource/scheherazade-new/latin-700.css';
import '@fontsource/fraunces/latin-600.css';
import '@fontsource/fraunces/latin-ext-600.css';
import '@fontsource/fraunces/latin-700.css';
import '@fontsource/fraunces/latin-ext-700.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-ext-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-ext-500.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-ext-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-ext-700.css';

import App from './App.tsx';
import './index.css';

registerSW({
  immediate: true,
});

createRoot(document.getElementById('root')!).render(<App />);
