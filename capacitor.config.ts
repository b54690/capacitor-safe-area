import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.safearea',
  appName: 'Safe Area Repro',
  webDir: 'dist',
  plugins: {
    SafeArea: {
      offsetForKeyboardInsetBug: true,
    },
  },
};

export default config;
