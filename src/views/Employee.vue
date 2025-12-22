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
                    <el-avatar shape="square" :size="120" fit="contain" :src="info?.avatar" />
                    <div class="info">
                        <div>{{ route.params.id }}</div>
                        <div>{{ info?.name }}</div>
                        <!-- <div>精神状态：{{ info?.state }}</div> -->
                        <div v-if="aiState">AI精神状态：{{ aiState }}</div>
                    </div>
                    <div>
                        <el-button type="primary" :icon="Cpu" @click="analyseState"
                            :loading="analysing">AI分析</el-button>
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
            <Chat :welcome="false" />
        </el-drawer>
    </el-page-header>
</template>

<script setup lang="ts">
import MjpgCamera from '@/components/MjpgCamera.vue';
import useEmployeeInfo, { type EmployeeInfo } from '@/hooks/useEmployeeInfo';
import { useEmployeeStore } from '@/stores/employee';
import { ChatLineRound, Cpu } from '@element-plus/icons-vue';
import { ElAvatar, ElButton, ElDrawer, ElMessage, ElPageHeader, ElSplitter, ElSplitterPanel } from 'element-plus';
import { onActivated, onDeactivated, ref, shallowRef, useTemplateRef, watchEffect } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Chat from './Chat.vue';
const route = useRoute()
const router = useRouter()
const { getInfo, ai } = useEmployeeInfo()
const employeeStore = useEmployeeStore()

const drawer = ref(false)
const info = ref<EmployeeInfo>()
const analysing = ref(false)
const aiState = ref<string>()

const video = useTemplateRef('video')

async function controlCamera() {
    if (!employeeStore.selected?.online) {
        ElMessage("该员工当前不在线，无法加载监控")
        return
    }
    await video.value?.load()
    video.value?.play()
}

async function analyseState() {
    analysing.value = true
    aiState.value = await ai(route.params.id as string)
    analysing.value = false
}

function goBack() {
    router.back()
}

onActivated(async () => {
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
        margin: 8px;
        text-align: center;
        line-height: 1.5;
    }
}

:deep(.drawer) {
    padding: 16px 0;
}
</style>