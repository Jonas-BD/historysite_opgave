export interface HistoryApi {
  date: string
  url: string
  data: HistoryData
}

export interface HistoryData {
  Events: HistoryItem[]
  Births: HistoryItem[]
  Deaths: HistoryItem[]
}

export interface HistoryItem {
  year: string
  text: string
  html: string
  no_year_html: string
  links: HistoryLink[]
}

export interface HistoryLink {
  title: string
  link: string
}
