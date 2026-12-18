import './Swipe.scss'
import { useRef, useState } from 'react'
import CardImage from '../CardImage/CardImage';

const THRESHOLD = 70; // px de arrastre para que cuente como respuesta
const EXIT_MS = 220;

export default function Swipe({
    data,
    onSwipeLeft,
    step,
    onSwipeRight
}) {
    const { image, value } = data.options[0];
    const start = useRef(null);
    const [offset, setOffset] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [leaving, setLeaving] = useState(false);

    // La tarjeta sale hacia el lado elegido y después se guarda la respuesta.
    const answer = (choice) => {
        if(leaving) return;
        const option = value.find(item => item.choice === choice);
        setLeaving(true);
        setOffset(choice === 'left' ? -260 : 260);
        setTimeout(() => {
            const send = choice === 'left' ? onSwipeLeft : onSwipeRight;
            send({ ...option.value, category: option.category }, step);
            setLeaving(false);
            setOffset(0);
        }, EXIT_MS);
    }

    const handleDown = (e) => {
        if(leaving || (e.pointerType === 'mouse' && e.button !== 0)) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = e.clientX;
        setDragging(true);
    }

    const handleMove = (e) => {
        if(start.current === null) return;
        setOffset(e.clientX - start.current);
    }

    const handleUp = (e) => {
        if(start.current === null) return;
        const diff = e.clientX - start.current;
        start.current = null;
        setDragging(false);
        if(Math.abs(diff) < THRESHOLD) return setOffset(0);
        answer(diff < 0 ? 'left' : 'right');
    }

    const handleCancel = () => {
        start.current = null;
        setDragging(false);
        setOffset(0);
    }

    const strength = Math.min(Math.abs(offset) / THRESHOLD, 1);

    return (
        <div className="swipe">
            <h2 className="swipe__title">{data.title}</h2>

            <div className="swipe__content">
                <button type="button" className='swipe__button' aria-label="No" onClick={() => answer('left')}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
                </button>

                <div
                    className={`swipe__card${dragging ? ' swipe__card--dragging' : ''}`}
                    style={{
                        transform: `translateX(${offset}px) rotate(${offset / 18}deg)`,
                        opacity: leaving ? 0 : 1,
                    }}
                    onPointerDown={handleDown}
                    onPointerMove={handleMove}
                    onPointerUp={handleUp}
                    onPointerCancel={handleCancel}
                >
                    {image && <CardImage width={168} height={228} src={image} alt="" draggable={false} />}
                    <span className="swipe__badge swipe__badge--no" style={{ opacity: offset < 0 ? strength : 0 }} aria-hidden="true">No</span>
                    <span className="swipe__badge swipe__badge--yes" style={{ opacity: offset > 0 ? strength : 0 }} aria-hidden="true">Sí</span>
                </div>

                <button type="button" className='swipe__button swipe__button--yes' aria-label="Sí" onClick={() => answer('right')}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5L19.5 7"/></svg>
                </button>
            </div>

            <p className="swipe__subtitle">{data.subtitle}</p>
        </div>
    )
}
