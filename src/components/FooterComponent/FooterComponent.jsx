import React from 'react'
import "./footer.scss"
import Link from 'next/link'
export default function FooterComponent() {
    return (
        <footer className="footer">
            <section className="footer__section">
                <h2 className="footer__heading">Kontakt</h2>
                <ul className="footer__list">
                    <li className="footer__item">Torvesøvej 22, 1.</li>
                    <li className="footer__item">1131 København K</li>
                    <li className="footer__item">CVR: 22446187</li>
                    <li className="footer__item">Husk at du kan få fradrag for donationer på op til 16.600 kr.</li>
                </ul>
            </section>
            <section className="footer__section">
                <h2 className="footer__heading">Partnere</h2>
                <ul className="footer__list">
                    <li className="footer__item"> <Link href="#" className='footer__link'>Anima</Link></li>
                    <li className="footer__item"> <Link href="#" className='footer__link'>World Animal Protection</Link></li>
                    <li className="footer__item"> <Link href="#" className='footer__link'>Fødevarestyrelsen</Link></li>
                    <li className="footer__item"> <Link href="#" className='footer__link'>Faktalink</Link></li>
                </ul>
            </section>
            <small className='footer__small'>© 2024 - Foreningen for Dyrevelfærd</small>
        </footer>
    )
}
