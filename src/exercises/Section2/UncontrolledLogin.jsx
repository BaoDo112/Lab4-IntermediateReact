import { useRef } from 'react';

export default function UncontrolledLogin() {
    const usernameRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Username: ${usernameRef.current.value}`);
    };

    return (
        <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
            <h3>Section 2.1: UncontrolledLogin</h3>
            <form onSubmit={handleSubmit}>
                <label>
                    Username:
                    <input type="text" ref={usernameRef} />
                </label>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
