import React from 'react'
import Link from 'next/link'



export default async function HeaderComponent() {
    return (
        <header>
            <h2>Foreningen for dyrevelfærd</h2>
            <nav><ul>
                <li>
                    <Link href="" >Om Os</Link>
                    <Link href="/volunteer" >Bliv Frivillig</Link>
                    <Link href="/adopt" >Adopter et dyr</Link>
                </li>
            </ul></nav>
        </header>
    )
}
