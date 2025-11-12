<template>
    <el-row v-loading="loading" class="container">
        <video ref="video" :id="vid" :width="width" :height="height" :autoplay="autoload" muted></video>
    </el-row>
</template>

<script setup lang="ts">
import { ElRow } from 'element-plus';
import { onActivated, onDeactivated, ref, useTemplateRef } from 'vue';
const video = useTemplateRef('video')

const { vid, autoload } = defineProps<{ vid: string, autoload?: boolean, width?: string, height?: string }>();

let pc: RTCPeerConnection | undefined
const available = ref(false)
const loading = ref(false)
const playing = ref(false)

async function play() {
    await video.value?.play()
    playing.value = true
}

function pause() {
    video.value?.pause()
    playing.value = false
}

async function load() {
    if (available.value) return
    pc = new RTCPeerConnection()
    pc.addTransceiver('video', { direction: 'recvonly' })
    if (video.value) {
        const videoEl = video.value
        pc.ontrack = (evt) => videoEl.srcObject = evt.streams[0]!
    }
    const offer = await pc.createOffer()
    await pc.setLocalDescription(offer)
    loading.value = true
    const resp = await fetch('/api/offer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: vid, sdp: pc.localDescription!.sdp, type: pc.localDescription!.type })
    })
    const answer = await resp.json()
    await pc.setRemoteDescription(answer)
    available.value = true
    loading.value = false
}

onActivated(() => {
    if (autoload) {
        load()
        play()
    }
})

onDeactivated(() => {
    available.value = false
    pc?.close()
    if (video.value) {
        video.value.src = ""
    }
    loading.value = false
    playing.value = false
})

defineExpose({
    play,
    pause,
    load,
    playing,
    loading,
    available
})
</script>

<style lang="scss" scoped>
.container {
    padding: 0;
    display: flex;
    justify-content: center;

    video {
        max-width: 100%;
        max-height: 100%;
    }
}
</style>