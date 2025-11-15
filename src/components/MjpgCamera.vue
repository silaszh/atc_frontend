<template>
    <el-row v-loading="loading" class="container" :style="{
        height: height + 'px',
        width: width + 'px'
    }">
        <img v-show="available" ref="img" :id="vid" />
        <canvas v-show="available" ref="canvas"></canvas>
    </el-row>
</template>

<script setup lang="ts">
import { ElRow } from 'element-plus';
import { onActivated, onDeactivated, onMounted, onUnmounted, ref, useTemplateRef } from 'vue';
const canvas = useTemplateRef('canvas')
const img = useTemplateRef('img')

const { vid, autoload } = defineProps<{ vid: string, autoload?: boolean, width?: string, height?: string }>();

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
        ctx!.drawImage(img.value, 0, 0, width, height)
    }
    playing.value = false
}

async function load() {
    if (available.value) return
    loading.value = true
    if (img.value) {
        img.value.src = `/api/stream?id=${vid}`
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

onMounted(() => {
    if (autoload) {
        load()
        play()
    }
})

onActivated(() => {
    if (autoload) {
        load()
        play()
    }
})

onDeactivated(() => {
    available.value = false
    if (img.value) {
        img.value.src = ""
    }
    loading.value = false
    playing.value = false
})

onUnmounted(() => {
    available.value = false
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
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: relative;
    display: flex;
    justify-content: center;

    &>* {
        max-width: 100%;
        // max-height: 100%;
        // width: 100%;
        height: 100%;
    }

    img {
        object-fit: cover;
        object-position: center;
    }

    canvas {
        position: absolute;
        top: 0;
    }
}
</style>