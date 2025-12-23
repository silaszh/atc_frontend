import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface BriefEmployeeInfo {
	id: string
	name: string
	online: boolean
	last_login_time: Dayjs
}

export interface RawEmployeeInfo {
	id: string
	name: string
	online: boolean
	last_login_time: string
}

export const useEmployeeStore = defineStore('employee', () => {
	const employees = ref<BriefEmployeeInfo[]>([])
	const online = computed(() => employees.value.filter(e => e.online))

	let pollingInterval: number | null = null
	let pollingCnt = 0

	async function fetchEmployees() {
		const res = await fetch('/api/employees')
		const data: RawEmployeeInfo[] = await res.json()
		employees.value = data.map(emp => ({
			...emp,
			last_login_time: dayjs(emp.last_login_time),
		}))
	}

	function startPolling() {
		if (pollingInterval !== null) {
			pollingCnt++
			return
		}
		fetchEmployees()
		pollingInterval = setInterval(() => {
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

	function getEmployeeById(id: string) {
		return employees.value.find(employee => employee.id === id) ?? null
	}

	return {
		employees,
		online,
		fetchEmployees,
		startPolling,
		stopPolling,
		getEmployeeById
	}
})
