import './ChatInput.scss'
import Image from 'next/image'
import Input from '@/components/front/block/Input/Input'
import sendIcon from '@/assets/img/send.svg'

// Campo del chat con su botón de enviar (también se envía con Enter).
export default function ChatInput({ valid, onSend, note, children, label, ...inputProps }) {
    const handleSubmit = (e) => {
        e.preventDefault()
        if(valid) onSend()
    }

    return (
        <form className="chat_input" onSubmit={handleSubmit} noValidate>
            <div className="chat_input__row">
                {children}
                <Input aria-label={label ?? inputProps.placeholder} {...inputProps} />
                <button type="submit" className="button button--icon button--primary" disabled={!valid} aria-label="Enviar">
                    <Image className="icon" src={sendIcon} alt="" />
                </button>
            </div>
            {note && <p className="chat_input__note">{note}</p>}
        </form>
    )
}
