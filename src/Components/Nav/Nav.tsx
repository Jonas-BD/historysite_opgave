import { NavLink } from "react-router";
import style from './Nav.module.scss'

interface NavbarProps {
    linksNav: Array<{name: string, path: string}>
}

export function Navbar(props: NavbarProps) {
    const { linksNav } = props

    return (
        <nav className={style.Navbar}>
            <ul>
                {linksNav.map((item) => {
                    return (
                        <li key={item.path}>
                            <NavLink to={item.path}>{item.name.toUpperCase()}</NavLink>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}