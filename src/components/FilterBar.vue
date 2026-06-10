<template>
    <div class="filter-bar">
        <!--搜索框-->
        <input v-model="keyword" placeholder="搜索任务..." class="search-input" @input="onSearch" />
        <!--优先级筛选-->
        <select v-model="localFilter.priority" class="filter-select" @change="onFilterChange">
            <option value="all">所有优先级</option>
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
        </select>
        <!--标签筛选-->
        <select v-model="localFilter.tags" class="filter-select" multiple @change="onFilterChange">
            <option v-for="t in allTags" :key="t" :value="t">{{ t }}</option>
        </select>
        <!--清除筛选-->
        <button class="btn-clear" @click="onClear">清除筛选</button>
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()

const props = defineProps({
    filter: { type: Object, required: true }
})
const emit = defineEmits(['update:filter', 'clear'])

//本地筛选条件
const localFilter = reactive({
    priority: props.filter.priority,
    tags: [...props.filter.tags]
})
const keyword = ref(store.searchKeyword)

//所有标签
const allTags = computed(() => store.allTags)

//搜索
function onSearch() {
    store.searchTasks(keyword.value)
}

//筛选变化
function onFilterChange() {
    const newFilter = {
        priority: localFilter.priority,
        tags: [...localFilter.tags]
    }
    emit('update:filter', newFilter)
}

//清除
function onClear() {
    keyword.value = ''
    localFilter.priority = 'all'
    localFilter.tags = []
    store.clearFilters()
    emit('clear')
}
</script>

<style scoped>
.filter-bar {
    display: flex; gap: 10px; padding: 12px; background: #f5f5f5;
    border: 1px solid #ccc; border-radius: 4px; margin-bottom: 16px;
    flex-wrap: wrap; align-items: flex-start;
}
.search-input {
    flex: 1; min-width: 180px; padding: 8px; border: 1px solid #ccc;
    border-radius: 3px; font-size: 13px;
}
.filter-select {
    padding: 8px; border: 1px solid #ccc; border-radius: 3px;
    font-size: 13px; background: #fff; min-width: 100px;
}
.filter-select[multiple] { min-width: 120px; height: 70px; }
.btn-clear {
    padding: 8px 16px; background: #fff; border: 1px solid #ccc;
    border-radius: 3px; font-size: 12px; cursor: pointer; color: #333;
}
.btn-clear:hover { background: #eee; }
</style>
