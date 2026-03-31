import {UserList} from "./components/UserList.tsx";
import {UserForm} from "./components/UserForm.tsx";
import {LikeBox} from "./components/LikeBox.tsx";

function App() {

    return (
        <div className="main">
            <UserForm/>
            <UserList/>
            <LikeBox/>
        </div>
    )
}

export default App