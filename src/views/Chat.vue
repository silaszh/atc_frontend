<template>
    <div class="chat-container">
        <el-scrollbar class="chat" ref="scrollbar">
            <template v-for="{ role, content } in messages">
                <ChatMessage v-if="role == 'user'">
                    {{ content }}
                </ChatMessage>
                <ChatResponse v-else :raw="content" />
            </template>
        </el-scrollbar>
        <div id="chatbox">
            <textarea v-model="msg" @keypress.enter.prevent="sendMessageByEnter"></textarea>
            <div id="send">
                <el-icon id="send-btn" @click="sendMessage">
                    <Upload />
                </el-icon>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onUpdated, ref, useTemplateRef } from 'vue';
import ChatMessage from '@/components/ChatMessage.vue';
import { Upload } from '@element-plus/icons-vue';
import useLLM from '@/hooks/useLLM';
import ChatResponse from '@/components/ChatResponse.vue';
import { ElIcon, ElScrollbar } from 'element-plus';

const scrollbar = useTemplateRef("scrollbar")

const messages = ref<{
    role: 'user' | 'assistant';
    content: string;
}[]>([
    /*     { role: 'user', content: "99898989889" },
        { role: 'assistant', content: "hello world" },
        { role: 'assistant', content: "hello world" },
        { role: 'user', content: "hello world" },
        { role: 'assistant', content: "hello world" }, */
])
const msg = ref<string>("")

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
    }

    #chatbox {
        position: sticky;
        bottom: 0;
        left: 0;
        right: 0;
        width: 80%;
        height: 200px;
        flex-shrink: 0;
        background-color: #fff;
        border-radius: 20px;
        box-shadow: 5px 5px 10px #b3b3b3,
            -5px -5px 10px #fff;
        box-sizing: border-box;
        padding: 16px;
        margin-bottom: 8px;

        textarea {
            width: 100%;
            height: 80%;
            border: none;
            outline: none;
            resize: none;
            font-size: 16px;
            font-family: '微软雅黑';
        }

        #send {
            width: 100%;
            bottom: 0;
            font-size: 30px;
            padding: 2px;
            display: flex;
            justify-content: right;

            #send-btn {
                margin-right: 8px;
            }
        }
    }
}
</style>