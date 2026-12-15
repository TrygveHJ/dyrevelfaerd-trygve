import NewsletterComponent from '@/components/NewsletterComponent/NewsletterComponent'
import SectionComponent from '@/components/SectionComponent/SectionComponent'
import ShowAnimals from '@/components/ShowAnimals/ShowAnimals';
import { News_Cycle } from 'next/font/google'
import React from 'react'
import { getAllAnimals } from '@/data/animals';
import "./adopt.scss"




export default async function AdoptPage() {
    const data = await getAllAnimals()

    return (
        <>
            <SectionComponent index={2} sectionClass={"adopt"} />
            <div>AdoptPage</div>
            <NewsletterComponent />

            <ShowAnimals animalsData={data} showAll={false} />

            <SectionComponent index={1} sectionClass={"emergency"} />
        </>
    )
}
