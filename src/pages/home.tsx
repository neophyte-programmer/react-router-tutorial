import { NavigationBar } from "../components";
import { Link, useNavigate } from 'react-router'

export function Home() {
  const navigate = useNavigate()
  return (
    <main>
      
			<h1>Home Page</h1>
      <Link to='/about'>Go to About </Link>
      
      <button className="px-5 py-2 rounded-lg bg-blue-500 text-white" onClick={() => {
        // submit the details of the form
        // await form.submit()
        // redirect to a thank you page
        
        navigate("/about")
      }}>
        Click Me
      </button>
		</main>
  )
}