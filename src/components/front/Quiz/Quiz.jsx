"use client"
import { useState } from 'react';
import './Quiz.scss';
import QuizStart from '@/components/front/module/QuizStart/QuizStart';
import QuizLoader from '@/components/front/module/QuizLoader/QuizLoader';
import QuizGame from '@/components/front/module/QuizGame/QuizGame';
import QuizResult from '@/components/front/module/QuizResult/QuizResult';
import ChatForm from '@/components/front/module/ChatForm/ChatForm';
import ChatInput from '@/components/front/block/ChatInput/ChatInput';
import DropDown from '@/components/front/block/DropDown/DropDown';
import MultiSteps from '@/components/front/module/MultiSteps/MultiSteps';
import Fade from '@/components/front/animation/Fade/Fade';
import validations from '@/lib/validations';

const PRIVACY = 'Es una demo: tus datos no se envían ni se guardan.';

const DOCUMENTS = {
    dni: { label: 'DNI', digits: 8 },
    ruc: { label: 'RUC', digits: 11 },
};

// Repetir el quiz monta el flujo de nuevo, con el estado limpio.
export default function Quiz({ data }) {
    const [run, setRun] = useState(0);
    return <QuizFlow key={run} data={data} onRestart={() => setRun(run + 1)} />
}

function QuizFlow({ data, onRestart }) {
    const [step, setStep] = useState(1);
    const [chatStep, setChatStep] = useState(1);
    const [results, setResults] = useState([])
    const [messages, setMessages] = useState(data.messages)
    const [chatTitle, setChatTitle] = useState(data.messages[0].title)
    const [userData, setUserData] = useState({ document_type: 'dni' })
    const [showChatInput, setShowChatInput] = useState(false)

    const handleChatStep = (nextStep) => {
        const title = messages.find(item => item.identifier === nextStep)?.title
        if(title) setChatTitle(title)
        setMessages(messages.map(item => ({ ...item, show: item.identifier === nextStep })))
        setChatStep(nextStep)
    }

    const handleFinishedQuiz = (answers) => {
        setResults(answers)
        setStep(2);
        handleChatStep(2)
    }

    // Con un número impar de preguntas nunca hay empate exacto: una diferencia
    // de un punto ya cuenta como perfil equilibrado.
    const getResult = () => {
        const count = (category) => results.filter(result => result.category === category).length
        const diff = count('positivo') - count('negativo')
        const value = Math.abs(diff) <= 1 ? 'neutro' : diff > 0 ? 'positivo' : 'negativo'
        return data.experience.categories.find(category => category.value === value)
    }

    const onUpdate = (name, value) => {
        setUserData(current => ({ ...current, [name]: value }))
    }

    const doc = DOCUMENTS[userData.document_type]
    const name = userData.name?.trim()

    return (
        <div className="quiz">
            <MultiSteps step={step}>

                <QuizStart handle={() => setStep(2)}/>

                <ChatForm title={chatTitle} messages={messages} onLastMessage={() => setShowChatInput(true)}>
                    <MultiSteps step={chatStep} onStepChange={() => setShowChatInput(false)}>
                        <Fade key="name" show={showChatInput}>
                            <ChatInput
                                name="name"
                                placeholder="Escribe tu nombre"
                                autoComplete="given-name"
                                maxLength={30}
                                onUpdate={onUpdate}
                                valid={Boolean(name)}
                                onSend={() => setStep(3)}
                            />
                        </Fade>

                        <Fade key="document" show={showChatInput}>
                            <ChatInput
                                name="document_number"
                                label={`Número de ${doc.label}`}
                                placeholder={`${doc.digits} dígitos`}
                                numeric
                                maxLength={doc.digits}
                                key={userData.document_type}
                                onUpdate={onUpdate}
                                valid={userData.document_number?.length === doc.digits}
                                onSend={() => handleChatStep(3)}
                                note={PRIVACY}
                            >
                                <DropDown
                                    options={Object.entries(DOCUMENTS).map(([value, { label }]) => ({ name: label, value }))}
                                    name="document_type"
                                    onUpdate={(field, value) => {
                                        onUpdate(field, value)
                                        onUpdate('document_number', '')
                                    }}
                                    defaultValue={userData.document_type}
                                />
                            </ChatInput>
                        </Fade>

                        <Fade key="email" show={showChatInput}>
                            <ChatInput
                                name="email"
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                placeholder="nombre@correo.com"
                                label="Correo electrónico"
                                onUpdate={onUpdate}
                                valid={validations.isEmail(userData.email?.trim() ?? '')}
                                onSend={() => handleChatStep(4)}
                                note={PRIVACY}
                            />
                        </Fade>

                        <Fade key="community" show={showChatInput}>
                            <div className="chat_form__options">
                                <button className='button button--full' onClick={() => setStep(5)}>
                                    Lo pensaré
                                </button>
                                <button className='button button--full button--primary' onClick={() => handleChatStep(5)}>
                                    ¡Quiero unirme!
                                </button>
                            </div>
                        </Fade>

                        <Fade key="phone" show={showChatInput}>
                            <ChatInput
                                name="phone"
                                type="tel"
                                label="Número de celular"
                                placeholder="Celular (9 dígitos)"
                                autoComplete="tel-national"
                                numeric
                                maxLength={9}
                                onUpdate={onUpdate}
                                valid={validations.isPhoneNumber(userData.phone ?? '')}
                                onSend={() => setStep(5)}
                                note={PRIVACY}
                            />
                        </Fade>
                    </MultiSteps>
                </ChatForm>

                <QuizLoader name={name} handle={() => setStep(4)}/>

                <QuizGame data={data} handle={handleFinishedQuiz}/>

                <QuizResult name={name} result={getResult()} onRestart={onRestart}/>

            </MultiSteps>
        </div>
    )
}
