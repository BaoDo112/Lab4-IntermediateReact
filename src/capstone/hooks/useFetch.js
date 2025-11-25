import { useState, useEffect } from 'react';

export function useFetch(url) {
    const [state, setState] = useState({
        data: null,
        loading: true,
        error: null,
    });

    useEffect(() => {
        const fetchData = async () => {
            setState(prev => ({ ...prev, loading: true }));
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setState({ data, loading: false, error: null });
            } catch (error) {
                setState({ data: null, loading: false, error });
            }
        };

        fetchData();
    }, [url]);

    return state;
}
