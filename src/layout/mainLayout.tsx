import { Outlet } from "react-router"
import { Navbar } from "../Components/Nav/Nav"
import style from './mainLayout.module.scss'
import { HeaderView } from "../Components/Header/headerView"

export function MainLayout() {
    const links = [
        { name: 'By date', path: '/bydate' },
        { name: 'Today', path: '/today' },
        { name: 'Since', path: '/since' }
    ]

    return (
        <section className={style.mainLayout}>
            <HeaderView />
            <Navbar linksNav={links} />
            <Outlet />
        </section>
    )
}