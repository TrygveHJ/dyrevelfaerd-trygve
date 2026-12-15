export async function getAllAnimals() {
    "use cache"
    const response = await fetch("http://localhost:4000/api/v1/animals"
    );
    if (!response.ok) {
        throw new error("failed to get data")
    }
    const data = await response.json();
    // console.log(data);

    return data;
}