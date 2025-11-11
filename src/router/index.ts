import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/Dashboard.vue'
import Monitor from '@/views/Monitor.vue'
import Chat from '@/views/Chat.vue'
import Employee from '@/views/Employee.vue'

const router = createRouter({
	history: createWebHistory(),
	routes: [
		{
			path: '/',
			name: 'dashboard',
			component: Dashboard,
		},
		{
			path: '/monitor',
			name: 'monitor',
			component: Monitor,
		},
		{
			path: '/chat',
			name: 'chat',
			component: Chat,
		},
		{
			path: '/emp/:id',
			name: 'emp',
			component: Employee,
		},
	],
})

export default router
