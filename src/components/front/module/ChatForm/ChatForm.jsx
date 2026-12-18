import { useEffect, useRef, useState } from 'react'
import './ChatForm.scss'
import Image from 'next/image'
import Bubble from '@/components/front/block/Bubble/Bubble'
import BottomSheet from '@/components/front/block/BottomSheet/BottomSheet'
import chatFormImage from '@/assets/img/chat-form.svg'

export default function ChatForm({
    messages = [],
    children,
    title,
    onLastMessage = () => { }
}) {
    const visible = messages.filter(message => message.show)
    const group = visible[0]?.identifier
    // Cuántas burbujas del grupo actual se han mostrado ya
    const [progress, setProgress] = useState({ group, count: 1 })
    const count = progress.group === group ? progress.count : 1
    const listRef = useRef(null)

    const onShow = () => {
        if(count >= visible.length) return onLastMessage()
        setProgress({ group, count: count + 1 })
    }

    // La última burbuja siempre queda a la vista
    const scrollToEnd = () => {
        const list = listRef.current
        if(list) list.scrollTop = list.scrollHeight
    }
    useEffect(() => {
        const observer = new ResizeObserver(scrollToEnd)
        observer.observe(listRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div className="chat_form">
            <div className="chat_form__header">
                <Image src={chatFormImage} alt="" className="chat_form__header__image" />
                <div className="chat_form__header__title">{title}</div>
            </div>
            <div className="chat_form__chat">
                <BottomSheet>
                    <div className="chat_form__chat__messages" ref={listRef} aria-live="polite">
                        {visible.slice(0, count).map((message, index) => (
                            <Bubble
                                key={`${index}-${message.identifier}`}
                                delay={message.delay}
                                onShow={() => {
                                    onShow()
                                    requestAnimationFrame(scrollToEnd)
                                }}>
                                {message.content}
                            </Bubble>
                        ))}
                    </div>
                    <div className="chat_form__chat__form">
                        {children}
                    </div>
                </BottomSheet>
            </div>
        </div>
    )
}
