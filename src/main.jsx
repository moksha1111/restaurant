import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import brand from './config/brand';

// Drive the browser-tab title from the brand config so a rebrand only needs
// to edit /src/config/brand.js (no HTML edit required).
if (brand.pageTitle) document.title = brand.pageTitle;

createRoot(document.getElementById('root')).render(<App />);
