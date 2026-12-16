import { FolderKanban, Gauge, ListChecks, MessageSquare, StickyNote, Users } from 'lucide-react'
import React from 'react'

const Feature = () => {

    const featuresCard = [
        {
            id: 1,
            icon: FolderKanban,
            title: 'Projects that hold their shape',
            description: 'Group work into projects with a title, priority, and status — active or archived — so nothing gets buried.',
        },
        {
            id: 2,
            icon: ListChecks,
            title: 'Personal and project tasks',
            description: 'Keep a private task list for yourself, or assign work inside a project to a specific teammate by email.',
        },
        {
            id: 3,
            icon: Users,
            title: 'Roles that match responsibility',
            description: 'Add members as an owner, admin, or contributor, and control who can change what inside a project.',
        },
        {
            id: 4,
            icon: Gauge,
            title: 'Status and priority, always visible',
            description: 'Every task carries a status — to do, in progress, done — and a priority from low to high, at a glance.',
        },
        {
            id: 5,
            icon: MessageSquare,
            title: 'Comments on the task itself',
            description: 'Discuss the work where it lives. Comments stay attached to the task, not scattered across a chat app.',
        },
        {
            id: 6,
            icon: StickyNote,
            title: 'Sticky notes for the small stuff',
            description: 'Jot a reminder or a stray idea onto a task without turning it into a whole new ticket.',
        },
    ]

    return (
        <section id='feature' className='my-28 scroll-mt-20'>
            <div>
                <h2 className='text-text-primary text-3xl font-bold mb-3'>Everything a task needs, nothing it doesn't.</h2>
                <p className='text-text-mute text-lg'>Taskflow is built around the parts of project work that actually matter: who's doing what, how urgent it is, and where it stands.</p>
            </div>
            <div className='flex flex-col gap-10 items-center mt-4 sm:grid  sm:grid-cols-2 sm:gap-5 lg:grid-cols-3'>
                {featuresCard.map(({ id, icon: Icon, title, description })=>(
                    <div key={id} className='p-4 bg-bg-2 rounded-2xl'>
                        <span className='bg-accent-dark/30 w-10 h-10 flex justify-center items-center rounded-xl mb-2'><Icon size={22} className='text-accent-primary'/></span>
                        <h3 className='text-text-primary text-xl font-bold my-2'>{title}</h3>
                        <p className='text-text-mute text-base'>{description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Feature
