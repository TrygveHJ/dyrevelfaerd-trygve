"use cache";
import React from 'react'
import Image from 'next/image';
import "./grid.scss"

export default async function GridComponent({ gridData }) {
    // const response = await fetch("http://localhost:4000/api/v1/abouts");
    // const response = await fetch("http://localhost:4000/api/v1/volunteers");
    // const data = await response.json();
    // console.log(data);
    return (
        <>
            {gridData && gridData.map((gridData) =>
                <li className="grid__item" key={gridData.id}>
                    {gridData.asset?.url && <Image src={gridData.asset.url} alt="" width={100} height={20} className='grid__image' />}
                    <h3 className='grid__heading'>{gridData.title}</h3>
                    <p className='grid__text'>{gridData.content}</p>
                    {gridData?.extra && <aside className="grid__extra" >{gridData.extra}</aside>}
                </li>

            )}
        </>
    )
}
