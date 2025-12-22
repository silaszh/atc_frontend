import { useInboxStore } from '@/stores/inbox'
import { ElNotification } from 'element-plus'
import io, { Socket } from 'socket.io-client'
import { useRouter } from 'vue-router'

export default function useEmotionWarning() {
	const inboxStore = useInboxStore()
	let socket: Socket | undefined

	function start() {
		const router = useRouter()
		socket = io('/')
		socket.on('connect', () => {
			console.log('Connected to WebSocket')
		})
		socket.on('warning_update', (data: string[]) => {
			console.log('Received emotion', data)
			for (let id of data) {
				ElNotification({
					title: '检测到异常情绪，请注意安全！',
					message: `员工 ${id} 情绪异常`,
					type: 'warning',
					onClick: () => {
						router.push({
							name: 'emp',
							params: { id },
						})
					},
				})
				inboxStore.pushMessage(`员工 ${id} 情绪异常`, 'warning')
			}
		})
	}

	function stop() {
		if (socket) {
			socket.close()
		}
	}
	return { start, stop }
}
