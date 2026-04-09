import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

class Mfe7Element extends HTMLElement {
  connectedCallback() {
    if (!this.mountPoint) {
      this.mountPoint = document.createElement('div');
      this.mountPoint.className = 'mfe7-host';
      this.appendChild(this.mountPoint);
    }

    if (!this.root) {
      this.root = ReactDOM.createRoot(this.mountPoint);
    }

    this.root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }

  disconnectedCallback() {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
  }
}

if (!customElements.get('mfe7-web-component')) {
  customElements.define('mfe7-web-component', Mfe7Element);
}

const standaloneRoot = document.getElementById('root');

if (standaloneRoot) {
  const root = ReactDOM.createRoot(standaloneRoot);

  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  reportWebVitals();
}
