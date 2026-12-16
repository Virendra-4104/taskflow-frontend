import React from 'react'
import Navbar from '../component/Navbar'
import { Outlet } from 'react-router'
import Footer from '../component/Footer'

const PublicLayout = () => {
    return (
        <>
            <Navbar />
            <main className='pt-15'>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}

export default PublicLayout
