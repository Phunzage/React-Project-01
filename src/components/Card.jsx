import React from 'react';
import Del from "@/components/Del.jsx";

const Card = ({ item, index, handleDelete }) => {
    return (
        // 待办项卡片，flex布局，x分两边，y居中，磨砂质感，浮动效果
        <div className='flex flex-row justify-between items-center bg-white/60 backdrop-blur-sm p-3 mt-3 border border-white/50 rounded-md shadow-sm w-full max-w-sm mx-auto hover:bg-white/80 transition-colors'>
            {/* 待办项标题 */}
            <h2 className='text-sm font-medium text-slate-800'>{item}</h2>
            {/* 删除按钮，使用shadcn/ui按钮，传入数组索引和删除方法，用于过滤具体条目 */}
            <Del index={index} handleDelete={handleDelete} />
        </div>
    );
};

export default Card;