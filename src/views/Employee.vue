<template>
    <el-page-header @back="goBack" class="page">
        <template #title>返回</template>
        <template #content>
            <span> {{ route.params.id }} </span>
        </template>
        <el-splitter>
            <el-splitter-panel :resizable="false">
                <div class="left">
                    <!-- <RtcCamera :vid="route.params.id + ''" height="480" ref="video" class="camera" /> -->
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
                        <el-button @click="controlCamera" :type="camBtn.type" :icon="camBtn.icon"
                            :loading="camBtn.loading">
                            {{ camBtn.text }}
                        </el-button>
                        <el-button type="primary" :icon="Cpu" @click="analyseState"
                            :loading="analysing">AI分析</el-button>
                    </div>
                </div>
            </el-splitter-panel>
        </el-splitter>
    </el-page-header>
</template>

<script setup lang="ts">
import MjpgCamera from '@/components/MjpgCamera.vue';
// import RtcCamera from '@/components/RtcCamera.vue';
import useEmployeeInfo, { type EmployeeInfo } from '@/hooks/useEmployeeInfo';
import { useEmployeeStore } from '@/stores/employee';
import { Cpu, VideoCamera, VideoPause, VideoPlay } from '@element-plus/icons-vue';
import { ElAvatar, ElButton, ElMessage, ElPageHeader, ElSplitter, ElSplitterPanel } from 'element-plus';
import { onActivated, onDeactivated, ref, shallowRef, useTemplateRef, watchEffect } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const route = useRoute()
const router = useRouter()
const { getInfo, ai } = useEmployeeInfo()
const employeeStore = useEmployeeStore()

const info = ref<EmployeeInfo>()
const analysing = ref(false)
const aiState = ref<string>()

const video = useTemplateRef('video')


const camBtn = shallowRef({
    type: "primary" as "primary" | "success",
    icon: VideoCamera,
    loading: false,
    text: "加载监控"
})


watchEffect(() => {
    if (video.value?.available) {
        if (video.value.playing) {
            camBtn.value = {
                icon: VideoPause,
                text: "暂停监控",
                type: "success",
                loading: false
            }
        } else {
            camBtn.value = {
                icon: VideoPlay,
                text: "播放监控",
                type: "success",
                loading: false
            }
        }
    } else {
        camBtn.value = {
            type: "primary",
            icon: VideoCamera,
            text: "加载监控",
            loading: video.value?.loading ?? false,
        }
    }
})

async function controlCamera() {
    if (!employeeStore.selected?.online) {
        ElMessage("该员工当前不在线，无法加载监控")
        return
    }
    if (video.value?.playing) {
        video.value.pause()
    } else {
        await video.value?.load()
        video.value?.play()
    }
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
    console.log(info.value)
    info.value = await getInfo(route.params.id as string)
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
    }
}
</style>