import './PrototypeBanner.scss';

// Aviso visible: es un prototipo de hackathon, no un sitio oficial de Rimac.
export default function PrototypeBanner() {
    const portfolioUrl = process.env.NEXT_PUBLIC_PORTFOLIO_URL;

    return (
        <div className="prototype-banner" role="note">
            <span>
                Prototipo desarrollado para una hackathon · <strong>no es un sitio oficial de Rimac</strong>
            </span>
            {portfolioUrl && (
                <a href={portfolioUrl} className="prototype-banner__link" target="_top">← Volver al portafolio</a>
            )}
        </div>
    );
}
