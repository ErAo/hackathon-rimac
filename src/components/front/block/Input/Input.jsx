"use client"
import { useState } from 'react'
import './Input.scss'

export default function Input({
    label,
    labelClass = '',
    numeric = false,
    onUpdate = () => {},
    ...props}) {

    const [value, setValue] = useState('')

    const handleChange = (e) => {
        const newValue = numeric ? e.target.value.replace(/\D/g, '') : e.target.value
        setValue(newValue)
        onUpdate(props.name, newValue)
    }

    return (
        <label className={`input_text${label ? " input_text--label": ' input_text--rounded'}`}>
            <input
                type="text"
                inputMode={numeric ? 'numeric' : undefined}
                className={`input_text__input${value.length > 0 ? ' input_text__input--active' : ''}`}
                {...props}
                onChange={handleChange}
                value={value}/>

            {label && <span className={labelClass ? labelClass : `input_text__label`} data-label={label}>
                {label}
            </span>}
        </label>
    )
}
