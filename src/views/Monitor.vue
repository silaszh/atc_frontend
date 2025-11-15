<template>
    <ul>
        <li v-for="(employee, idx) in employeeStore.employees" @click="viewDetails(idx)">
            <el-row justify="space-between" class="employee-row">
                <el-col :span="16">
                    <el-icon>
                        <User />
                    </el-icon>
                    {{ employee.id }} |
                    {{ employee.name }}
                    <!-- {{ employee.login_time }} -->
                </el-col>
                <el-col :span="1">{{ employee.online ? '🟢' : '🔴' }}</el-col>
            </el-row>
        </li>
    </ul>
</template>

<script setup lang="ts">
import { ElRow, ElCol,ElIcon } from 'element-plus';
import { User } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router';
import { useEmployeeStore } from '@/stores/employee';
import { onBeforeMount, onUnmounted } from 'vue';

const router = useRouter()

const employeeStore = useEmployeeStore()

function viewDetails(idx: number) {
    employeeStore.selectEmployee(idx)
    router.push({
        name: 'emp', params: {
            id: employeeStore.selected!.id
        }
    })
}

// const list = [
//     {
//         id: '23373331',
//         status: '🟢',
//         login_time: '2025/10/29 10:23'
//     },
//     {
//         id: '23373332',
//         status: '🔴',
//         login_time: '2025/10/29 10:23'
//     },
//     {
//         id: '23373333',
//         status: '🔴',
//         login_time: '2025/10/29 10:23'
//     },
//     {
//         id: '23373334',
//         status: '🔴',
//         login_time: '2025/10/29 10:23'
//     },
// ]

onBeforeMount(() => {
    employeeStore.startPolling()
})

onUnmounted(() => {
    employeeStore.stopPolling()
})
</script>

<style lang="scss" scoped>
ul {
    padding: 0;
    margin: 0;
}

li {
    list-style: none;
    // width: 80%;
    padding: 0 8px;
    height: 60px;
    line-height: 60px;
    margin: 16px 0;
    border: 2px #333 solid;
    border-radius: 4px;

    &:hover {
        cursor: pointer;
        background-color: lightgray;
    }

}
</style>