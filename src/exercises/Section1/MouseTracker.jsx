import { useState, useEffect } from 'react';

export default function MouseTracker() {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            console.log(`Mouse: ${e.clientX}, ${e.clientY}`);
            setPosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Cleanup function
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
            <h3>Section 1.3: MouseTracker</h3>
            <p>Move your mouse around. Check console for logs.</p>
            <p>Current Position: X: {position.x}, Y: {position.y}</p>
        </div>
    );
}
