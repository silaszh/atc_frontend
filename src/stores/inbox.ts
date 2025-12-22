import dayjs from 'dayjs'
import { defineStore } from 'pinia'
import { ref } from 'vue'

type MessageType = 'success' | 'warning' | 'danger' | 'info' | 'primary'

interface Message {
	content: string
	type: MessageType
	timestamp: string
}

export const useInboxStore = defineStore('inbox', () => {
	const inbox = ref<Message[]>([])

	function pushMessage(content: string, type: MessageType) {
		const message: Message = {
			content,
			type,
			timestamp: dayjs().format('YYYY-MM-DD HH:mm:ss'),
		}
		inbox.value.push(message)
	}

	return {
		inbox,
		pushMessage,
	}
})
