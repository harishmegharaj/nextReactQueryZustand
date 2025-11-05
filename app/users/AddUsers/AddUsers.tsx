"use client";
import { createUserMutationAnother } from "@/lib/react-query/users";
import { useState } from "react";

export const AddUsers = () => {
    const [name, setName] = useState('');
    const mutation = createUserMutationAnother();

    const handleSubmit = (e: any) => {
        e.preventDefault();
        mutation.mutate({name});
        setName('');
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" value={name} onChange={(e: any) => setName(e.target.value)}/>
                <button disabled={mutation.isPending}>
                    {mutation.isPending ? 'Addin Users...': 'Add user'}
                </button>
             </form>
        </>
    )
}