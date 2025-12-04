<template>
    <el-row justify="center">
        <el-col :span="22">
            <span class="bubble" v-html="html">
            </span>
        </el-col>
    </el-row>
</template>

<script setup lang="ts">
import { ElRow, ElCol } from 'element-plus'
import { onBeforeMount, ref } from 'vue'
import markdownit from 'markdown-it'
import hljs from 'highlight.js'

const { raw } = defineProps<{ raw: string }>()

const md = new markdownit({
    highlight: function (str, lang) {
        if (lang && hljs.getLanguage(lang)) {
            try {
                return hljs.highlight(lang, str).value;
            } catch (__) { }
        }

        return ''; // 使用额外的默认转义
    }
})
const html = ref<string>()

onBeforeMount(() => {
    html.value = md.render(raw)
})

</script>

<style lang="scss" scoped>
.bubble {
    margin: 12px;
    padding: 12px;
    float: left;
    // background-color: #edf3fe;
    // border: 1px solid var(--el-border-color);
    // white-space: pre-wrap;
    border-radius: 20px;
}
</style>