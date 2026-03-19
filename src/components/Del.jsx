import React from 'react';
import { Button } from "@/components/ui/button";

const Del = ({ index, handleDelete }) => {
    return (
        <Button
            // 红色警告类型的删除按钮，sm小按钮具有参数的按钮方法使用箭头函数包裹防止“添加即被删”
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(index)}
        >
            删除
        </Button>
    );
};

export default Del;