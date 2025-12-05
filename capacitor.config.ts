import { CapacitorConfig } from '@capacitor/core';

const config: CapacitorConfig = {
  appId: 'com.firecloud.app',
  appName: 'FireCloud',
  webDir: 'dist',
  server: {
    url: 'https://f50d86f5-6e7e-44c9-9dcc-0b0985063192.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#1A0505',
      showSpinner: false,
    }
  }
};

export default config;