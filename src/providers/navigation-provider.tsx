import { BrowserRouter, Route, Routes } from 'react-router'
import { About, Home, Users, User } from '../pages'
import { NavigationBar } from '../components';

export function NavigationProvider() {
  return (
		<BrowserRouter>
			<Routes>
				<Route element={<NavigationBar />}>
					<Route path='/' index element={<Home />} />
					<Route path='/about' element={<About />} />
					<Route path='/users' element={<Users />} />
					<Route path='/users/:user' element={<User />} />
				</Route>
			</Routes>
		</BrowserRouter>
  )
}
