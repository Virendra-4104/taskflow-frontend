import { MoveRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const Conversion = () => {
  return (
    <section className='mt-28 mb-10'>
        <div className='text-text-primary bg-bg-3 py-8 px-5 flex justify-center items-center flex-col rounded-lg'>
            <h2 className='text-4xl text-center'>Give your next project a pipeline</h2>
            <p className='text-center py-5 text-mute'>Create your account and set up your first project in under a minute.</p>
            <Link to="/register" className='flex gap-3 bg-accent-primary text-bg-1 font-medium py-2 px-3 rounded-lg'>Get Started Free <MoveRight/></Link>
        </div>
    </section>
  )
}

export default Conversion
