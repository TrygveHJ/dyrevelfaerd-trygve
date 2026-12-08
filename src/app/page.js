import SectionComponent from "@/components/SectionComponent/page";
import Image from "next/image";
import { cacheLife } from "next/cache";
import NewsletterComponent from "@/components/NewsletterComponent/page";
import GridComponent from "@/components/GridComponent/page";




const response = await fetch("http://localhost:4000/api/v1/abouts"
);
if (!response.ok) {
  throw new error("failed to get data")
}
const data = await response.json();
console.log(data);

export default function Home() {

  return (
    <>
      {/* <SectionComponent sectionData={data} index={0} sectionClass={"hero"} /> */}
      <SectionComponent index={0} sectionClass={"hero"} />
      <ul className="about__container">
        <GridComponent gridData={data} />
      </ul>
      <NewsletterComponent />
      {/* <SectionComponent sectionData={data} index={2} sectionClass={"emergency"} /> */}
      <SectionComponent index={2} sectionClass={"emergency"} />
    </>
  );
}
