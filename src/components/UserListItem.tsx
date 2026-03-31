import type {User} from "../types/user.ts";
import {useToggle} from "../hooks/useToggle.ts";

interface UserListItemProps {
    user: User;
}

export function UserListItem({user}: UserListItemProps) {
    const [like, setLike] = useToggle(false);

    return (
        <div className="user-list__item">
            <div className="user-list__item-name-area">ID{user.id} - {user.name}</div>
            <div className="user-list__item-name-button">
                <button onClick={setLike}>{like ? "👎" : "👍"}</button>
            </div>
        </div>)
}