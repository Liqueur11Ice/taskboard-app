<template>
    <!--看板的一列-->
    <div class="column">
        <!--列标题和任务数量-->
        <div class="column-header">
            <h3>{{ title }}</h3>
            <span class="count">{{ tasks.length }}</span>
        </div>
        <!--任务列表-->
        <div class="column-body">
            <TaskCard
                v-for="task in tasks"
                :key="task.id"
                :task="task"
                @click="(t) => $emit('task-click', t)"
                @edit="(t) => $emit('task-click', t)"
                @delete="(t) => $emit('delete-task', t)"
                @move="(t, s) => $emit('move-task', t, s)"
            />
            <p v-if="tasks.length === 0" class="empty">暂无任务</p>
        </div>
    </div>
</template>

<script setup>
import TaskCard from './TaskCard.vue'

defineProps({
    title: { type: String, required: true },
    status: { type: String, required: true },
    tasks: { type: Array, required: true }
})

defineEmits(['add-task', 'task-click', 'delete-task', 'move-task'])
</script>

<style scoped>
.column {
    flex: 1;
    min-width: 280px;
    background: #f5f5f5;
    border: 1px solid #ccc;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
}
.column-header {
    padding: 12px;
    border-bottom: 1px solid #ccc;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #eee;
}
.column-header h3 { margin: 0; font-size: 15px; color: #000; }
.count {
    font-size: 12px;
    background: #ccc;
    color: #333;
    padding: 2px 8px;
    border-radius: 10px;
}
.column-body {
    padding: 10px;
    flex: 1;
    overflow-y: auto;
}
.empty { text-align: center; color: #999; font-size: 13px; padding: 30px 0; }
</style>
