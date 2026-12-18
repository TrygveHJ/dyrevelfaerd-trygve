
import CreateAnimal from "@/components/CreateAnimal/CreateAnimal";
import { requirePageUser } from "@/lib/auth/permissions";




export default async function CreateAnimalPage() {
    
    await requirePageUser()
    return (
        <>
            <div>
                <h1>tilføj dyr</h1>
                <CreateAnimal />
            </div>
        </>
    )
}
