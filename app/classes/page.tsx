import { AppointmentForm, PageWrapper, SchoolClasses } from '@/components'
import React from 'react'

const page = () => {
    return (
        <>
            <PageWrapper text="Classes" />
            <SchoolClasses />
            <AppointmentForm />
        </>
    )
}

export default page