import { cn } from 'cn-utility'
import React from 'react'

interface CardProps {
    children? : React.ReactNode,
    className?: string,
    boxLabel?: string,
    description?: string
}

export const Card = ({children, className, boxLabel, description}: CardProps) => {
  return (
    <div>
        <div className={cn('border border-neutral-600 rounded-3xl shadow-md backdrop-blur-2xl transition duration-150 hover:border-neutral-700 hover:shadow-lg', className)}>
            <div className='bg-transparent w-full rounded-t-2xl text-center mx-auto py-2 font-bold shadow-md tracking-wider text-slate-700 text-shadow-2xs'>{boxLabel}
                        <div className='inset-0 bg-transparent w-full text-center text-sm font-normal text-neutral-500 shadow-none'>{description}</div>
            </div>
            {children}
        </div>
    </div>
  )
}
