import { requirePageUser } from "@/lib/auth/permissions";
import ShowAnimals from '@/components/ShowAnimals/ShowAnimals';
import { getAllAnimals } from '@/data/animals';
import './admin.scss'

export default async function AdminPage() {
    const user = await requirePageUser()
    const data = await getAllAnimals()

    return (
        <>
            <h1>Welcome to the admin panel, {user.username}</h1>
            <ShowAnimals animalsData={data} showAll={true} />
        </>
    )
}
