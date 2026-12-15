import GridComponent from '@/components/GridComponent/GridComponent'
import SectionComponent from '@/components/SectionComponent/SectionComponent'
import React from 'react'

const response = await fetch("http://localhost:4000/api/v1/volunteers"
);
if (!response.ok) {
  throw new error("failed to get data")
}
const data = await response.json();
console.log(data);

export default async function VolunteerPage() {
  return (
    <>
      <SectionComponent index={1} sectionClass={"emergency"} />
      <h2>Bliv Frivillig</h2>
      <ul className="about__container">
        <GridComponent gridData={data} />
      </ul>

      <SectionComponent index={2} sectionClass={"emergency"} />
    </>
  )
}
