export interface HistoryLink {
    title: string
    url: string
}

export interface HistoryEvent {
    year: string
    text: string
    links: HistoryLink[]
}