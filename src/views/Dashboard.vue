<template>
    <el-row justify="space-evenly">
        <el-col :span="16" class="item"></el-col>
        <el-col :span="6" class="item">
            <div id="camera-container">
                <MjpgCamera vid="23373331" autoload />
                <MjpgCamera vid="23373332" autoload />
                <MjpgCamera vid="23373333" autoload />
                <MjpgCamera vid="23373334" autoload />
            </div>
        </el-col>
    </el-row>
</template>

<script setup lang="ts">
import MjpgCamera from '@/components/MjpgCamera.vue';
import { ElCol, ElRow } from 'element-plus';
</script>

<style lang="scss" scoped>
.item {
    background-color: #ccc;
    height: 300px;
}

#camera-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    height: 100%;

    &>* {
        min-width: 0;
        min-height: 0;
        width: 100%;
        height: 100%;
        border: 1px solid black;
    }
}
</style>