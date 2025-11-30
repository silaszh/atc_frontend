export interface EmployeeInfo {
	id: string
	name: string
	age: string
	avatar: string
	last_login_time: string
}

export default function useEmployeeInfo() {
	async function getInfo(id: string): Promise<EmployeeInfo> {
		const res = await fetch(`/api/employees/${id}`)
		return await res.json()
	}

	async function ai(id: string) {
		// TODO
		return 'sleepy'
	}

	return { getInfo, ai }
}
