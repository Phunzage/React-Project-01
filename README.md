# React 极简待办清单 (Modern To-Do List)

这是一个基于 React 构建的现代化待办事项管理应用。

## 项目展示

![img.png](public/img.png)

## 项目特色 / Features

- **组件化架构**：将整体页面拆分为 `App` (数据枢纽)、`Input` (输入组件)、`Card` (展示组件) 和 `Del` (功能组件)，实现高度解耦。
- **单向数据流**：严格遵守 React 的不可变性 (Immutability) 原则，使用展开运算符 `[...]` 添加数据，使用 `filter` 方法过滤删除数据。
- **防止事件穿透**：深入实践了带有参数的事件绑定机制，使用箭头函数 `() => handleDelete(index)` 完美解决了函数在渲染时被立即调用的经典坑点。
- **规范**：
    - 使用 **Tailwind CSS (v4)** 实现了现代化的黑白灰“毛玻璃 (Glassmorphism)”极简设计风格。
    - 接入了目前最火的无头组件库 **shadcn/ui**，使用其企业级的 `Input` 和 `Button` 预设，大幅提升了交互质感与无障碍访问体验。

## 技术栈 / Tech Stack

- **框架**: React 18 + Vite
- **样式**: Tailwind CSS (v4)
- **组件库**: shadcn/ui (Radix UI 骨架)
- **字体**: Geist Font

