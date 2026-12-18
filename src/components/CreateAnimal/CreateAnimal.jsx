"use client"
import { useActionState } from 'react'
import { createAction } from './action';
import React from 'react'

const initialState = {
    values: {
        name: "",
        description: "",
        age: undefined,
        assetId: undefined
    },
    errors: undefined
}

export default function CreateAnimal() {
    const [state, formAction, isPending] = useActionState(createAction, initialState);
    return (
        <form action={formAction}>
            <div className="form__element">
                <label htmlFor="name">Navn</label>
                <input type="text" name="name" id="name" placeholder="Navn" defaultValue={state.values.name} />
                {state.errors?.name && (<p className='error'>{state.errors.name}</p>)}
            </div>
            <div className="form__element">
                <label htmlFor="description">Beskrivelse</label>
                <textarea name="description" id="description" placeholder="Beskrivelse" defaultValue={state.values.description}></textarea>
                {state.errors?.description && (<p className='error'>{state.errors.description}</p>)}
            </div>
            <div className="form__element">
                <label htmlFor="age">Alder</label>
                <input type="number" name="age" id="age" placeholder="Alder" defaultValue={state.values.age ?? ""} />
                {state.errors?.age && (<p className='error'>{state.errors.age}</p>)}
            </div>
            {/* <div className="form__element">
                <label htmlFor="assetId">Billed ID</label>
                <input type="number" name="assetId" id="assetId" placeholder="assetId" defaultValue={state.values.assetId ?? ""} />
                {state.errors?.assetId && (<p>{state.errors.assetId}</p>)}
            </div> */}
            <div className="form__element">
                <label htmlFor="file">Billed ID</label>
                <input type="file" name="file" id="file" />
                {state.errors?.file && (<p className='error'>{state.errors.file}</p>)}
            </div>
            <button type="submit" disabled={isPending}>{isPending ? "Opretter dyr..." : "Opret dyr"}</button>
        </form>
    )
}
