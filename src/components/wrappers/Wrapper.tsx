import { cn } from '@/lib/utils'
import React from 'react'

const Wrapper = ({
  className,
  children,
  ...rest
}: React.HTMLProps<HTMLDivElement>) => {
  return (
    <div
      className={cn("w-full max-w-7xl mx-auto px-2", className)}
      {...rest}
    >
      {children}
    </div>
  )
}

export default Wrapper
