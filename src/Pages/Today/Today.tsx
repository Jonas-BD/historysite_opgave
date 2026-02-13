import { Timeline } from '../../Components/Timeline/Timeline'
import { useFetch } from '../../Hooks/useFetch'
import type { HistoryApi } from '../../Types/history'

export function Today() {
    const { data, isLoading, error } =
        useFetch<HistoryApi>('https://history.muffinlabs.com/date')

    if (isLoading) return <h1>Loading data...</h1>
    if (error) return <h1>Error: {error}</h1>

    return (
        <>
            {data && <Timeline items={data.data.Events} />}     
        </>
    )
}



// {data?.Events.map((event, index) => (
//                     <article key={index}>
//                         <h3>{event.year}</h3>
//                         <p>{event.links[0]?.title}</p>
//                         <p>{event.text}</p>
//                         {event.links[0] && (
//                             <a href={event.links[0].link} target="_blank">Read more</a>
//                         )}
//                     </article>
//                 ))}