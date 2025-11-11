<template>
    <ul>
        <li v-for="employee in list" @click="viewDetails(employee.id)">
            <el-row justify="space-between" class="employee-row">
                <el-col :span="16">
                    <el-icon>
                        <User />
                    </el-icon>
                    {{ employee.id }} |
                    {{ employee.login_time }}
                </el-col>
                <el-col :span="1">{{ employee.status }}</el-col>
            </el-row>
        </li>
    </ul>
</template>

<script setup lang="ts">
import { ElRow, ElCol } from 'element-plus';
import { User } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router';

const router = useRouter()

function viewDetails(id: string) {
    router.push({
        name: 'emp', params: {
            id
        }
    })
}

const list = [
    {
        id: '23370001',
        status: '🟢',
        login_time: '2025/10/29 10:23'
    },
    {
        id: '23370002',
        status: '🔴',
        login_time: '2025/10/29 10:23'
    },
    {
        id: '23370002',
        status: '🔴',
        login_time: '2025/10/29 10:23'
    },
    {
        id: '23370001',
        status: '🟢',
        login_time: '2025/10/29 10:23'
    },
    {
        id: '23370001',
        status: '🟢',
        login_time: '2025/10/29 10:23'
    },
    {
        id: '23370001',
        status: '🟢',
        login_time: '2025/10/29 10:23'
    },
    {
        id: '23370001',
        status: '🟢',
        login_time: '2025/10/29 10:23'
    },
    {
        id: '23370001',
        status: '🟢',
        login_time: '2025/10/29 10:23'
    },
    {
        id: '23370001',
        status: '🟢',
        login_time: '2025/10/29 10:23'
    },
]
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