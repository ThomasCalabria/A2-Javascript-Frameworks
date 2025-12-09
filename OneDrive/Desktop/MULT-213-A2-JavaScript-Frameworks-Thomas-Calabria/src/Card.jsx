export function Card(props) {
    const { title, subtitle, content, image } = props;

    return (
        <section className="card">
            <img src={image} alt={title} />
            <h2>{title}</h2>
            <h3>{subtitle}</h3>
            <p>{content}</p>
        </section>
    );
}