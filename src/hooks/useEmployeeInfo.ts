export interface EmployeeInfo {
	id: string
	name: string
	state: string
	avatar: string
}

export default function useEmployeeInfo() {
	async function getInfo(id: string): Promise<EmployeeInfo> {
		const res = await fetch(`/api/getInfo?id=${id}`)
		return await res.json()
	}

	async function ai(id: string) {
        // TODO
		return 'sleepy'
	}

	return { getInfo, ai }
}
