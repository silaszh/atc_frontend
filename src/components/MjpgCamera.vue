<template>
    <el-row v-loading="loading" class="container">
        <img ref="img" :id="vid" :width="width" :height="height" />
        <canvas ref="canvas" :id="vid + 'canvas'" :width="width" :height="height"></canvas>
    </el-row>
</template>

<script setup lang="ts">
import { ElRow } from 'element-plus';
import { onActivated, onDeactivated, ref, useTemplateRef } from 'vue';
const canvas = useTemplateRef('canvas')
const img = useTemplateRef('img')

const { vid, autoload } = defineProps<{ vid: string, autoload?: boolean, width?: string, height?: string }>();

let pc: RTCPeerConnection | undefined
const available = ref(false)
const loading = ref(false)
const playing = ref(false)

async function play() {
    if (canvas.value) {
        const ctx = canvas.value.getContext("2d")
        ctx!.clearRect(0, 0, canvas.value.width, canvas.value.height)
    }
    playing.value = true
}

function pause() {
    if (canvas.value && img.value) {
        const ctx = canvas.value.getContext("2d")
        const { width, height } = img.value
        canvas.value!.width = width
        canvas.value!.height = height
        ctx!.drawImage(img.value, 0, 0, width, height)
    }
    playing.value = false
}

async function load() {
    if (available.value) return
    if (img.value) {
        img.value.src = "/api/stream"
        img.value.addEventListener("load", () => {
            if (canvas.value) {
                canvas.value.width = img.value!.width
                canvas.value.height = img.value!.height
            }
            available.value = true
            loading.value = false
        })
    }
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
    if (img.value) {
        img.value.src = ""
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
    align-items: center;

    img {
        max-width: 100%;
        max-height: 100%;
        width: fit-content;
        height: fit-content;
        position: relative;
    }

    canvas {
        position: absolute;
        top: 0;
    }
}
</style>