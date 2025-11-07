import { useParams } from "react-router";
import { users } from "../utils";
import { useEffect, useState } from "react";

export function User() {
  const { user } = useParams()
  const userId = Number(user)

  const [loading, setLoading] = useState(false)

  const [currentUser, setCurrentUser] = useState<typeof users[0] | undefined | null>(null)

  
  useEffect(() => {
    setLoading(true)
    const currentUser = users.find((user) => user.id === userId)
    
    setCurrentUser(currentUser)
    setLoading(false)

  }, [user])
  
  if (loading) return <>Loading ...</>

  return (
		<main>
			<h1>{currentUser?.name}</h1>
			<p>{currentUser?.email}</p>
			<p className="text-sm text-gray-500">{currentUser?.description}</p>
		</main>
  )
}