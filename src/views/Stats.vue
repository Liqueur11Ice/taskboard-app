<template>
    <!--统计页面-->
    <div class="stats-page">
        <button class="btn-back" @click="$router.push('/')">← 返回看板</button>
        <h2>数据统计</h2>

        <!--概览数字卡片-->
        <StatsChart
            type=""
            title=""
            :data="overviewData"
        />

        <!--完成率进度条-->
        <div class="rate-section">
            <span class="rate-label">整体完成率</span>
            <div class="progress-bg">
                <div class="progress-fill" :style="{ width: store.completionRate + '%' }"></div>
            </div>
            <span class="rate-num">{{ store.completionRate }}%</span>
        </div>

        <!--任务状态分布柱状图-->
        <StatsChart
            type="bar"
            title="任务状态分布"
            :data="statusData"
        />

        <!--优先级分布柱状图-->
        <StatsChart
            type="bar"
            title="优先级分布"
            :data="priorityData"
        />

        <!--逾期提示-->
        <div class="overdue-notice" v-if="store.overdueTasksCount > 0">
            有 {{ store.overdueTasksCount }} 个任务已逾期，请及时处理！
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import StatsChart from '../components/StatsChart.vue'

const store = useTaskStore()

//概览数据
const overviewData = computed(() => [
    { label: '总任务', value: store.tasks.length },
    { label: '已完成', value: store.doneTasks.length },
    { label: '今日完成', value: store.todayCompletedCount },
    { label: '逾期', value: store.overdueTasksCount }
])

//状态分布
const statusData = computed(() => [
    { label: '待处理', value: store.todoTasks.length },
    { label: '进行中', value: store.doingTasks.length },
    { label: '已完成', value: store.doneTasks.length }
])

//优先级分布
const priorityData = computed(() => [
    { label: '高', value: store.tasksByPriority.high.length },
    { label: '中', value: store.tasksByPriority.medium.length },
    { label: '低', value: store.tasksByPriority.low.length }
])
</script>

<style scoped>
.stats-page { max-width: 600px; margin: 0 auto; padding: 16px; }
.stats-page h2 { margin: 0 0 16px; color: #000; }
.btn-back { padding: 8px 16px; background: #fff; border: 1px solid #ccc; border-radius: 4px; cursor: pointer; font-size: 13px; margin-bottom: 16px; }
.btn-back:hover { background: #f0f0f0; }

.rate-section { display: flex; align-items: center; gap: 10px; margin-bottom: 24px; }
.rate-label { font-size: 13px; color: #555; white-space: nowrap; }
.progress-bg { flex: 1; height: 16px; background: #e0e0e0; border-radius: 8px; overflow: hidden; border: 1px solid #ccc; }
.progress-fill { height: 100%; background: #000; border-radius: 8px; transition: width 0.3s; }
.rate-num { font-size: 14px; font-weight: bold; color: #000; min-width: 40px; }

.overdue-notice {
    margin-top: 16px; padding: 12px; background: #fff; border: 1px solid #c00;
    border-radius: 4px; color: #c00; font-size: 13px; text-align: center;
}
</style>
