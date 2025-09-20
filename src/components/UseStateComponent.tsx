import React, { useState } from 'react';

const UseStateComponent: React.FC = () => {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <h2 className="text-xl font-bold mb-4">Agora é: {count}</h2>
            <button 
                onClick={increment} 
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                Mais um
            </button>
        </div>
    );
};

export default UseStateComponent;