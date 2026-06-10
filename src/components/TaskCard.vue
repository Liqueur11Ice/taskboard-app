<template>
    <!--单张任务卡片-->
    <div class="task-card" :class="'priority-' + task.priority" @click="$emit('click', task)">
        <!--头部：优先级 + 截止日期-->
        <div class="card-header">
            <span class="priority-badge" :class="'p-' + task.priority">
                {{ task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低' }}
            </span>
            <span v-if="task.deadline" class="deadline" :class="{ overdue: isOverdue }">
                {{ formatDeadline(task.deadline) }}
            </span>
        </div>
        <!--标题-->
        <h4 class="card-title">{{ task.title }}</h4>
        <!--描述（只显示一行）-->
        <p class="card-desc">{{ task.description }}</p>
        <!--标签列表-->
        <div class="card-tags" v-if="task.tags.length">
            <span v-for="tag in task.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <!--操作按钮-->
        <div class="card-actions">
            <button class="btn-sm" @click.stop="$emit('edit', task)">编辑</button>
            <button class="btn-sm btn-danger" @click.stop="$emit('delete', task)">删除</button>
            <button v-if="task.status !== 'todo'" class="btn-sm" @click.stop="$emit('move', task, 'todo')">← 待处理</button>
            <button v-if="task.status !== 'doing'" class="btn-sm" @click.stop="$emit('move', task, 'doing')">进行中</button>
            <button v-if="task.status !== 'done'" class="btn-sm" @click.stop="$emit('move', task, 'done')">完成 →</button>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'

//接收任务数据和事件
const props = defineProps({
    task: { type: Object, required: true }
})
defineEmits(['click', 'edit', 'delete', 'move'])

//判断是否逾期
const isOverdue = computed(() => {
    if (!props.task.deadline) return false
    return Date.now() > props.task.deadline && props.task.status !== 'done'
})

//把时间戳转成可读日期
function formatDeadline(ts) {
    if (!ts) return ''
    const d = new Date(ts)
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
}
</script>

<style scoped>
.task-card {
    background: #fff;
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 12px;
    margin-bottom: 10px;
    cursor: pointer;
    transition: box-shadow 0.2s;
}
.task-card:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.priority-badge { font-size: 11px; padding: 2px 8px; border-radius: 3px; border: 1px solid #999; }
.p-high { border-color: #000; background: #000; color: #fff; }
.p-medium { border-color: #666; background: #666; color: #fff; }
.p-low { border-color: #999; background: #999; color: #fff; }
.deadline { font-size: 11px; color: #666; }
.deadline.overdue { color: #c00; font-weight: bold; }
.card-title { margin: 0 0 4px; font-size: 14px; color: #000; }
.card-desc { font-size: 12px; color: #555; margin: 0 0 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card-tags { margin-bottom: 8px; }
.tag { display: inline-block; font-size: 11px; padding: 1px 6px; margin: 2px; border: 1px solid #bbb; border-radius: 2px; color: #555; }
.card-actions { display: flex; gap: 4px; flex-wrap: wrap; }
.btn-sm { font-size: 11px; padding: 3px 8px; border: 1px solid #999; background: #fff; color: #333; border-radius: 3px; cursor: pointer; }
.btn-sm:hover { background: #eee; }
.btn-danger { border-color: #c00; color: #c00; }
.btn-danger:hover { background: #ffe0e0; }
</style>
