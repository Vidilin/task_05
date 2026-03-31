import {useLocalStorage} from "../hooks/useLocalStorage.ts";

export function LikeBox() {
    const [count, setCount] = useLocalStorage("likebox", 0);

    return (
        <div>
            <h1>Like Box!</h1>
            <button onClick={() => setCount(count + 1)}>Like me! {count}</button>
        </div>)
}