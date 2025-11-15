import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface BriefEmployeeInfo {
	id: string
	name: string
	online: boolean
}

export const useEmployeeStore = defineStore('employee', () => {
	const employees = ref<BriefEmployeeInfo[]>([])
	const selected = ref<BriefEmployeeInfo | null>(null)
	const online = computed(() => employees.value.filter(e => e.online))

	let pollingInterval: number | null = null
	let pollingCnt = 0

	async function fetchEmployees() {
		const res = await fetch('/api/getEmployees')
		const data = await res.json()
		employees.value = data
	}

	function startPolling() {
		if (pollingInterval !== null) {
			pollingCnt++
			return
		}
		fetchEmployees()
		pollingInterval = setInterval(() => {
			console.log('fethcing')
			fetchEmployees()
		}, 15000)
	}

	function stopPolling() {
		if (pollingInterval !== null) {
			pollingCnt--
			if (pollingCnt === 0) {
				clearInterval(pollingInterval)
				pollingInterval = null
			}
		}
	}

	function selectEmployee(idx: number) {
		selected.value = employees.value[idx] ?? null
	}

	return {
		employees,
		selected,
		online,
		fetchEmployees,
		startPolling,
		stopPolling,
		selectEmployee,
	}
})
