import { requirePageUser } from "@/lib/auth/permissions";
import ShowAnimals from '@/components/ShowAnimals/ShowAnimals';
import { getAllAnimals } from '@/data/animals';
import './admin.scss'
import Link from "next/link";

// TODO animals should be in a list xddd

// TODO add logout button wowzers
// next should have a function to delete cookies
// this sounds easy :)

export default async function AdminPage() {
    const user = await requirePageUser()
    const data = await getAllAnimals()

    return (
        <>
            <h1>Welcome to the admin panel, {user.username}</h1>
            <Link href="admin/opret-dyr" className=''>Opret dyr</Link>
            <ShowAnimals animalsData={data} showAll={true} />

        </>
    )
}
