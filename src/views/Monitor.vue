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
                </el-col>
                <el-col :span="1" class="circle-container">
                    <el-tooltip :content="loginTime(employee.last_login_time)" placement="top">
                        <div class="circle" :class="{ online: employee.online }"></div>
                    </el-tooltip>
                </el-col>
            </el-row>
        </li>
    </ul>
</template>

<script setup lang="ts">
import { ElRow, ElCol, ElIcon, ElTooltip } from 'element-plus';
import { User } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router';
import { useEmployeeStore } from '@/stores/employee';
import { onBeforeMount, onUnmounted } from 'vue';
import type { Dayjs } from 'dayjs';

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

function loginTime(time: Dayjs) {
    if (!time.isValid()) return '从未登录'
    return time.format('YYYY-MM-DD HH:mm:ss')
}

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
    border: 1px solid var(--el-border-color);
    // box-shadow: var(--el-box-shadow-lighter);
    border-radius: 4px;
    transition: .3s;

    .circle-container{
        display: flex;
        justify-content: center;
        align-items: center;
    }
    
    .circle {
        $d: 16px;
        width: $d;
        height: $d;
        border-radius: 50%;

        &.online {
            background-color: #67C23A;
        }

        // offline
        background-color: #F56C6C;
    }

    &:hover {
        cursor: pointer;
        background-color: #eee;
    }

}
</style>