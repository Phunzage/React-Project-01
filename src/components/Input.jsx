import React, { useState } from 'react';

const Input = ({ handleAdd }) => {
    const [inputItem, setInputItem] = useState('');

    const handleButtonClick = () => {
        if(inputItem.trim().length !== 0) {
            handleAdd(inputItem);
            setInputItem('');
        }
    }

    return (
        // 去掉复杂的阴影，统一使用 rounded-md
        <div className='flex w-full rounded-md overflow-hidden border border-gray-300 shadow-sm'>
            <input
                type='text'
                placeholder='输入待办事项...'
                value={inputItem}
                onChange={(event) => setInputItem(event.target.value)}
                className='flex-grow px-3 py-2 bg-white/80 text-gray-800 placeholder-gray-400 focus:outline-none focus:bg-white transition-colors duration-200'
            />
            <button
                onClick={handleButtonClick}
                // 按钮改成深灰色，hover时变成纯黑
                className='bg-gray-800 text-white text-sm px-5 py-2 btn-animate hover:bg-black transition-colors'
            >
                添加
            </button>
        </div>
    );
};

export default Input;