import React from 'react';

const Del = ({ index, handleDelete }) => {
    return (
        <button
            // 平时是 bg-gray-300，鼠标放上去变成 bg-red-500
            className='bg-gray-300 text-gray-700 text-xs px-3 py-1.5 rounded-md btn-animate hover:bg-red-500 hover:text-white transition-colors duration-200'
            onClick={() => handleDelete(index)}
        >
            删除
        </button>
    );
};

export default Del;