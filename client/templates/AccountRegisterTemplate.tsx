import React from "react"
import { SignupForm } from "@client/components/collections/registration-form"
import {templates, Form} from "@reactivated"
import { Layout } from "@client/components/layout/MainLayout"

export const Template = (props: templates.AccountRegisterTemplate) => (
    <Layout title="Super Page">
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <SignupForm {...props} />
            </div>
        </div>
    </Layout>
)