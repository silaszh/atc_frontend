<template>
    <el-page-header @back="goBack" class="page">
        <template #title>返回</template>
        <template #content>
            <span> {{ route.params.id }} </span>
        </template>
        <el-splitter>
            <el-splitter-panel :resizable="false">
                <div class="left">
                    <video ref="video"></video>
                </div>
            </el-splitter-panel>
            <el-splitter-panel size="20%" :collapsible="true">
                <div class="right">
                    <el-avatar shape="square" :size="120" fit="contain" :src="info?.avatar" />
                    <div class="info">
                        <div>{{ route.params.id }}</div>
                        <div>{{ info?.name }}</div>
                        <div>精神状态：{{ info?.state }}</div>
                        <div v-if="aiState">AI精神状态：{{ aiState }}</div>
                    </div>
                    <div>
                        <el-button type="primary" :icon="VideoCamera" @click="playCam"
                            :disabled="playing">加载监控</el-button>
                        <el-button type="primary" :icon="Cpu" @click="analyseState"
                            :loading="analysing">AI分析</el-button>
                    </div>
                </div>
            </el-splitter-panel>
        </el-splitter>
    </el-page-header>
</template>

<script setup lang="ts">
import useEmployeeInfo, { type EmployeeInfo } from '@/hooks/useEmployeeInfo';
import { Cpu, VideoCamera } from '@element-plus/icons-vue';
import { ElAvatar, ElPageHeader, ElSplitterPanel } from 'element-plus';
import { onActivated, onDeactivated, ref, useTemplateRef } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const route = useRoute()
const router = useRouter()

const { getInfo, ai } = useEmployeeInfo()
const info = ref<EmployeeInfo>()
const analysing = ref(false)
const aiState = ref<string>()
const playing = ref(false)

const video = useTemplateRef('video')
let pc: RTCPeerConnection | undefined

async function playCam() {
    playing.value = true
    pc = new RTCPeerConnection();
    pc.addTransceiver('video', { direction: 'recvonly' });

    if (video.value) {
        const videoEl = video.value
        pc.ontrack = (evt) => videoEl.srcObject = evt.streams[0]!;
        videoEl.play()
    }
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    const resp = await fetch('/api/offer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sdp: pc.localDescription!.sdp, type: pc.localDescription!.type })
    });
    const answer = await resp.json();
    await pc.setRemoteDescription(answer);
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
})

onDeactivated(() => {
    pc?.close()
    analysing.value = false
    playing.value = false
    if (video.value) video.value.src = ""

})
</script>

<style lang="scss" scoped>
.left {
    display: flex;
    justify-content: center;

    video {
        height: 480px;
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