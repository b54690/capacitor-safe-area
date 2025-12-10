import React from 'react';
import { SafeArea, SystemBarsStyle, SystemBarsType } from '@capacitor-community/safe-area';
import { Capacitor } from '@capacitor/core';
import SafeAreaTest from './SafeAreaTest';

const App: React.FC = () => {
  React.useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      void (async () => {
        await SafeArea.setSystemBarsStyle({ style: SystemBarsStyle.Light, type: SystemBarsType.NavigationBar });
        await SafeArea.setSystemBarsStyle({ style: SystemBarsStyle.Light, type: SystemBarsType.StatusBar });
      })();
    }
  }, []);

  return (
    <div className="app">
      <SafeAreaTest />
    </div>
  );
};

export default App;
