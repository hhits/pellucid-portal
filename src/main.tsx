import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { reportWebVitals } from './lib/vitals.ts'

createRoot(document.getElementById("root")!).render(<App />);
reportWebVitals();
