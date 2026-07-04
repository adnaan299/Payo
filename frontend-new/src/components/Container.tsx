import { cn } from 'cn-utility'
import React from 'react'

export const Container = ({children, className}: {children: React.ReactNode, className? : string}) => {
  return (
    <div className={cn('mx-auto max-w-7xl px-4 md:py-8 relative',className)}>{children}</div>
  )
}
