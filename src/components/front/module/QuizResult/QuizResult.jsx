import './QuizResult.scss'
import { useState } from 'react'
import Image from 'next/image'
import logoSvg from '@/assets/img/Logo.svg'

export default function QuizResult({ name, result, onRestart }) {
    const [shared, setShared] = useState('')

    const handleShare = async () => {
        const text = `Soy ${result.title} ⚡ ¿Y tú? Descubre qué figurín eres.`
        const url = window.location.href
        try {
            if(navigator.share) return await navigator.share({ text, url })
            await navigator.clipboard.writeText(`${text} ${url}`)
            setShared('¡Enlace copiado!')
        } catch(e) {
            if(e?.name !== 'AbortError') setShared('No se pudo compartir.')
        }
    }

    return (
        <div className="quiz_result">
            <div className="quiz_result__wrapper">
                <p className="quiz_result__hello">¡Felicidades, {name}! Eres…</p>

                <div className="quiz_result__card">
                    <Image className="quiz_result__image" src={result.image} width={300} height={126} alt="" priority />
                    <div className="quiz_result__body">
                        <h1>{result.title}</h1>
                        <p className="quiz_result__label">Tu poder especial:</p>
                        <p className="quiz_result__power">{result.power} ⚡</p>
                        <p>{result.power_description}</p>
                        <hr />
                        <p className="quiz_result__label">Descripción</p>
                        <p>{result.description}</p>
                        <button type="button" className="button button--primary quiz_result__share" onClick={handleShare}>Compartir</button>
                        <p className="quiz_result__status" role="status">{shared}</p>
                        <hr />
                        <p className="quiz_result__label">Recomendaciones de bienestar</p>
                        {result.recommendations.map(({ icon, title, text }) => (
                            <div className="quiz_result__tip" key={title}>
                                <span aria-hidden="true">{icon}</span>
                                <p><strong>{title}:</strong> {text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <button type="button" className="button button--full" onClick={onRestart}>Repetir el quiz</button>
                <Image src={logoSvg} alt="Rimac" />
            </div>
        </div>
    )
}
