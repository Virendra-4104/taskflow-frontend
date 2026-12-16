import React from 'react'

const HowItWork = () => {

    const howItWork = [
        {
            id: 1,
            number: '01',
            title: 'Create a project',
            description: 'Name it, describe it, set a priority. This is the container everything else lives in.',
        },
        {
            id: 2,
            number: '02',
            title: 'Bring in your team',
            description: 'Add members by email and assign them a role — owner, admin, or member.',
        },
        {
            id: 3,
            number: '03',
            title: 'Assign the work',
            description: 'Create a task, hand it to a teammate, set a due date and priority.',
        },
        {
            id: 4,
            number: '04',
            title: 'Watch it move to done',
            description: 'The assignee updates status as they go. You see progress without asking for it.',
        },
    ]

  return (
    <section id='how-it-works' className='scroll-mt-20 my-28'>
      <div>
        <h2 className='text-text-primary text-3xl font-bold my-4'>From idea to done, in four steps</h2>
        <p className='text-text-mute text-base my-4'>The same sequence every project follows, whether it's one person or ten.</p>
      </div>
        <div className='w-full lg:grid lg:grid-cols-2'>
            {howItWork.map(({id, number, title, description})=>(
                 <div className='flex gap-4 w-full my-4 lg:w-10/12'>
                    <span className='text-accent-dark border-r-2 border-accent-dark/30 flex pr-5 text-xl w-10'>{number}</span>
                    <div>
                        <h3 className='text-text-primary text-xl font-medium'>{title}</h3>
                        <p className='text-text-mute'>{description}</p>
                    </div>
                 </div>
            ))}
        </div>
    </section>
  )
}

export default HowItWork
