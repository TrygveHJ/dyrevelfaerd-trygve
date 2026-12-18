"use client"
import React, { useActionState } from 'react'
import { newsletterSignup } from './action'
import "./newsletter.scss"
import z from 'zod'


const initialState = {
    name: "",
    email: "",
    errors: undefined
}

export default function NewsletterComponent() {


    const [state, formAction, isPending] = useActionState(newsletterSignup, initialState)
    // console.log(state);



    return (
        <section className='newsletter'>
            <div className='newsletter__container'>
                <h2 className='newsletter__heading'>Tilmeld dig vores nyhedsbrev</h2>
                <p className='newsletter__text'>Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke.</p>
            </div>
            <form action={formAction} className='newsletter__form' name='newsletter'>
                <div>

                    <input type="text" name="name" placeholder='Navn' className='newsletter__input' id='name' defaultValue={state.name} />
                    <label htmlFor="name" className='sr-only'>Navn</label>
                    {state.errors?.name && (<p>{state.errors.name}</p>)}
                </div>
                <div>

                    <input type="email" name="email" placeholder='Email' className='newsletter__input' id='email' defaultValue={state.email} />
                    <label htmlFor="email" className='sr-only'>Email</label>
                    {state.errors?.email && (<p>{state.errors.email}</p>)}
                </div>
                <button type="submit" className='newsletter_button'>Tilmeld</button>
            </form>
        </section>
    )
}
