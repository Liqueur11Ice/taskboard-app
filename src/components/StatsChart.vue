<template>
    <div class="stats-chart-box">
        <h4 class="chart-title" v-if="title">{{ title }}</h4>
        <!--柱状图-->
        <div v-if="type === 'bar'" class="bar-chart">
            <div v-for="(item, i) in data" :key="i" class="bar-item">
                <span class="bar-label">{{ item.label }}</span>
                <div class="bar-track">
                    <div class="bar-fill" :style="{ width: barWidth(item.value) + '%' }"></div>
                </div>
                <span class="bar-value">{{ item.value }}</span>
            </div>
        </div>
        <!--饼图-->
        <div v-else-if="type === 'pie'" class="pie-wrapper">
            <div class="pie" :style="pieStyle"></div>
            <div class="pie-legend">
                <div v-for="(item, i) in data" :key="i" class="legend-item">
                    <span class="legend-dot" :style="{ background: colors[i % colors.length] }"></span>
                    {{ item.label }}: {{ item.value }}
                </div>
            </div>
        </div>
        <!--数字卡片-->
        <div v-else class="num-grid">
            <div v-for="(item, i) in data" :key="i" class="num-item">
                <span class="num-value">{{ item.value }}</span>
                <span class="num-label">{{ item.label }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    type: { type: String, default: 'bar' },   //'bar' | 'pie' | ''
    data: { type: Array, default: () => [] },  //[{label, value}, ...]
    title: { type: String, default: '' }
})

//颜色轮换
const colors = ['#000', '#666', '#999', '#bbb', '#333']

//柱状图宽度百分比
function barWidth(value) {
    const maxVal = Math.max(...props.data.map(d => d.value), 1)
    return (value / maxVal) * 100
}

//饼图相关
const pieStyle = computed(() => {
    if (!props.data.length) return {}
    const total = props.data.reduce((sum, d) => sum + d.value, 0) || 1
    let deg = 0
    const stops = props.data.map((d, i) => {
        const pct = (d.value / total) * 360
        const start = deg
        deg += pct
        return `${colors[i % colors.length]} ${start}deg ${deg}deg`
    })
    return { background: `conic-gradient(${stops.join(', ')})` }
})
</script>

<style scoped>
.stats-chart-box { margin-bottom: 16px; }
.chart-title { margin: 0 0 10px; font-size: 14px; color: #333; }

.bar-chart { display: flex; flex-direction: column; gap: 8px; }
.bar-item { display: flex; align-items: center; gap: 8px; }
.bar-label { width: 70px; font-size: 12px; color: #555; text-align: right; }
.bar-track { flex: 1; height: 18px; background: #e0e0e0; border-radius: 3px; overflow: hidden; border: 1px solid #ccc; }
.bar-fill { height: 100%; background: #666; border-radius: 3px; transition: width 0.3s; }
.bar-value { width: 30px; font-size: 12px; color: #333; font-weight: bold; }

.pie-wrapper { display: flex; align-items: center; gap: 20px; }
.pie { width: 120px; height: 120px; border-radius: 50%; border: 1px solid #ccc; }
.pie-legend { display: flex; flex-direction: column; gap: 4px; }
.legend-item { font-size: 12px; color: #555; display: flex; align-items: center; gap: 6px; }
.legend-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; }

.num-grid { display: flex; gap: 12px; }
.num-item { flex: 1; text-align: center; padding: 16px 8px; border: 1px solid #ccc; border-radius: 4px; background: #fafafa; }
.num-value { display: block; font-size: 24px; font-weight: bold; color: #000; }
.num-label { font-size: 12px; color: #666; }
</style>
