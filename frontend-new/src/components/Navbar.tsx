import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

export const Navbar = () => {
  const use = useNavigate()
// GetStarted
  const links = [
    {
      href:'/',
      title: "Features"
    },{
      href:'/',
      title:'FAQ'
    },
    {
      href: '/signin',
      title: 'Sign In'
    }
  ]
  return (
    <div className="flex justify-between items-centers">
        <Link to='/'><span className="text-blue-600 text-3xl font-bold transitio ease-in-out hover:text-4xl hover:text-neutral-500 duration-200 ">Payo</span></Link>
        <div className="flex items-center gap-8">
            {links.map((item) => (<a key={item.title} href={item.href} className="text-neutral-800 font-medium hover:text-neutral-500  duration-200">{item.title}</a>))}
            <button className="bg-[#2579F4] text-white font-bold px-4 py-2 rounded-lg shadow-lg text-shadow-md tracking-wide cursor-pointer" onClick={() => use('/signup')}>Sign up</button>
        </div>
    </div>
  )
}
