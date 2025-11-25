import { useLocalStorage } from './useLocalStorage';

export default function LocalStorageCounter() {
    const [count, setCount] = useLocalStorage('myCounter', 0);

    return (
        <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
            <h3>Section 7.2: LocalStorageCounter</h3>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}
