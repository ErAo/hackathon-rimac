import './MultiSteps.scss'
import { useEffect } from 'react'

export default function MultiSteps({ step, children, onStepChange = () => {} }) {
    useEffect(() => {
        onStepChange(step)
    }, [step])

    return children[step - 1]
}
