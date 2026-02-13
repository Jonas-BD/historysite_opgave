interface CardProps {
    description: string
    link?: string
}

export function Card({ description, link }: CardProps) {
    return (
        <article>
            <p>{description}</p>
            {link && (
                <a href={link} target="_blank" rel="noopener noreferrer">Read more</a>)
            }
        </article>
    )
}