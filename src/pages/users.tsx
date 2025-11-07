// dynamic route

import { useNavigate } from "react-router";
import { NavigationBar } from "../components";
import { users } from "../utils";


export function Users() {
  const navigate = useNavigate()

	return (
		<main className="p-4">

			<h1>User</h1>

      <div className='flex flex-col gap-4'>{users?.map(({name, email, id}) => {
        return (
			<div key={id}>
				<h2>{name}</h2>
				<p>{email}</p>
				<button
					className='px-5 py-2 cursor-pointer rounded-lg bg-blue-500 text-white'
					onClick={() => {
						// submit the details of the form
						// await form.submit()
						// redirect to a thank you page

						navigate(`/users/${id}`)
					}}
				>
					View More
				</button>
			</div>
		)
      })}</div>
		</main>
	)
}