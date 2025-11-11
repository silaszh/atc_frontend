export default function useLLM() {
	let chatId: string | undefined

	async function init() {
		console.log(11)
		const response = await fetch('/api/newChat', {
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
		const response = await fetch('/api/chat', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ message: msg, chat_id: chatId! }),
		})
		const data = await response.json()
		return data
	}

	return {
		prompt,
	}
}
