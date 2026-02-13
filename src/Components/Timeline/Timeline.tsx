import type { HistoryItem } from "../../Types/history"
import { Card } from "../Card/Card"

interface HistoryCardProps {
    items: HistoryItem[]
}

export function Timeline({ items }: HistoryCardProps) {
    return (
        <section>
            {items.map((item, index) => {
                const link = item.links[0]?.link
                return (
                    <div key={index}>Year: {item.year}
                        <Card
                            key={index}
                            description={item.text}
                            link={link}
                        />
                    </div>
                )
            })}
        </section>
    )
}