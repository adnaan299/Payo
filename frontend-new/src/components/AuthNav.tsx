import { Link, useNavigate } from 'react-router-dom'

interface authNavProps{
text?: string
buttonText?: string
}

export const AuthNav = ({text, buttonText}:authNavProps) => {

const use = useNavigate()

  return (
    <div className='flex justify-between'>
         <Link to='/'><span className="text-blue-600 text-3xl font-bold transitio ease-in-out hover:text-4xl hover:text-neutral-500 duration-200 ">Payo</span></Link>
         <div className='flex items-center gap-2'>
          <span className='text-neutral-700'>{text}</span>
          <button className='bg-transparent border text-neutral-700 rounded-lg border-neutral-500 px-3 py-1 tracking-wide transition ease-in duration-200 hover:bg-blue-500 hover:text-white shadow-md font-medium' >{buttonText}</button>
         </div>
    </div>
  )
}
