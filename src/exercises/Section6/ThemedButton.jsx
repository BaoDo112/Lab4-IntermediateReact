import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export default function ThemedButton() {
    const theme = useContext(ThemeContext);

    const style = {
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
        border: '1px solid #ccc',
        padding: '10px 20px',
        cursor: 'pointer'
    };

    return (
        <button style={style}>
            I am a {theme} button!
        </button>
    );
}
