import React from 'react';
import Del from "./Del.jsx";

const Card = ({ item, index, handleDelete }) => {
    return (
        // 去掉了 hover 浮动，圆角改为 rounded-md，边框变为细灰线
        <div className='flex flex-row justify-between items-center bg-white/60 px-4 py-3 rounded-md border border-gray-200 hover:bg-white/90 transition-colors duration-200'>
            <h2 className='text-gray-800 text-base truncate pr-4'>
                {item}
            </h2>
            <Del index={index} handleDelete={handleDelete} />
        </div>
    );
};

export default Card;