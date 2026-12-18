'use client'
import { useEffect, useState } from 'react'
import './CookieConsent.scss'

const KEY = 'cookie-consent'

export default function CookieConsent() {
    const [ show, setShow ] = useState(false)

    // Se decide tras montar: el HTML estático no conoce el localStorage.
    useEffect(() => {
        try {
            setShow(!window.localStorage.getItem(KEY))
        } catch(e) {
            setShow(false)
        }
    }, [])

    const handleChoice = (choice) => {
        try {
            window.localStorage.setItem(KEY, choice)
        } catch(e) {}
        setShow(false)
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
