import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { ShopProvider } from './context/ShopContext'
import './styles.css'
createRoot(document.getElementById('root')).render(<React.StrictMode><AuthProvider><ShopProvider><App/></ShopProvider></AuthProvider></React.StrictMode>)
