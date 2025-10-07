import React from "react";

import { Layout } from '@client/components/layout/MainLayout'
import { Button } from '@client/components/ui/button'
// import { LoginForm } from "@client/components/collections/login-form"

import { templates, Form } from "@reactivated";

export const Template = (props: templates.MyTemplate) => (
    <Layout title="Super Page">
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <Button>Hello World</Button>
                {/* <LoginForm /> */}
            </div>
        </div>
    </Layout>
);