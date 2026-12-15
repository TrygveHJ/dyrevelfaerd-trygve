'use server'
import z from "zod";
import { redirect } from "next/navigation";

const newsletterSchema = z.object({
    name: z.string().min(1, "indtast dit navn").max(50, "nax 50 karaktere").trim(),
    email: z.email().trim()
});

export async function newsletterSignup(previousState, formData) {

    const name = formData.get('name');
    const email = formData.get('email');
    // const errors = formData.get('errors');

    // Mutate data
    // Revalidate cache
    console.log(name);
    console.log(email);

    const result = newsletterSchema.safeParse({ name, email })
    console.log(result);
    if (!result.success) {
        // console.log(z.flattenError(result.error).fieldErrors);
        return { name, email, errors: z.flattenError(result.error).fieldErrors }
    }

    const response = await fetch("http://localhost:4000/api/v1/subscribers", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email }),
    });
    const data = await response.json();


    // redirect("/tak", data)
}