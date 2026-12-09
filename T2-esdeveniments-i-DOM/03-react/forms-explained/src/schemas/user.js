import { z } from "zod"
export const userSchema = z.object({
    name: z.string()
        .min(1, "Nom obligatori")
        .min(3, "Longitud mínima de 3 caràcters"),

    lastname: z.string()
        .min(1, "Cognom obligatori")
        .min(3, "Longitud mínima de 3 caràcters"),
})