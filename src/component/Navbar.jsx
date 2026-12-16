import { Menu, X } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <header className='bg-bg-1 fixed top-0 right-0 justify-between items-center w-full h-15 px-3 pt-4 border-b border-bg-4 lg:px-25'>
            <div className='flex justify-between w-full '>
                <a href="/#hero" className='text-text-primary text-xl cursor-pointer'><h1>Taskflow</h1></a>
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className='sm:hidden' >{isMenuOpen ? (<X className='text-text-mute sm:hidden' />) : (<Menu className='text-text-mute sm:hidden' />)}</button>
                <nav className='text-text-mute hidden sm:flex sm:gap-5 items-center'>
                    <a href="/#feature">Feature</a>
                    <a href="/#how-it-works">How it work</a>
                    <a href="/#FAQ">FAQ</a>
                </nav>
                <div className='hidden sm:flex sm:gap-5 sm:items-center'>
                    <Link to="login" className='text-text-mute'>Login</Link>
                    <Link to="register" className='bg-accent-primary text-bg-1 py-1 px-2 font-medium rounded-lg'>Register</Link>
                </div>
            </div>
            <div>
                {isMenuOpen && (
                    <div className="absolute top-10 left-0 w-full bg-bg-1 border-b shadow-md p-5 sm:hidden">
                        <nav className="flex flex-col gap-4 justify-center items-center w-full">
                            <a href="/#feature" className="text-text-primary">Features</a>
                            <a href="/#how-it-works" className="text-text-primary">How it works</a>
                            <a href="/#FAQ" className="text-text-primary">FAQ</a>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Navbar
