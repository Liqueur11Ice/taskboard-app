import { createRouter, createWebHistory } from 'vue-router'
import Board from '../views/Board.vue'
import TaskDetail from '../views/TaskDetail.vue'
import Stats from '../views/Stats.vue'

//路由配置
const routes = [
    { path: '/', name: 'Board', component: Board },               //首页：看板
    { path: '/task/:id', name: 'TaskDetail', component: TaskDetail }, //任务详情页
    { path: '/stats', name: 'Stats', component: Stats }            //统计页面
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
