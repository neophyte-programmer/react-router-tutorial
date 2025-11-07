import { NavLink, Outlet } from "react-router"
import { cn } from "../utils";
import { Home } from "../pages";

const navigationLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Users",
    href: "/users",
  },
]

export function NavigationBar() {
  return (
		<main>
			<header>
				<nav className='flex items-center gap-4'>
					{navigationLinks?.map(({ href, label }) => {
						return (
							<NavLink
								className={({ isActive }) =>
									cn(
										'underline',
										isActive
											? 'text-blue-500'
											: 'text-red-500'
									)
								}
								to={href}
							>
								{label}
							</NavLink>
						)
					})}
				</nav>
      </header>
      
      {/* dynamically render the page we are on */}
      <Outlet />
		</main>
  )
}