import { createTRPCRouter, publicProcedure } from "../trpc"
import z from "zod";

export const contactRouter = createTRPCRouter({
    newContactSubmission: publicProcedure
        .input(
            z.object({
                name: z.string().min(1, "Name is required"),
                email: z.string().email(),
                message: z.string().min(1, "Message is required").max(1000, "Message must be 1000 characters or less"),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { name, email, message } = input;

            console.log(input);

            const contactSubmission = await ctx.db.contact.create({
                data: {
                    name: name,
                    email: email,
                    message: message,
                }
            });

            return contactSubmission;
        })
});