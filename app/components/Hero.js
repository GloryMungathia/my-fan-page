export default function Hero({title,tagline}){
    return (
        <header className="hero">
            <h1>{title}</h1>
            <p className="tag">{tagline}</p>
        </header>
    );
}