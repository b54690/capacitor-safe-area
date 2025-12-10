import React from 'react';
import { Capacitor } from '@capacitor/core';

const SafeAreaTest: React.FC = () => {
  const [topInset, setTopInset] = React.useState<string>('0px');
  const [bottomInset, setBottomInset] = React.useState<string>('0px');
  const [envTopInset, setEnvTopInset] = React.useState<string>('0px');
  const [envBottomInset, setEnvBottomInset] = React.useState<string>('0px');
  const [renderTime] = React.useState<number>(Date.now());

  React.useEffect(() => {
    const updateInsets = () => {
      const root = document.documentElement;
      const computedStyle = window.getComputedStyle(root);

      const cssVarTop = computedStyle.getPropertyValue('--safe-area-inset-top').trim() || '0px';
      const cssVarBottom = computedStyle.getPropertyValue('--safe-area-inset-bottom').trim() || '0px';

      setTopInset(cssVarTop);
      setBottomInset(cssVarBottom);

      const tempElement = document.createElement('div');
      tempElement.style.position = 'absolute';
      tempElement.style.top = 'env(safe-area-inset-top, 0px)';
      tempElement.style.bottom = 'env(safe-area-inset-bottom, 0px)';
      tempElement.style.visibility = 'hidden';
      document.body.appendChild(tempElement);

      const envComputedStyle = window.getComputedStyle(tempElement);
      setEnvTopInset(envComputedStyle.top);
      setEnvBottomInset(envComputedStyle.bottom);

      document.body.removeChild(tempElement);
    };

    updateInsets();
    const interval = setInterval(updateInsets, 100);

    return () => clearInterval(interval);
  }, []);

  const isNative = Capacitor.isNativePlatform();
  const elapsed = Date.now() - renderTime;

  return (
    <div className="safe-area-test">
      <div className="header">
        <h1>Safe Area Test</h1>
        <p>Platform: {isNative ? Capacitor.getPlatform() : 'Web'}</p>
        <p>Time since render: {elapsed}ms</p>
      </div>

      <div className="content">
        <div className="section">
          <h2>CSS Variables</h2>
          <div className="value-row">
            <span className="label">--safe-area-inset-top:</span>
            <span className="value">{topInset}</span>
          </div>
          <div className="value-row">
            <span className="label">--safe-area-inset-bottom:</span>
            <span className="value">{bottomInset}</span>
          </div>
        </div>

        <div className="section">
          <h2>env() Values (Direct)</h2>
          <div className="value-row">
            <span className="label">env(safe-area-inset-top):</span>
            <span className="value">{envTopInset}</span>
          </div>
          <div className="value-row">
            <span className="label">env(safe-area-inset-bottom):</span>
            <span className="value">{envBottomInset}</span>
          </div>
        </div>

        <div className="section">
          <h2>Visual Test</h2>
          <div className="visual-top" style={{ paddingTop: `var(--safe-area-inset-top, 0px)` }}>
            <span>Top Safe Area (should be colored if inset &gt; 0)</span>
            <span>{topInset}</span>
          </div>
          <div className="visual-content">
            <p>Main content area</p>
            <p>Should respect safe area insets</p>
          </div>
          <div className="visual-bottom" style={{ paddingBottom: `var(--safe-area-inset-bottom, 0px)` }}>
            <span>Bottom Safe Area (should be colored if inset &gt; 0)</span>
            <span>{bottomInset}</span>
          </div>
        </div>

        <div className="section">
          <h2>Status</h2>
          {topInset !== '0px' || bottomInset !== '0px' ? (
            <div className="status success">✓ Safe area values loaded</div>
          ) : isNative ? (
            <div className="status warning">⚠ Values are 0px - may not be initialized</div>
          ) : (
            <div className="status info">ℹ Web platform - 0px is expected</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SafeAreaTest;
