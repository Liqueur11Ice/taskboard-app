<template>
    <!--任务详情页-->
    <div class="detail-page" v-if="task">
        <button class="btn-back" @click="$router.push('/')">← 返回看板</button>
        <div class="detail-card">
            <!--标题和优先级-->
            <div class="detail-header">
                <h2>{{ task.title }}</h2>
                <span class="priority-badge" :class="'p-' + task.priority">
                    {{ task.priority === 'high' ? '高优先级' : task.priority === 'medium' ? '中优先级' : '低优先级' }}
                </span>
            </div>
            <!--信息-->
            <div class="detail-meta">
                <span>状态：{{ statusText }}</span>
                <span v-if="task.deadline">截止日期：{{ formatDate(task.deadline) }}</span>
                <span>创建时间：{{ formatDate(task.createTime) }}</span>
                <span>更新时间：{{ formatDate(task.updateTime) }}</span>
            </div>
            <!--描述-->
            <div class="detail-section">
                <h4>描述</h4>
                <p>{{ task.description || '暂无描述' }}</p>
            </div>
            <!--标签-->
            <div class="detail-section" v-if="task.tags.length">
                <h4>标签</h4>
                <span v-for="tag in task.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
            <!--操作按钮-->
            <div class="detail-actions">
                <button class="btn btn-edit" @click="showEditForm = true">编辑</button>
                <button class="btn btn-delete" @click="handleDelete">删除</button>
                <button v-if="task.status !== 'todo'" class="btn" @click="doMove('todo')">移到待处理</button>
                <button v-if="task.status !== 'doing'" class="btn" @click="doMove('doing')">移到进行中</button>
                <button v-if="task.status !== 'done'" class="btn" @click="doMove('done')">移到已完成</button>
            </div>
        </div>
        <!--编辑弹窗-->
        <TaskForm
            :visible="showEditForm"
            :task="task"
            mode="edit"
            @submit="handleEdit"
            @cancel="showEditForm = false"
        />
    </div>
    <div v-else class="detail-page">
        <p>任务不存在</p>
        <button class="btn-back" @click="$router.push('/')">← 返回看板</button>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'
import TaskForm from '../components/TaskForm.vue'

const route = useRoute()
const router = useRouter()
const store = useTaskStore()
const showEditForm = ref(false)

//根据URL中的ID找到任务
const task = computed(() => store.taskById(Number(route.params.id)))

//状态中文
const statusText = computed(() => {
    const map = { 'todo': '待处理', 'doing': '进行中', 'done': '已完成' }
    return map[task.value?.status] || ''
})

//时间戳转可读格式
function formatDate(ts) {
    if (!ts) return ''
    const d = new Date(ts)
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
}

//编辑提交
function handleEdit(data) {
    store.updateTask(task.value.id, data)
    showEditForm.value = false
}

//删除（带确认）
function handleDelete() {
    if (confirm('确定要删除"' + task.value.title + '"吗？')) {
        store.deleteTask(task.value.id)
        router.push('/')
    }
}

//移动状态
function doMove(status) {
    store.moveTask(task.value.id, status)
}
</script>

<style scoped>
.detail-page { max-width: 600px; margin: 0 auto; padding: 16px; }
.btn-back { padding: 8px 16px; background: #fff; border: 1px solid #ccc; border-radius: 4px; cursor: pointer; font-size: 13px; margin-bottom: 16px; }
.btn-back:hover { background: #f0f0f0; }
.detail-card { background: #fff; border: 1px solid #ccc; border-radius: 4px; padding: 24px; }
.detail-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.detail-header h2 { margin: 0; color: #000; }
.priority-badge { font-size: 12px; padding: 3px 10px; border-radius: 3px; border: 1px solid #999; }
.p-high { background: #000; color: #fff; border-color: #000; }
.p-medium { background: #666; color: #fff; border-color: #666; }
.p-low { background: #999; color: #fff; border-color: #999; }
.detail-meta { display: flex; gap: 16px; flex-wrap: wrap; font-size: 12px; color: #666; margin-bottom: 16px; }
.detail-section { margin-bottom: 16px; }
.detail-section h4 { margin: 0 0 8px; font-size: 13px; color: #333; }
.detail-section p { margin: 0; font-size: 13px; color: #555; line-height: 1.6; }
.tag { display: inline-block; font-size: 12px; padding: 2px 8px; margin: 2px; border: 1px solid #bbb; border-radius: 2px; color: #555; }
.detail-actions { display: flex; gap: 8px; flex-wrap: wrap; padding-top: 16px; border-top: 1px solid #eee; }
.btn { padding: 8px 20px; border-radius: 3px; font-size: 13px; cursor: pointer; border: 1px solid #ccc; background: #fff; color: #333; }
.btn:hover { background: #f0f0f0; }
.btn-edit { border-color: #000; color: #000; }
.btn-delete { border-color: #c00; color: #c00; }
.btn-delete:hover { background: #ffe0e0; }
</style>
