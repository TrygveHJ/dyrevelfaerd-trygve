import Emergency from "@/components/emergency/page";
import Image from "next/image";
import { cacheLife } from "next/cache";




const response = await fetch("http://localhost:4000/api/v1/adoptsections"
);
const data = await response.json();
console.log(data);

export default async function Home() {

  return (
    <div className="">
      <main className="">
        <section className="hero">

          <div className="hero__container">
            <h1>{data[0].title}</h1>
            <p>{data[0].content}</p>
          </div>
          <figure>
            <Image className=""
              src={data[0].asset.url}
              alt="Next.js logo"
              width={100}
              height={20}
              priority />
          </figure>

        </section>
        <Emergency />
      </main>
    </div>
  );
}
