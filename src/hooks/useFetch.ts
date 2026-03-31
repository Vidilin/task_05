import {useEffect, useState} from "react";

export function useFetch<T>(uri: string) {
    const [data, setData] = useState<T>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        setLoading(true);
        fetch(uri)
            .then(res => res.json())
            .then(result => {
                setData(result);
                setLoading(false);
            })
            .catch(err => {
                setError(err);
            })
            .finally(() => setLoading(false));
    }, [uri]);

    return {data, error, loading};
}