import React from 'react';
import { createRoot } from 'react-dom/client'; // ✅ correct import for React 18+
import HemiSphere from './HemiSphere'; 

const App = () => {
    window.navigator.geolocation.getCurrentPosition(
        (position) => console.log(position),
        (error) => console.log(error)
    );
    return (
        <div>React</div>
    );
};

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(<App />);
