<template>
    <el-page-header @back="goBack" class="page">
        <template #title>返回</template>
        <template #content>
            <span> {{ route.params.id }} </span>
        </template>
        <el-splitter>
            <el-splitter-panel :resizable="false">
                <div class="left">
                    <MjpgCamera :vid="route.params.id + ''" height="480" ref="video" class="camera" />
                </div>
            </el-splitter-panel>
            <el-splitter-panel size="20%" :collapsible="true">
                <div class="right">
                    <el-avatar shape="square" :size="120" fit="contain" :src="info?.avatar"
                        style="background-color: transparent;" />
                    <el-descriptions class="info" title="员工信息" :column="1" border>
                        <el-descriptions-item>
                            <template #label>
                                <div class="cell-item">
                                    <el-icon>
                                        <Suitcase />
                                    </el-icon>
                                    工号
                                </div>
                            </template>
                            {{ route.params.id }}
                        </el-descriptions-item>
                        <el-descriptions-item>
                            <template #label>
                                <div class="cell-item">
                                    <el-icon>
                                        <User />
                                    </el-icon>
                                    姓名
                                </div>
                            </template>
                            {{ info?.name }}
                        </el-descriptions-item>
                        <el-descriptions-item v-if="aiState !== undefined">
                            <template #label>
                                <div class="cell-item">
                                    工作状态
                                </div>
                            </template>
                            <el-tag size="small" :type="aiState?.color">
                                {{ aiState?.desc }}
                            </el-tag>
                        </el-descriptions-item>
                    </el-descriptions>
                    <div>
                        <el-button type="primary" :icon="Cpu" @click="analyseState" :loading="analysing"
                            :disabled="!employeeStore.getEmployeeById(route.params.id as string)?.online">AI分析</el-button>
                        <el-button type="primary" :icon="ChatLineRound" @click="drawer = true">
                            AI问答
                        </el-button>
                    </div>
                </div>
            </el-splitter-panel>
        </el-splitter>
        <el-drawer v-model="drawer" body-class="drawer">
            <template #header>
                <span>快捷AI问答</span>
            </template>
            <Chat :welcome="false" :placeholder="`请问${info?.name}的工作状态如何？`" />
        </el-drawer>
    </el-page-header>
</template>

<script setup lang="ts">
import MjpgCamera from '@/components/MjpgCamera.vue';
import useEmployeeInfo, { type EmployeeInfo } from '@/hooks/useEmployeeInfo';
import { useEmployeeStore } from '@/stores/employee';
import { ChatLineRound, Cpu, Suitcase, User } from '@element-plus/icons-vue';
import { ElAvatar, ElButton, ElDescriptions, ElDescriptionsItem, ElDrawer, ElMessage, ElPageHeader, ElSplitter, ElSplitterPanel, ElTag } from 'element-plus';
import { onActivated, onDeactivated, ref, useTemplateRef } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Chat from './Chat.vue';
import useLLM from '@/hooks/useLLM';
import { useInboxStore } from '@/stores/inbox';
const route = useRoute()
const router = useRouter()
const { getInfo } = useEmployeeInfo()
const { analyse } = useLLM()
const employeeStore = useEmployeeStore()
const inboxStore = useInboxStore()

const drawer = ref(false)
const info = ref<EmployeeInfo>()
const analysing = ref(false)

const video = useTemplateRef('video')

async function controlCamera() {
    if (!employeeStore.getEmployeeById(route.params.id as string)?.online) {
        ElMessage("该员工当前不在线，无法加载监控")
        return
    }
    await video.value?.load()
    video.value?.play()
}

type Color = "info" | "danger" | "warning" | "success"
const aiState = ref<{ color: Color, desc: string }>()

const level_color: Color[] = [
    'info',
    'danger',
    'danger',
    'warning',
    'success',
]

async function analyseState() {
    analysing.value = true
    const res = await analyse(route.params.id as string)
    if (!res.online) {
        analysing.value = false
        ElMessage("该员工当前不在线")
        return
    }
    const analysis = res.analysis
    console.log(analysis)
    const idx = analysis.level_code
    if (idx > 0 && idx < level_color.length) {
        aiState.value = {
            desc: analysis.level_name,
            color: level_color[idx]!
        }
        const msg = `员工 ${info.value?.name}(${info.value?.id}) 工作状态分析为${aiState.value.desc}`
        inboxStore.pushMessage(msg, aiState.value.color)
    } else aiState.value = {
        desc: '未知',
        color: level_color[0]!
    }
    analysing.value = false
}

function goBack() {
    router.back()
}

onActivated(async () => {
    aiState.value = undefined
    info.value = undefined
    info.value = await getInfo(route.params.id as string)
    controlCamera()
})

onDeactivated(() => {
    analysing.value = false
})
</script>

<style lang="scss" scoped>
.left {
    display: flex;
    justify-content: center;

    .camera {
        width: 100%;
    }
}

.right {
    padding: 8px;
    display: flex;
    align-items: center;
    flex-direction: column;

    .info {
        margin: 12px;
    }
}

:deep(.drawer) {
    padding: 16px 0;
}
</style>