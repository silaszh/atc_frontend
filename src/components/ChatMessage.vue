<template>
    <el-row justify="end">
        <el-col :span="20">
            <span class="bubble">
                <slot />
            </span>
        </el-col>
    </el-row>
</template>

<script setup lang="ts">
import { ElRow, ElCol } from 'element-plus'
</script>

<style lang="scss" scoped>
.bubble {
    margin: 12px;
    padding: 12px;
    float: right;
    background-color: #edf3fe;
    // border: 1px solid var(--el-border-color);
    white-space: pre-wrap;
    border-radius: 16px;
}
</style>