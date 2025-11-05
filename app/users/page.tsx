"use client";
import { usePrefetchQuery, useQuery } from "@tanstack/react-query";
import {AddUsers} from "./AddUsers/AddUsers";
import { usePrefetchUser, useUsersQuery } from "@/lib/react-query/users";

async function fetchUsers() {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
    return res.json();
}

export default function userPage() {

    // const { data, isLoading, error } = useQuery({
    //     queryKey: ['users'],
    //     queryFn: fetchUsers
    // })
    const {data, isLoading, error} = useUsersQuery();
    const prefetchUser = usePrefetchUser();

    if (isLoading) return <p> Loading.... </p>
    if (error) return <p> something went wrong....</p>
    
    return (
        <div className="user-section">
            <h1>User Section</h1>
            <AddUsers/>
            <ul>
                {data.map((user: any) => (
                    <li onMouseEnter={()=> prefetchUser(user.id)}>
                        {user.name}
                    </li>
                ))}
            </ul>
        </div>
    )

}