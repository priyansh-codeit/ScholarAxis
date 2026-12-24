import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ScholarAxisProvider } from './store/ScholarAxisStore'
import './index.css'

// BrowserRouter lives here (outside App) so any component — including route
// elements — can use router hooks alongside the ScholarAxis store.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScholarAxisProvider>
        <App />
      </ScholarAxisProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
