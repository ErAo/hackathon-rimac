import './Poll.scss'
import CardImage from '@/components/front/block/CardImage/CardImage'

export default function Poll({ data, step, selected, onSelected }) {
    const handleSelection = (option) => {
        onSelected({ ...option.value, category: option.category }, step)
    }
    return (
        <div className="poll">
            <h2 className="poll__title">{data.title}</h2>

            <div className="poll__content">
                {data.options.map((option) => (
                    <button
                        type="button"
                        key={option.id}
                        className="poll__option"
                        aria-pressed={selected === option.value.value}
                        onClick={() => handleSelection(option)}
                    >
                        <CardImage
                            src={`/poll${option.image}`}
                            width={144}
                            height={74}
                            title={option.title}
                            alt="" />
                    </button>
                ))}
            </div>

            <p className="poll__subtitle">{data.subtitle}</p>
        </div>
    )
}
