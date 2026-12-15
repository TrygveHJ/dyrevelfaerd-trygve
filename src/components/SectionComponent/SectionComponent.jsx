"use cache";
// import { data } from '@/app/page'
import Image from 'next/image'
import React from 'react'
import "./section.scss"



export default async function SectionComponent({ index, sectionClass }) {
    const response = await fetch("http://localhost:4000/api/v1/adoptsections"
    );
    const data = await response.json();

    return (
        <section className={sectionClass}>

            <div className={sectionClass + '__container'}>
                {index == 0 ? <h1 className={sectionClass + '__heading'}>{data[index].title}</h1> : <h2 className={sectionClass + '__heading'}>{data[index].title}</h2>}
                <p className={sectionClass + '__text'}>{data[index].content}</p>
            </div>
            <figure className={sectionClass + '__figure'}>
                <Image className={sectionClass + '__img'}
                    src={data[index].asset.url}
                    alt="smiel"
                    width={100}
                    height={20}
                />
            </figure>

        </section>
    )
}
