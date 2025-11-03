import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProviderWrapper } from './context/ThemeContext';
import { CityProvider } from './context/CityContext';
import { Provider as ReduxProvider } from 'react-redux';
import store from './redux/store';
import './App.css';


const root = createRoot(document.getElementById('root'));
root.render(
<React.StrictMode>
<ReduxProvider store={store}>
<ThemeProviderWrapper>
<CityProvider>
<BrowserRouter>
<App />
</BrowserRouter>
</CityProvider>
</ThemeProviderWrapper>
</ReduxProvider>
</React.StrictMode>
);