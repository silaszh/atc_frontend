export interface AnalysisResult {
	level_code: number
	level_name: '未知' | '极度危险' | '危险' | '警示' | '正常'
	json_analysis: string
	image_analysis: string
	conclusion: string
	raw_message: string
}

export default function useLLM() {
	let chatId: string | undefined

	async function init() {
		const response = await fetch('/api/chats', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
		})
		const data = await response.json()
		chatId = data['chat_id']
	}

	async function prompt(msg: string) {
		if (!chatId) {
			await init()
		}
		const response = await fetch(`/api/chats/${chatId}/messages`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ message: msg }),
		})
		const data = await response.json()
		return data as { message: string }
	}

	async function analyse(personId: string) {
		const response = await fetch(`/api/analysis/${personId}`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
		})
		const data = await response.json()
		return data as { online: boolean; analysis: AnalysisResult }
	}

	return {
		prompt,
		analyse,
	}
}
