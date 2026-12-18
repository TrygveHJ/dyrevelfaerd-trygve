"use server"
import z from "zod";
import { getAccessToken } from "@/lib/auth/accessToken";
import { requireUser } from "@/lib/auth/permissions";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";

const createAnimalSchema = z.object({
    name: z.string().min(2, "Navn skal være mindst 2 karakterer"),
    description: z.string().min(10, "Beskrivelse skal være mindst 10 karakterer lang"),
    age: z.coerce.number().positive("Dage skal være et positivt tal"),
    // assetId: z.coerce.number()
    //     .gte(2, "Du skal bruge et gyldigt ID på et dyr")
    //     .lte(10, "Du skal bruge et gyldigt ID på et dyr"),
    file: z.file().max(2_000_000, "Filen må maksimalt være 2mb").mime(["image/jpeg"], "Filen skal være i .jpg format"),
});

export async function createAction(previousState, formData) {
    await requireUser();

    const data = Object.fromEntries(formData);
    const accessToken = await getAccessToken();

    console.log(data);

    const validated = createAnimalSchema.safeParse(data);

    if (!validated.success) {
        return {
            values: { ...data }, errors: z.flattenError(validated.error).fieldErrors
        }
    };

    const assetResponse = await fetch("http://localhost:4000/api/v1/assets",
        {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + accessToken
            },
            body: formData
        }
    );

    const asset = await assetResponse.json();
    console.log(asset);


    const response = await fetch("http://localhost:4000/api/v1/animals", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + accessToken
        },
        body: JSON.stringify({ ...validated.data, assetId: asset.id })
    });

    const createdAnimal = await response.json();

    if (createdAnimal) {
        updateTag("allAnimals")
        redirect("/admin")
    };
}