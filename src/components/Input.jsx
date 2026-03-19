import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input as ShadcnInput } from "@/components/ui/input";

const Input = ({ handleAdd }) => {
    // 构建输入框内的待办项储存器
    const [inputItem, setInputItem] = useState('');

    // 添加方法
    // 输入项不为空时，将输入的内容传入APP.jsx中的创建待办事件项方法
    // 然后清空输入框
    const handleButtonClick = () => {
        if(inputItem.trim().length !== 0) {
            handleAdd(inputItem);
            setInputItem('');
        }
    }

    return (
        // flex布局，全宽度，y居中，两组件之间8px间距，居中上边距16px
        <div className='flex w-full max-w-sm items-center space-x-2 mx-auto mt-4'>
            <ShadcnInput
                type='text'
                placeholder='输入待办事项...'
                value={inputItem}
                onChange={(event) => setInputItem(event.target.value)}
            />
            {/* 点击添加按钮时，执行函数 */}
            <Button onClick={handleButtonClick}>添加</Button>
        </div>
    );
};

export default Input;