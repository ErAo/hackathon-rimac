'use client'
import { useState, useSyncExternalStore } from 'react'
import './CookieConsent.scss'

const KEY = 'cookie-consent'

const subscribe = () => () => {}
const isAnswered = () => {
    try {
        return Boolean(window.localStorage.getItem(KEY))
    } catch(e) {
        return true
    }
}

export default function CookieConsent() {
    const [ closed, setClosed ] = useState(false)
    // En el HTML estático no hay localStorage: ahí se da por respondido.
    const answered = useSyncExternalStore(subscribe, isAnswered, () => true)
    const show = !answered && !closed

    const handleChoice = (choice) => {
        try {
            window.localStorage.setItem(KEY, choice)
        } catch(e) {}
        setClosed(true)
    }

    return (
        show &&
        <div className="cookie_consent" role="dialog" aria-labelledby="cookie-title">
            <div className="cookie_consent__content">
                <h4 id="cookie-title">Uso de Cookies</h4>
                <p>Utilizamos cookies para mantener el sitio seguro y darte una mejor experiencia personalizada. Puedes aceptarlas todas o quedarte solo con las necesarias.</p>

                <div className="cookie_consent__actions">
                    <button type="button" className='button button--full button--bordered' onClick={() => handleChoice('necessary')}>Solo necesarias</button>
                    <button type="button" className='button button--full button--primary' onClick={() => handleChoice('accepted')}>Aceptar</button>
                </div>
            </div>
        </div>
    )
}
