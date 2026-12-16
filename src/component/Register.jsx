import React from 'react'
import { Link } from 'react-router'

const Register = () => {

    const handleFormEvent = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const email = formData.get("email");
        const password = formData.get("password");
    }

    return (
        <div className='flex flex-col my-auto h-screen items-center w-full'>
            <div className='m-auto w-full flex flex-col items-center'>
                <div className='text-center '>
                    <h1 className='text-3xl text-text-primary'>Create your account</h1>
                    <p className='text-text-mute my-3'>Start moving your work through one flow.</p>
                </div>

                <form
                    onSubmit={handleFormEvent}
                    className='text-text-mute flex flex-col bg-bg-2 p-5 rounded-xl lg:w-1/4 sm:w-1/2 mb-4'>

                    <label htmlFor="username" className='mb-1'>USERNAME</label>
                    <input
                        id='username'
                        name='username'
                        type="text"
                        placeholder='tom_tom'
                        required
                        className='border border-accent-dark focus:outline-none pl-3 py-1 rounded-lg text-text-primary mb-4' />

                    <label htmlFor="email" className='mb-1'>EMAIL</label>
                    <input
                        id='email'
                        name='email'
                        type="email"
                        placeholder='example@gmail.com'
                        required
                        className='border border-accent-dark focus:outline-none pl-3 py-1 rounded-lg text-text-primary mb-4' />

                    <label htmlFor='password' className='mb-1'>PASSWORD</label>
                    <input
                        id='password'
                        name='password'
                        type="password"
                        placeholder='********'
                        required
                        className='border border-accent-dark focus:outline-none pl-3 py-1 rounded-lg text-text-primary mb-4' />

                    <label htmlFor='gender' className='mb-1'>Gender</label>
                    <select
                        id='gender'
                        name='gender'
                        required
                        className='border border-accent-dark focus:outline-none pl-3 py-1 rounded-lg text-text-primary mb-4 bg-bg-2'>
                            <option value="MALE">Male</option>
                            <option value="FEMALE">Female</option>
                            <option value="OTHER">Other</option>
                    </select>

                    <button type='submit' className='bg-accent-primary text-bg-1 py-1 rounded-md font-medium'>Create account</button>
                </form>

                <p className='text-text-mute'>Already have an account? <Link to="/login" className='text-current-primary'>Log in</Link></p>
            </div>
        </div>
    )
}

export default Register