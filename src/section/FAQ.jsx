import React from 'react'

const FAQ = () => {
    const faq = [
        {
            id: 1,
            q: 'Is Taskflow for individuals or teams?',
            a: 'Both. Use personal tasks for your own list, or spin up a project the moment you need to assign work to someone else.',
        },
        {
            q: 'How do I add someone to a project?',
            a: 'From a project page, add their email and pick a role: owner, admin, or member. They see the project right away.',
        },
        {
            id: 2,
            q: 'Can I track priority and due dates?',
            a: 'Every task carries a priority — low, medium, or high — and an optional due date, visible on the board.',
        },
        {
            id: 3,
            q: 'Where do task discussions live?',
            a: 'Directly on the task, as comments — plus sticky notes for quick, informal reminders.',
        },
    ]
    return (
        <section id='FAQ' className='scroll-mt-20 my-28'>
            <h2 className='text-text-primary text-3xl font-bold'>Questions, answered</h2>
            <div className='my-4 lg:grid lg:grid-cols-2 '>
                {faq.map(({id,q,a})=>(
                    <div key={id} className='my-4 border-b-2 border-text-mute/30 pb-4 lg:w-10/12'>
                        <h3 className='text-text-primary text-lg font-medium'>{q}</h3>
                        <p className='text-text-mute'>{a}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default FAQ
