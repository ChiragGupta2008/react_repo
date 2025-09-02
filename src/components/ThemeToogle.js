import React, { useState } from 'react';
function ThemeToggle() {
    const [darkmode, setDarkmode] = useState(false);
    const toogleTheme = () => {
        setDarkmode(!darkmode);
    };
    return (
        <div style={{
            backgroundColor: darkmode ? '#333' : '#fff',
            color: darkmode ? '#fff' : '#000',
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <h2>{darkmode ? "Dark Mode" : "Light Mode"}</h2>
            <button onClick={toogleTheme}>Toogle Theme</button>
        </div>
    );
    
}
export default ThemeToggle;




 