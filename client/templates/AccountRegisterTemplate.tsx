import React from "react"
import { LoginForm } from "@client/components/collections/login-form"
import {templates, Form} from "@reactivated"
import { Layout } from "@client/components/layout/MainLayout"

export const Template = (props: templates.AccountRegisterTemplate) => (
    <Layout title="Super Page">
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <LoginForm {...props} />
            </div>
        </div>
    </Layout>
)