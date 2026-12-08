"use cache";
// import { data } from '@/app/page'
import Image from 'next/image'
import React from 'react'



export default async function SectionComponent({ index, sectionClass }) {
    const response = await fetch("http://localhost:4000/api/v1/adoptsections"
    );
    const data = await response.json();
    // console.log(data);
    return (
        <section className={sectionClass}>

            <div className={sectionClass + '__container'}>
                <h1>{data[index].title}</h1>
                <p>{data[index].content}</p>
            </div>
            <figure>
                <Image className=""
                    src={data[index].asset.url}
                    alt="smiel"
                    width={100}
                    height={20}
                    priority />
            </figure>

        </section>
    )
}
