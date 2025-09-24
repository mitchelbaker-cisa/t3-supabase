"use client";

import { ZodReturnType } from "~/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { api } from "~/trpc/react";

import { Form, FormField } from "~/components/ui/form";
import { FormInput } from "~/components/FormInput/FormInput";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";

const contactValidationSchema = () => 
    z.object({
        name: z
            .string()
            .min(1, "Name is required"),
        email: z
            .string()
            .email(),
        message: z
            .string()
            .min(1, "Message is required")
            .max(1000, "Message must be 1000 characters or less"),
    });

type ContactFormValues = ZodReturnType<typeof contactValidationSchema>;

export function ContactForm() {
    const mutation = api.contact.newContactSubmission.useMutation();

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactValidationSchema()),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    });

    const onSubmit = async (data: ContactFormValues) => {
        try {
            console.log(data);

            const { name, email, message } = data;

            const result = await mutation.mutateAsync({
                name,
                email,
                message,
            });

            if (result) {
                console.log(result);
            }
        }
        catch (error) {
            console.error(error);
        }
    };

    return (
        <Form {...form}>
            <form className="grid gap-6" onSubmit={(e) => void form.handleSubmit(onSubmit)(e)}>
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormInput label="Name">
                            <Input
                                placeholder="Enter your name"
                                {...field}
                            />
                        </FormInput>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormInput label="Email">
                            <Input
                                placeholder="Enter your email"
                                {...field}
                            />
                        </FormInput>
                    )}
                />
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormInput label="Message">
                            <Input
                                placeholder="Enter your message"
                                {...field}
                            />
                        </FormInput>
                    )}
                />
                <Button type="submit"> Submit </Button>
            </form>
        </Form>
    );
}