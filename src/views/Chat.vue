<template>
    <div class="chat-container" @click="toggleCollapse(false)">
        <el-scrollbar class="chat" ref="scrollbar">
            <template v-if="messages.length" v-for="{ role, content } in messages">
                <ChatMessage v-if="role == 'user'">
                    {{ content }}
                </ChatMessage>
                <ChatResponse v-else :raw="content" />
            </template>
            <template v-else>
                <Welcome v-if="welcome" id="welcome" @task="(task) => { msg = task; sendMessage(); }" />
            </template>
        </el-scrollbar>
        <div id="chatbox" :class="{ collapsed }">
            <textarea v-model="msg" ref="textarea" @keypress.enter.prevent="sendMessageByEnter"></textarea>
            <div id="send">
                <el-icon v-if="msg" id="send-btn" @click="sendMessage">
                    <Top />
                </el-icon>
                <el-icon v-else id="col-btn" @click.stop="toggleCollapse">
                    <Bottom />
                </el-icon>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUpdated, ref, useTemplateRef, watch } from 'vue';
import ChatMessage from '@/components/ChatMessage.vue';
import { Top, Bottom } from '@element-plus/icons-vue';
import useLLM from '@/hooks/useLLM';
import ChatResponse from '@/components/ChatResponse.vue';
import { ElIcon, ElScrollbar } from 'element-plus';
import Welcome from '@/components/Welcome.vue';

const scrollbar = useTemplateRef("scrollbar")
const textarea = useTemplateRef("textarea")

const { welcome = true, placeholder } = defineProps<{ welcome?: boolean, placeholder?: string }>()

const messages = ref<{
    role: 'user' | 'assistant';
    content: string;
}[]>([])

const msg = ref<string>("")
const collapsed = ref<boolean>(false)

const { prompt } = useLLM()

async function sendMessage() {
    const m = msg.value
    msg.value = "";
    messages.value.push({ role: 'user', content: m });
    const res = await prompt(m)
    console.log(res)
    // const res = { message: m }
    messages.value.push({ role: 'assistant', content: res.message });
}

onUpdated(() => {
    scrollbar.value?.setScrollTop(scrollbar.value.wrapRef!.scrollHeight);
});

function sendMessageByEnter(event: KeyboardEvent) {
    if (event.shiftKey || event.ctrlKey) {
        msg.value += "\n";
    } else {
        sendMessage();
    }
}

function toggleCollapse(force?: boolean) {
    if (typeof force === "boolean") {
        collapsed.value = force;
    } else {
        collapsed.value = !collapsed.value;
    }
    if (!collapsed.value) {
        textarea.value?.focus();
    }
}

onMounted(() => {
    if (placeholder !== undefined) {
        msg.value = placeholder;
    }
})

watch(() => placeholder, (newVal) => {
    if (newVal !== undefined) {
        msg.value = newVal;
    }
})

</script>

<style lang="scss" scoped>
.chat-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    height: 100%;
    overflow: hidden;

    .chat {
        width: 80%;

        #welcome {
            height: 100%;
            overflow: hidden;
        }
    }

    #chatbox {
        position: sticky;
        bottom: 0;
        left: 0;
        right: 0;
        width: 70%;
        height: 160px;
        flex-shrink: 0;
        background-color: #fff;
        border-radius: 20px;
        box-shadow: var(--el-box-shadow-light);
        box-sizing: border-box;
        padding: 16px;
        margin-bottom: 8px;
        overflow: hidden;
        transition: .3s;

        &.collapsed {
            width: 0;
            padding: 0;
            height: 0;
        }

        textarea {
            width: 100%;
            height: 70%;
            border: none;
            outline: none;
            resize: none;
            font-size: 16px;
            font-family: '微软雅黑';
            scrollbar-width: none;
        }

        #send {
            width: 100%;
            font-size: 30px;
            padding: 2px;
            display: flex;
            justify-content: right;

            #send-btn {
                border-radius: 50%;
                font-size: 24px;
                text-align: center;
                padding: 5px;
                border: 1px solid var(--el-border-color);
                margin-right: 8px;

                background-color: rgb(51, 126, 204);
                color: #fff;
            }

            #col-btn {
                @extend #send-btn;
                background-color: #fff;
                color: rgb(51, 126, 204);
            }
        }
    }
}
</style>