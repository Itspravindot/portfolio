import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './Index.css'

// Ensure there's an element with id="root" in your HTML (e.g. index.html)
const rootEl = document.getElementById('root')
if (rootEl) {
	const root = createRoot(rootEl)
	root.render(
		<React.StrictMode>
			<App />
		</React.StrictMode>
	)
} else {
	// If there's no root element, mount to body for quick preview (not recommended for production)
	const fallback = document.createElement('div')
	fallback.id = 'root'
	document.body.appendChild(fallback)
	const root = createRoot(fallback)
	root.render(
		<React.StrictMode>
			<App />
		</React.StrictMode>
	)
}
