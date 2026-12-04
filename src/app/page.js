import Emergency from "@/components/emergency/page";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <main className="">
        <section className="hero">
          <div className="hero__container">
            <h1>Foreningen for dyrevelfærd</h1>
            <p>Vi specialiserer os i dyrevelfærd</p>
          </div>
          <figure></figure>
        </section>
        <Emergency />
      </main>
    </div>
  );
}
