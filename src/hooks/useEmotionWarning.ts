import { useEmployeeStore } from '@/stores/employee'
import { useInboxStore } from '@/stores/inbox'
import { ElNotification } from 'element-plus'
import io, { Socket } from 'socket.io-client'
import { useRouter } from 'vue-router'

export default function useEmotionWarning() {
	const inboxStore = useInboxStore()
	const employeeStore = useEmployeeStore()
	let socket: Socket | undefined

	function start() {
		const router = useRouter()
		socket = io('/')
		socket.on('connect', () => {
			console.log('Connected to WebSocket')
		})
		socket.on('warning_update', (data: string[]) => {
			console.log('Received warning_update', data)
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
				const msg = `员工 ${
					employeeStore.getEmployeeById(id)?.name
				}(${id}) 情绪异常`
				inboxStore.pushMessage(msg, 'warning')
			}
		})

		socket.on('warning_lift', (data: string[]) => {
			console.log('Received warning_lift', data)
			for (let id of data) {
				ElNotification({
					title: '检测到情绪变更！',
					message: `员工 ${id} 情绪异常解除`,
					type: 'primary',
					onClick: () => {
						router.push({
							name: 'emp',
							params: { id },
						})
					},
				})
				const msg = `员工 ${
					employeeStore.getEmployeeById(id)?.name
				}(${id}) 情绪异常解除`
				inboxStore.pushMessage(msg, 'primary')
			}
		})

		socket.on('danger_update', (data: string[]) => {
			console.log('Received danger_update', data)
			for (let id of data) {
				ElNotification({
					title: '检测到异常情况，请注意安全！',
					message: `员工 ${id} 疑似脱岗`,
					type: 'error',
					onClick: () => {
						router.push({
							name: 'emp',
							params: { id },
						})
					},
				})
				const msg = `员工 ${
					employeeStore.getEmployeeById(id)?.name
				}(${id}) 疑似脱岗`
				inboxStore.pushMessage(msg, 'danger')
			}
		})

		socket.on('danger_lift', (data: string[]) => {
			console.log('Received danger_lift', data)
			for (let id of data) {
				ElNotification({
					title: '检测到状况变更！',
					message: `员工 ${id} 已归岗`,
					type: 'primary',
					onClick: () => {
						router.push({
							name: 'emp',
							params: { id },
						})
					},
				})
				const msg = `员工 ${
					employeeStore.getEmployeeById(id)?.name
				}(${id}) 已归岗`
				inboxStore.pushMessage(msg, 'primary')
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
