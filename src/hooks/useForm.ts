import {type ChangeEvent, type FormEvent, useState} from "react";

export function useForm<T>(initial: T) {
    const [values, setValues] = useState(initial);
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setValues(prev => ({...prev, [name]: value}));
    }

    const handleSubmit = (callback: (v: T) => void) => (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        callback(values);
    }

    return {values, handleSubmit, handleChange};
}