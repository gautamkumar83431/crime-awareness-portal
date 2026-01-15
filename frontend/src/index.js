
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
createRoot(document.getElementById('root')).render(<App />);
import 'aos/dist/aos.css';
import AOS from 'aos';

// init AOS
AOS.init({ duration: 1000, once: true });

createRoot(document.getElementById('root')).render(<App />);