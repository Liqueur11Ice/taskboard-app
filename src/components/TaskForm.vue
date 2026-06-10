<template>
    <!--弹窗：添加或编辑任务-->
    <div class="form-overlay" v-if="visible" @click.self="handleCancel">
        <div class="form-box">
            <h3>{{ mode === 'edit' ? '编辑任务' : '添加任务' }}</h3>
            <form @submit.prevent="handleSubmit">
                <!--标题（必填）-->
                <div class="field">
                    <label>标题 <span class="req">*</span></label>
                    <input v-model="form.title" required placeholder="输入任务标题（1-50字）" maxlength="50" />
                </div>
                <!--描述-->
                <div class="field">
                    <label>描述</label>
                    <textarea v-model="form.description" placeholder="任务描述" rows="3"></textarea>
                </div>
                <!--优先级-->
                <div class="field">
                    <label>优先级</label>
                    <select v-model="form.priority">
                        <option value="low">低</option>
                        <option value="medium" selected>中</option>
                        <option value="high">高</option>
                    </select>
                </div>
                <!--截止日期-->
                <div class="field">
                    <label>截止日期</label>
                    <input type="date" v-model="form.deadlineStr" />
                </div>
                <!--标签-->
                <div class="field">
                    <label>标签（逗号分隔）</label>
                    <input v-model="tagsInput" placeholder="例如: 算法作业, 实验报告" />
                </div>
                <!--按钮组-->
                <div class="form-actions">
                    <button type="button" class="btn btn-cancel" @click="handleCancel">取消</button>
                    <button type="submit" class="btn btn-submit">{{ mode === 'edit' ? '保存' : '添加' }}</button>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const props = defineProps({
    visible: Boolean,
    task: { type: Object, default: null },  //编辑模式下传入的任务
    mode: { type: String, default: 'create' }  //'create' 或 'edit'
})
const emit = defineEmits(['submit', 'cancel'])
const store = useTaskStore()

//表单数据
const form = ref({ title: '', description: '', priority: 'medium', deadlineStr: '', status: 'todo' })
const tagsInput = ref('')

//监听弹窗打开，初始化表单
watch(() => props.visible, (val) => {
    if (!val) return
    if (props.mode === 'edit' && props.task) {
        //编辑模式：填入已有数据
        form.value = {
            title: props.task.title,
            description: props.task.description || '',
            priority: props.task.priority,
            deadlineStr: props.task.deadline ? timestampToDateStr(props.task.deadline) : '',
            status: props.task.status
        }
        tagsInput.value = (props.task.tags || []).join(', ')
    } else {
        //新增模式：清空
        form.value = { title: '', description: '', priority: 'medium', deadlineStr: '', status: 'todo' }
        tagsInput.value = ''
    }
})

//把时间戳转成date input用的yyyy-mm-dd格式
function timestampToDateStr(ts) {
    if (!ts) return ''
    const d = new Date(ts)
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
}

//提交表单
function handleSubmit() {
    //标签字符串转数组
    const tags = tagsInput.value ? tagsInput.value.split(/[,，]/).map(s => s.trim()).filter(s => s) : []
    //日期字符串转时间戳
    const deadline = form.value.deadlineStr ? new Date(form.value.deadlineStr).getTime() : null
    const data = {
        title: form.value.title,
        description: form.value.description,
        priority: form.value.priority,
        tags: tags,
        deadline: deadline,
        status: props.mode === 'edit' ? props.task.status : 'todo'
    }
    emit('submit', data)
}

//取消
function handleCancel() {
    emit('cancel')
}
</script>

<style scoped>
.form-overlay {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.4);
    display: flex; align-items: center; justify-content: center;
    z-index: 100;
}
.form-box {
    background: #fff; border: 1px solid #ccc; border-radius: 4px;
    padding: 24px; width: 420px; max-width: 90%;
}
.form-box h3 { margin: 0 0 16px; color: #000; }
.field { margin-bottom: 12px; }
.field label { display: block; font-size: 13px; color: #333; margin-bottom: 4px; }
.req { color: #c00; }
.field input, .field textarea, .field select {
    width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 3px;
    font-size: 13px; box-sizing: border-box;
}
.field textarea { resize: vertical; }
.form-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 16px; }
.btn { padding: 8px 20px; border-radius: 3px; font-size: 13px; cursor: pointer; border: 1px solid #ccc; }
.btn-cancel { background: #fff; color: #333; }
.btn-submit { background: #000; color: #fff; border-color: #000; }
.btn-submit:hover { background: #333; }
</style>
