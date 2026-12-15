import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import logo from "@/content/logo.png"
import "./header.scss"

export default async function HeaderComponent() {
    return (
        <header className='header'>
            <div className="header__container">
                <Image className="header__logo" src={logo} alt="logo" width={100} height={20} />
                <h2 className='header__heading'>Foreningen for dyrevelfærd</h2>
            </div>
            <nav className='header__nav'>
                <ul className='header__list'>
                    <li className='header__item '>
                        <Link href="/" className='header__link'>Om Os</Link>
                    </li>
                    <li className='header__item'>
                        <Link href="/volunteer" className='header__link'>Bliv Frivillig</Link>
                    </li>
                    <li className='header__item'>
                        <Link href="/adopt" className='header__link'>Adopter et dyr</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
