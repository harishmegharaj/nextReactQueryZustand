import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createUser, fetchProfile, fetchTaskById, fetchUsers, fetchUsersPage } from "../api/fetcher";

export const apiConfig = {
    USERS: 'users',
    INFINITE: 'infinite',
    PROFILE: 'profile',
    TASKS: 'task'
}
export function useUsersQuery () {
    return useQuery({
        queryKey: [apiConfig.USERS],
        queryFn: fetchUsers
    })
}

export function useInfiniteUsers() {
    return useInfiniteQuery({
        queryKey: [apiConfig.USERS, apiConfig.INFINITE],
        queryFn: fetchUsersPage,
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage?.nextPage ?? undefined,
    })
}

export function useUserAutoRefetch() {
    return useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
        refetchInterval: 5000
    })
}

export function usePrefetchUser() {
    const queryClient = useQueryClient();
    return (id: number) => 
        queryClient.prefetchQuery({
            queryKey: ['users', id],
            queryFn: () => fetchUsersPage({pageParam: id}),
            staleTime: 60_000
        })
}

export function createUserMutation() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['users']})
        }
    })
}

export function createUserMutationAnother () {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createUser,
        onMutate: async (newUser) => {
            await queryClient.cancelQueries({queryKey: ['users']})
            const prevUsers = queryClient.getQueryData(['users'])
            queryClient.setQueryData(['users'], (old: any) => [
                ...old,
                {id: Date.now(), ...newUser, optimistic: true}
            ])
            return { prevUsers}
        },
        onError: (_err, _newuser, ctx) => {
            if(ctx.prevUsers) queryClient.setQueryData(['users'], ctx.prevUsers)
        },
        onSettled: () => {
            // queryClient.invalidateQueries({queryKey: ['users']})
        }
    })
}

export function userProfile(token: string) {
    return useQuery({
        queryKey: ['profile'],
        queryFn: () => fetchProfile(token),
        enabled: !! token
    })
}

export function useTaskById(id: string) {
    // const queryClient = useQueryClient();
    // queryClient.prefetchQuery({
    //     queryKey: ['tasks', id],
    //     queryFn: () => fetchProfile(id)
    // })
    return useQuery({
        queryKey: ['tasks'],
        queryFn: () => fetchTaskById(id)
    })
}