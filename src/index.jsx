import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { TripProvider } from './contexts/TripContext'
import './styles.css'

const root = createRoot(document.getElementById('root'))

root.render(
  <React.StrictMode>
    <TripProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TripProvider>
  </React.StrictMode>
)
