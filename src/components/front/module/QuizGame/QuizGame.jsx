import './QuizGame.scss'
import { useState } from 'react'
import Swipe from '@/components/front/block/Swipe/Swipe'
import Poll from '@/components/front/module/Poll/Poll'
import Image from 'next/image'
import chevronLeft from '@/assets/img/chevron-left.svg'

export default function QuizGame({ data, handle }) {
    const [step, setStep] = useState(1);
    const [quizData, setQuizData] = useState({});
    const components = data.experience.components || [];
    const total = components.length;

    const handleAnswer = (value, answered) => {
        const newData = { ...quizData, [answered]: value }
        setQuizData(newData)
        if(answered >= total) return handle(Object.values(newData))
        setStep(answered + 1)
    }

    return (
        <div className="quiz_game">
            <div className="quiz_game__header">
                <div className="quiz_game__header__bar">
                    <button
                        type="button"
                        className='quiz_game__header__back'
                        style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
                        onClick={() => setStep(step - 1)}>
                        <Image src={chevronLeft} width={14} height={14} alt=''/>
                        Anterior
                    </button>
                    <span className="quiz_game__header__count" aria-live="polite">{step} de {total}</span>
                    <Image className="quiz_game__header__logo" src='/rimac-iso.png' width={45} height={24} alt='Rimac'/>
                </div>
                <div className="quiz_game__progress" aria-hidden="true">
                    <span style={{ transform: `scaleX(${step / total})` }}></span>
                </div>
            </div>
            <div className="quiz_game__wrapper">
                {components.map((component, index) => {
                    const number = index + 1
                    return (
                        <div key={number} className={`quiz_game__step${step === number ? ' quiz_game__step--active' : ''}`} data-step={number}>
                            <div className="quiz_game__step__content">
                                {component.type === 'Poll' && <Poll data={component} selected={quizData[number]?.value} onSelected={handleAnswer} step={number}/>}
                                {component.type === 'Swipe' && <Swipe onSwipeLeft={handleAnswer} onSwipeRight={handleAnswer} data={component} step={number} />}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
