import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', {
    //数据持久化配置
    persist: {
        key: 'taskboard-tasks',
        storage: localStorage
    },

    //状态
    state: () => ({
        tasks: [],               //任务数组
        filter: {                //筛选条件
            priority: 'all',     //优先级筛选
            tags: []             //标签筛选
        },
        searchKeyword: ''        //搜索关键词
    }),

    //计算属性
    getters: {
        //待处理任务列表
        todoTasks: (state) => state.tasks.filter(t => t.status === 'todo'),
        //进行中任务列表
        doingTasks: (state) => state.tasks.filter(t => t.status === 'doing'),
        //已完成任务列表
        doneTasks: (state) => state.tasks.filter(t => t.status === 'done'),
        //按优先级分组
        tasksByPriority: (state) => {
            return {
                high: state.tasks.filter(t => t.priority === 'high'),
                medium: state.tasks.filter(t => t.priority === 'medium'),
                low: state.tasks.filter(t => t.priority === 'low')
            }
        },
        //逾期任务数量（未完成且过截止日期的）
        overdueTasksCount: (state) => {
            const now = Date.now()
            return state.tasks.filter(t => t.status !== 'done' && t.deadline && t.deadline < now).length
        },

        //今日完成任务数
        todayCompletedCount: (state) => {
            const todayStart = new Date()
            todayStart.setHours(0, 0, 0, 0)
            return state.tasks.filter(t => t.status === 'done' && t.updateTime >= todayStart.getTime()).length
        },
        //完成率（已完成任务数/总任务数）
        completionRate: (state) => {
            const total = state.tasks.length
            if (total === 0) return 0
            return Math.round((state.tasks.filter(t => t.status === 'done').length / total) * 100)
        },
        //根据state中的筛选条件和搜索关键词过滤任务
        filteredTasks: (state) => {
            return state.tasks.filter(t => {
                //关键词搜索（不区分大小写）
                if (state.searchKeyword) {
                    const kw = state.searchKeyword.toLowerCase()
                    if (!t.title.toLowerCase().includes(kw) && !t.description.toLowerCase().includes(kw)) {
                        return false
                    }
                }
                //优先级筛选
                if (state.filter.priority !== 'all' && t.priority !== state.filter.priority) {
                    return false
                }
                //标签筛选（交集：任务必须包含所有选中的标签）
                if (state.filter.tags.length > 0) {
                    if (!state.filter.tags.every(tag => t.tags.includes(tag))) {
                        return false
                    }
                }
                return true
            })
        },
        //根据ID查找单个任务
        taskById: (state) => (id) => state.tasks.find(t => t.id === id),
        //获取所有用过的标签
        allTags: (state) => {
            const tags = new Set()
            state.tasks.forEach(t => t.tags.forEach(tag => tags.add(tag)))
            return [...tags]
        }
    },

    //方法：对任务的所有操作
    actions: {
        //添加新任务
        addTask(task) {
            const now = Date.now()
            this.tasks.push({
                id: now,
                title: task.title,
                description: task.description || '',
                priority: task.priority || 'medium',
                tags: task.tags || [],
                deadline: task.deadline || null,    //时间戳
                status: task.status || 'todo',
                createTime: now,
                updateTime: now,
                creatorId: ''
            })
        },
        //更新任务
        updateTask(id, updates) {
            const idx = this.tasks.findIndex(t => t.id === id)
            if (idx !== -1) {
                updates.updateTime = Date.now()  //自动更新修改时间
                Object.assign(this.tasks[idx], updates)
            }
        },
        //删除任务
        deleteTask(id) {
            this.tasks = this.tasks.filter(t => t.id !== id)
        },
        //移动任务到新状态
        moveTask(id, newStatus) {
            const task = this.tasks.find(t => t.id === id)
            if (task) {
                task.status = newStatus
                task.updateTime = Date.now()
            }
        },
        //搜索任务
        searchTasks(keyword) {
            this.searchKeyword = keyword
        },
        //按优先级筛选
        filterByPriority(priority) {
            this.filter.priority = priority
        },
        //按标签筛选
        filterByTags(tags) {
            this.filter.tags = tags
        },
        //清除筛选条件
        clearFilters() {
            this.searchKeyword = ''
            this.filter.priority = 'all'
            this.filter.tags = []
        }
    }
})
