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
		return data
	}

	return {
		prompt,
	}
}
