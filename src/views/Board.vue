<template>
    <!--看板主页-->
    <div class="board-page">
        <!--顶部工具栏-->
        <div class="board-toolbar">
            <button class="btn-primary" @click="openAddForm">+ 添加任务</button>
            <button class="btn-secondary" @click="$router.push('/stats')">统计数据</button>
        </div>
        <!--筛选栏-->
        <FilterBar
            :filter="store.filter"
            @update:filter="onFilterUpdate"
            @clear="onFilterClear"
        />
        <!--三列看板-->
        <div class="columns">
            <TaskColumn
                title="待处理"
                status="todo"
                :tasks="tasksByStatus('todo')"
                @task-click="goDetail"
                @delete-task="handleDelete"
                @move-task="handleMove"
            />
            <TaskColumn
                title="进行中"
                status="doing"
                :tasks="tasksByStatus('doing')"
                @task-click="goDetail"
                @delete-task="handleDelete"
                @move-task="handleMove"
            />
            <TaskColumn
                title="已完成"
                status="done"
                :tasks="tasksByStatus('done')"
                @task-click="goDetail"
                @delete-task="handleDelete"
                @move-task="handleMove"
            />
        </div>
        <!--添加任务弹窗-->
        <TaskForm
            :visible="showForm"
            mode="create"
            @submit="handleAdd"
            @cancel="showForm = false"
        />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'
import TaskColumn from '../components/TaskColumn.vue'
import FilterBar from '../components/FilterBar.vue'
import TaskForm from '../components/TaskForm.vue'

const router = useRouter()
const store = useTaskStore()
const showForm = ref(false)

//打开添加表单
function openAddForm() {
    showForm.value = true
}

//添加任务
function handleAdd(data) {
    store.addTask(data)
    showForm.value = false
}

//查看详情
function goDetail(task) {
    router.push('/task/' + task.id)
}

//删除任务
function handleDelete(task) {
    if (confirm('确定要删除"' + task.title +'"吗？')) {
        store.deleteTask(task.id)
    }
}

//移动任务
function handleMove(task, newStatus) {
    store.moveTask(task.id, newStatus)
}

//筛选条件更新
function onFilterUpdate(newFilter) {
    store.filterByPriority(newFilter.priority)
    store.filterByTags(newFilter.tags)
}

//清除筛选
function onFilterClear() {
    //已在FilterBar中调用store.clearFilters()
}

//从filteredTasks（已应用搜索和筛选）里按状态挑出对应列的任务
function tasksByStatus(status) {
    return store.filteredTasks.filter(t => t.status === status)
}
</script>

<style scoped>
.board-page { padding: 16px; }
.board-toolbar { display: flex; gap: 8px; margin-bottom: 16px; }
.btn-primary { padding: 10px 24px; background: #000; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-size: 14px; }
.btn-primary:hover { background: #333; }
.btn-secondary { padding: 10px 24px; background: #fff; color: #333; border: 1px solid #ccc; border-radius: 4px; cursor: pointer; font-size: 14px; }
.btn-secondary:hover { background: #f0f0f0; }
.columns { display: flex; gap: 16px; align-items: flex-start; }
@media (max-width: 768px) { .columns { flex-direction: column; } }
</style>
