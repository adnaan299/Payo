import { cn } from 'cn-utility'

interface InputProps {
    className?: string,
    label?: string,
    placeholder?: string,
    type?: string
}


export const InputBox = ({className, label, type, placeholder}: InputProps) => {
  return (
    <div className='my-1'>
    <div className='text-md text-neutral-600'>{label}</div>
    <input className={cn('border px-2 py-1 border-neutral-500 rounded-lg flex items-center justify-center text-slate-700',className)} type={type} placeholder={placeholder}></input>
    </div>

  )
}
