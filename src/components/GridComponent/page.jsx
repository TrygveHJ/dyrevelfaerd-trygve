"use cache";
import React from 'react'
import Image from 'next/image';

export default async function GridComponent({ gridData }) {
    // const response = await fetch("http://localhost:4000/api/v1/abouts");
    // const response = await fetch("http://localhost:4000/api/v1/volunteers");
    // const data = await response.json();
    // console.log(data);
    return (
        <>
            {gridData && gridData.map((gridData) =>
                <li className="about__item" key={gridData.id}>
                    {gridData.asset?.url && <Image src={gridData.asset.url} alt="smiel" width={100} height={20} priority />}
                    <h3>{gridData.title}</h3>
                    <p>{gridData.content}</p>
                    {gridData?.extra && <aside className="extra">{gridData.extra}</aside>}
                </li>

            )}
        </>
    )
}
