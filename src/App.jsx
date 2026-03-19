import React, { useState } from 'react';
import Input from "@/components/Input.jsx";
import Card from "@/components/Card.jsx";

const App = () => {

    // 创建待办事项列表（数组）
    const [toDoList, setToDoList] = useState([]);

    // 创建添加待办项方法
    // 传入一个新的待办项，将旧待办项数组全部取出，加入新的待办项，组成新数组
    const handleAdd = (newItem) => {
        setToDoList([...toDoList, newItem]);
    };

    // 创建删除待办项方法
    // 传入一个要删除的待办项，根据索引，将待删除项与数组比对。
    // 待办项不等于待删除项时，保留
    // 待办项等于待删除项时，去除
    const handleDelete = (indexToRemove) => {
        const newList = toDoList.filter((item, index) => index !== indexToRemove);
        setToDoList(newList);
    };

    return (
        /* flex布局，x居中，y起始。上边距80px, 左右边距16px，最小高度为屏幕高度 */
        <div className='flex justify-center items-start pt-20 min-h-screen px-4'>
            {/* 磨砂背景，全宽度，大屏幕内边距24px，小屏幕内边距32px */}
            <div className='glass-panel w-full max-w-md p-6 sm:p-8'>
                {/* 加粗字体，设定字体颜色和居中，下边距24px，宽间距和小阴影 */}
                <h1 className='text-2xl font-extrabold text-slate-800 text-center mb-6 tracking-wide drop-shadow-sm'>
                    TODO LIST
                </h1>

                {/*使用引入的shadcn/ui输入，传入新建待办项方法*/}
                <Input handleAdd={handleAdd} />

                {/* 设置上边距32px，flex竖向布局，各待办项间隔8px */}
                <section className='mt-8 flex flex-col gap-2'>

                    {/* 待办项数组为空时显示没有待办项 */}
                    {toDoList.length === 0 ? (
                        <p className='text-slate-500 text-center text-sm italic mt-4'>目前没有待办事项</p>
                    ) : (
                        // 遍历待办项数组，绑定索引，为Card组件传入key，待办项，索引和删除方法
                        toDoList.map((item, index) => (
                            <Card
                                key={index}
                                item={item}
                                index={index}
                                handleDelete={handleDelete}
                            />
                        ))
                    )}
                </section>
            </div>
        </div>
    );
};

export default App;