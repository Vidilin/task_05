import {useForm} from "../hooks/useForm.ts";
import {useLocalStorage} from "../hooks/useLocalStorage.ts";

type UserFormData = {
    name: string;
    email: string;
}

const formInitialValue: UserFormData = {name: "", email: ""};
const formStorageKey = "userForm";

export function UserForm() {
    const [storeValue, setStoreValue] = useLocalStorage<UserFormData>(formStorageKey, formInitialValue);
    const {values, handleChange, handleSubmit} = useForm<UserFormData>(storeValue)
    const onSubmit = (data: UserFormData) => {
        setStoreValue(data);
    };

    return (
        <div>
            <h1>Mini-form</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <p>Name: <input type="text" name="name" value={values.name} onChange={handleChange}/></p>
                <p>Email: <input type="text" name="email" value={values.email} onChange={handleChange}/></p>
                <button type="submit">Save to store</button>
            </form>
        </div>)
}