import React, { useState } from 'react';
import Input from "./components/Input.jsx";
import Card from "./components/Card.jsx";

const App = () => {
    const [toDoList, setToDoList] = useState([]);

    const handleAdd = (newItem) => {
        setToDoList([...toDoList, newItem]);
    };

    const handleDelete = (indexToRemove) => {
        const newList = toDoList.filter((item, index) => index !== indexToRemove);
        setToDoList(newList);
    };

    return (
        <div className='flex justify-center items-start pt-20 min-h-screen px-4'>
            {/* 使用了 index.css 里的 glass-panel */}
            <div className='glass-panel w-full max-w-md p-6 sm:p-8'>
                <h1 className='text-2xl font-bold text-gray-900 text-center mb-6 tracking-wide'>
                    TODO LIST
                </h1>

                <Input handleAdd={handleAdd} />

                <section className='mt-8 flex flex-col gap-2'>
                    {toDoList.length === 0 ? (
                        <p className='text-gray-500 text-center text-sm'>目前没有待办事项</p>
                    ) : (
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