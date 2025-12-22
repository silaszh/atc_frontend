<template>
    <el-row justify="space-evenly">
        <el-col :span="16">
            <el-card class="item" id="statistic-card" body-class="statistic-container">
                <el-statistic class="num" title="在线人数" :value="employeeStore.online.length"
                    :suffix="'/ ' + employeeStore.employees.length" />
                <h2>系统已守护飞行安全{{ duration }}</h2>
                <Pie class="pie" :data="pieData" :options="options" />
            </el-card>
        </el-col>
        <el-col :span="6">
            <el-card class="item" id="cam-card" body-class="camera-container" footer-class="camera-more">
                <template v-if="firstFour.length != 0">
                    <MjpgCamera v-for="employee in firstFour" :key="employee.id" :vid="employee.id"
                        @click="$router.push({ name: 'emp', params: { id: employee.id } })" autoload />
                </template>
                <el-empty v-else class="empty" :image-size="100" description="无在线员工" />
                <template #footer>
                    <el-button @click="employeeStore.fetchEmployees" :icon="Refresh" circle />
                    <el-link @click="seeMore">
                        查看更多
                        <el-icon>
                            <ArrowRight />
                        </el-icon>
                    </el-link>
                </template>
            </el-card>
        </el-col>
    </el-row>
    <el-timeline class="timeline" reverse>
        <el-timeline-item v-for="(msg, index) in inboxStore.inbox" :key="index"
            :timestamp="msg.timestamp"
            :type="msg.type">
            {{ msg.content }}
        </el-timeline-item>
    </el-timeline>
</template>

<script setup lang="ts">
import { ElButton, ElCard, ElCol, ElEmpty, ElIcon, ElRow, ElStatistic, ElLink, ElTimeline, ElTimelineItem } from 'element-plus';
import { ArrowRight, Refresh } from '@element-plus/icons-vue';
import { Pie } from 'vue-chartjs';

import { Chart as ChartJS, ArcElement, Tooltip, type ChartData, type ChartOptions } from 'chart.js'
import dayjs from 'dayjs';
import { computed, onBeforeMount, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';

import MjpgCamera from '@/components/MjpgCamera.vue';
import { useEmployeeStore } from '@/stores/employee';
import { useInboxStore } from '@/stores/inbox';
ChartJS.register(ArcElement, Tooltip)

const employeeStore = useEmployeeStore()
const inboxStore = useInboxStore()
const router = useRouter();

const firstFour = computed(() => employeeStore.online.slice(0, 4))
const pieData = computed(() => {
    const online = employeeStore.online.length
    const offline = employeeStore.employees.length - online
    return {
        labels: ['在线', '离线'],
        datasets: [
            {
                backgroundColor: ['#409EFF', '#909399'],
                data: [online, offline],
            }
        ]
    } as ChartData<'pie'>
})

const options: ChartOptions<'pie'> = {
    plugins: {
        tooltip: {
            titleFont: {
                size: 18
            },
            bodyFont: {
                size: 24
            },
            boxPadding: 6
        }
    }
}

const duration = ref('');

function seeMore() {
    router.push('/monitor');
}

function updateDuration() {
    const target = dayjs('2025-01-01')
    const now = dayjs()
    const days = now.diff(target, 'day')
    const hours = now.diff(target.add(days, 'day'), 'hour')
    const minutes = now.diff(target.add(days, 'day').add(hours, 'hour'), 'minute')
    const seconds = now.diff(target.add(days, 'day').add(hours, 'hour').add(minutes, 'minute'), 'second')
    duration.value = `${days}天${hours}小时${minutes}分钟${seconds}秒`
}

let interval: number

onBeforeMount(() => {
    employeeStore.startPolling()
    updateDuration()
    interval = setInterval(updateDuration, 1000)
})

onUnmounted(() => {
    employeeStore.stopPolling()
    clearInterval(interval)
})
</script>

<style lang="scss" scoped>
.item {
    width: 100%;
    height: 300px;
}

#statistic-card {
    display: flex;

    :deep(.statistic-container) {
        flex-grow: 1;
        display: grid;
        grid-template-columns: 3fr 7fr;
        grid-template-rows: repeat(3, 1fr);
        grid-template-areas:
            "num time"
            "pie chart"
            "pie chart";

        .num {
            grid-area: num;
        }

        .pie {
            grid-area: pie;
            max-width: 100%;
            max-height: 100%;
            width: auto !important;
            height: auto !important;
        }
    }

}


#cam-card {
    display: grid;
    grid-template-rows: 5fr 1fr;

    :deep(.camera-container) {
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-template-rows: 1fr 1fr;
        gap: 5px;

        &>* {
            min-width: 0;
            min-height: 0;
            width: 100%;
            height: 100%;
            cursor: pointer;
        }

        .empty {
            padding: 0;
            grid-row: 1 / span 2;
            grid-column: 1 / span 2;
        }
    }

    :deep(.camera-more) {
        display: flex;
        justify-content: space-between;
    }
}

.timeline {
    margin-top: 36px;
}
</style>