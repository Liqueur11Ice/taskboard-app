# 协作任务板系统

一个用 Vue 3 + Pinia 做的任务管理看板，可以添加任务、拖动状态、搜索筛选和查看统计。

## 功能

- 三列看板：待处理 / 进行中 / 已完成。
- 添加、编辑、删除任务。
- 按优先级、标签筛选任务。
- 搜索任务（标题和描述）。
- 统计页面：完成率、今日完成数、状态分布、优先级分布。
- 数据持久化，刷新不丢失。

## 启动

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:5173` 即可。

## 项目结构

```
src/
├── stores/        # Pinia store（taskStore + userStore）
├── components/    # 组件（TaskCard / TaskColumn / TaskForm / FilterBar / StatsChart）
├── views/         # 页面（Board / TaskDetail / Stats）
├── router/        # 路由配置
├── App.vue        # 根组件
└── main.js        # 入口
```

## 技术栈

Vue 3 + Pinia + Vue Router + Vite
