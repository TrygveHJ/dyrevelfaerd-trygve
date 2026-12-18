"use client";
import React, { useState } from 'react'
import Image from 'next/image';



export default function ShowAnimals({ animalsData, showAll }) {
    const [showMore, setShowMore] = useState(false)
    function handleClick() {
        setShowMore((current) => !current)
    }

    return (
        <>
            <ul className="animal">

                {animalsData && animalsData.map((animal, index) => {
                    if (showAll) {
                        return (
                            <li key={animal.id} className='animal__item'>
                                {animal.asset?.url && <Image className="animal__image"
                                    src={animal.asset.url}
                                    alt="smiel"
                                    width={animal.asset.width}
                                    height={animal.asset.height}
                                />}
                                <h3 className='animal__name'>{animal.name}</h3>
                                <p className='animal__text'>{animal.description}</p>
                            </li>
                        )
                    }

                    else if (!showMore) {
                        if (index < 5) {
                            return (
                                <li key={animal.id} className='animal__item'>
                                    <Image className="animal__image"
                                        src={animal.asset.url}
                                        alt="smiel"
                                        width={animal.asset.width}
                                        height={animal.asset.height}
                                    />
                                    <h3 className='animal__name'>{animal.name}</h3>
                                    <p className='animal__text'>{animal.description}</p>
                                </li>
                            )

                        }
                    }
                    else {
                        return (
                            <li key={animal.id} className='animal__item'>
                                <Image className="animal__image"
                                    src={animal.asset.url}
                                    alt="smiel"
                                    width={animal.asset.width}
                                    height={animal.asset.height} />
                                <h3 className='animal__name'>{animal.name}</h3>
                                <p className='animal__text'>{animal.description}</p>
                            </li>
                        )
                    }

                })}
            </ul>
            {showAll && showAll ? null : <button onClick={handleClick}>BUTTON</button>}
        </>
    )
}
