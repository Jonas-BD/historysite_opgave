import { useLocation } from 'react-router'
import headerImage from '../../../public/images/image.jpg'
import style from './headerView.module.scss'

type HeaderText = {
    title: string
    description?: string
    input?: string
}

const headerTexts: Record<string, HeaderText> = {
    '/today': { title: 'On this date', description: 'What happened on this day - historical events, deaths and births thoughout time' },
    '/bydate': { title: 'On:', description: 'What happened on this day - Here you can enter a specific date to only get events that happened on this date', input: 'Enter date (MM/DD)' },
    '/since': { title: 'Since:', description: 'What happened on this day - Here you can enter a specific year to get all the events that happened on this day, since that year.', input: 'Enter year' }
}

export function HeaderView() {
    const location = useLocation()

    const content = headerTexts[location.pathname] || { title: 'History Site', description: '' }
    
    return (
        <header className={style.header}>
            <img src={headerImage} alt="Header" />
            <div className={style.titleContainer}>
                <h1>{content.title} {content.input && <input type="text" placeholder={content.input} />}</h1>
                {content.description && <p>{content.description}</p>}
            </div>
        </header>
    )
}