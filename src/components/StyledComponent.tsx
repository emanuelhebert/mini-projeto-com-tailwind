import React from 'react';

const StyledComponent: React.FC = () => {
    return (
        <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md space-y-4" >
            <h2 className="text-xl font-bold text-center">Component estilizado</h2>
            <p className="text-gray-500 text-base text-center">
                Aperta no botão aí véi
            </p>
            <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Click Me
            </button>
        </div>
    );
};

export default StyledComponent;