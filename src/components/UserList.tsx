import {useFetch} from "../hooks/useFetch.ts";
import type {User} from "../types/user.ts";
import {UserListItem} from "./UserListItem.tsx";

export function UserList() {
    const {data, loading, error} = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

    return (
        <div className="user-list">
            <h1>Top Users</h1>
            {loading ? <div>Loading...</div> : null}
            {error ? <div>Error :(</div> : null}
            {!loading && data && data.map((user: User) => <UserListItem key={user.id} user={user}/>)}
        </div>)
}