"use server";

import z from "zod";

const schema = z.object({
    title: z.string().min(1, "Du skal udfylde dette felt"),
    image: z.file().max(10_000_000).mime(["image/jpg", "image/png"])
});

export default async function NewEventAction(prevState, formData) {
    const title = formData.get("title");
    const image = formData.get("image");

    const validated = schema.safeParse({
        title,
        image
    });

    if (!validated.success) {
        return {
            success: false,
            values: { title, image },
            errors: z.flattenError(validation.error).fieldErrors
        }
    }

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "multipart/form-data"
        },
        body: formData
    });

    console.log("status", response.status);

    const data = await response.json();

    console.log("data", data);

    return {};
}
