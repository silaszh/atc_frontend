<template>
    <div id="welcome">
        欢迎回来！今天需要了解什么？
        <div class="tasks">
            试试说：
            <ul>
                <li v-for="task in tasks" :key="task" @click="$emit('task', task)">
                    {{ task }}
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useEmployeeStore } from '@/stores/employee';
import { onMounted, ref } from 'vue';

defineEmits(['task'])

const employeeStore = useEmployeeStore()

const tasks = ref<string[]>([])

onMounted(async () => {
    if (employeeStore.employees.length == 0) {
        await employeeStore.fetchEmployees()
    }

    const { employees } = employeeStore

    const idx1 = Math.floor(employees.length * Math.random())
    const idx2 = Math.floor(employees.length * Math.random())

    tasks.value = [
        "请给我一份所有员工的状态概览。",
        `请帮我分析一下员工${employees[idx1]!.name}现在的工作状态。`,
        `员工${employees[idx2]!.name}近期工作状态的趋势如何？`,
    ]
})



</script>

<style lang="scss" scoped>
#welcome {
    padding-top: 100px;
    font-size: 26px;
    color: #666;
    text-align: center;
    background: linear-gradient(to bottom, #00d2ff, #3a7bd5);
    background-clip: text;
    color: transparent;

    .tasks {
        margin: 20px auto;
        padding: 12px;
        text-align: left;
        width: 60%;
        border: 2px solid var(--el-border-color);
        border-radius: 8px;
        font-size: 20px;

        ul {
            color: #333;
            list-style: none;
            padding: 0;
            margin: 10px 0 0 0;
            font-size: 16px;

            li {
                padding: 0;
                line-height: 32px;
                margin: 8px 20px;
                cursor: pointer;
                transition: .3s;

                &:hover {
                    color: var(--el-menu-active-color);
                }
            }
        }
    }

}
</style>