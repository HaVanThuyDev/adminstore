import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';
import { SettingsProvider } from './store/settingsContext';
import { AuthProvider } from './store/authContext';
import { CartProvider } from './store/cartContext';
import { Toaster } from 'sonner';

export const App: React.FC = () => {
  return (
    <SettingsProvider>
      <AuthProvider>
        <CartProvider>
          <RouterProvider router={router} />
          <Toaster
            position="top-right"
            richColors
            theme="dark"
            closeButton
            toastOptions={{
              style: {
                background: '#0D0D12',
                borderColor: 'rgba(255, 255, 255, 0.14)',
                color: '#FFFFFF',
              },
            }}
          />
        </CartProvider>
      </AuthProvider>
    </SettingsProvider>
  );
};

export default App;
