import React from "react"

import { cn } from "@client/lib/utils"
import { Button } from "@client/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@client/components/ui/card"
import { Input } from "@client/components/ui/input"
import { Label } from "@client/components/ui/label"

import {templates, useForm, CSRFToken} from "@reactivated"

export function LoginForm(props: templates.AccountRegisterTemplate) {
    const form = useForm({form: props.form});

    return (
        <div className={cn("flex flex-col gap-6")}>
            <Card>
                <CardHeader>
                    <CardTitle>Create an account</CardTitle>
                    <CardDescription>
                        Enter your username and password to register
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form method="POST">
                        <CSRFToken />
                        {/* {form.errors?.username} */}
                        {/* {form.errors?.password1} */}
                        {/* {form.nonFieldErrors?.map((error, index) => (
                            <div key={index}>{error}</div>
                        ))} */}
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-3">
                                <Label htmlFor="username">{form.fields.username.label}</Label>
                                <Input
                                    id="username"
                                    name="username"
                                    placeholder="yourusername"
                                    required
                                />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="password">{form.fields.password1.label}</Label>
                                <Input id="password" type="password" name="password1" required />
                            </div>
                            <div className="flex flex-col gap-3">
                                <Button type="submit" className="w-full">
                                    Register
                                </Button>
                                <Button variant="outline" className="w-full">
                                    Register with Google
                                </Button>
                            </div>
                        </div>
                        <div className="mt-4 text-center text-sm">
                            Already have an account?{" "}
                            <a href="#" className="underline underline-offset-4">
                                Login
                            </a>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
