<template>
	<el-container class="app">
		<el-header class="header">
			<h1>Monitor System</h1>
			<div class="wave-container">
				<svg class="waves" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
					viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
					<defs>
						<path id="gentle-wave"
							d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
					</defs>
					<g class="parallax"><!--26,99,229-->
						<use href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.7)" />
						<use href="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.5)" />
						<use href="#gentle-wave" x="48" y="5" fill="rgba(255,255,255,0.3)" />
						<use href="#gentle-wave" x="48" y="7" fill="rgba(255,255,255,0.9)" />
					</g>
				</svg>
			</div>
		</el-header>
		<el-container>
			<el-aside :class="{ collapse, aside: true }">
				<el-menu class="menu" :router="true" :collapse="collapse" :default-active="(route.name as string)">
					<el-menu-item index="dashboard" route="/">
						<el-icon>
							<HomeFilled />
						</el-icon>
						<span>首页</span>
					</el-menu-item>
					<el-menu-item index="monitor" route="/monitor">
						<el-icon>
							<Monitor />
						</el-icon>
						<span>状态监控</span>
					</el-menu-item>
					<el-menu-item index="chat" route="/chat">
						<el-icon>
							<ChatLineRound />
						</el-icon>
						<span>智能助手</span>
					</el-menu-item>
					<el-menu-item class="collapse-btn" @click="collapse = !collapse">
						<el-icon>
							<Expand v-if="collapse" />
							<Fold v-else />
						</el-icon>
						<span>收起</span>
					</el-menu-item>
				</el-menu>
			</el-aside>
			<el-main class="main">
				<RouterView v-slot="{ Component }">
					<KeepAlive>
						<component :is="Component" />
					</KeepAlive>
				</RouterView>
			</el-main>
		</el-container>
	</el-container>
</template>

<script setup lang="ts">
import { Expand, Fold, HomeFilled, Monitor, ChatLineRound } from '@element-plus/icons-vue';
import { ElContainer, ElHeader, ElAside, ElMain, ElMenu, ElMenuItem, ElIcon } from 'element-plus';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import useEmotionWarning from './hooks/useEmotionWarning';

const route = useRoute()

const collapse = ref(false)

const { start, stop } = useEmotionWarning()


onMounted(() => {
	start()
})

// onBeforeUnmount(() => {
// 	console.log(121)
// 	stop()
// })

</script>

<style lang="scss" scoped>
.app {
	height: 100vh;
	overflow: hidden;
}

.header {
	background-color: #1a63e5;
	height: 90px;
	position: relative;
	overflow: hidden;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;

	h1 {
		font-size: 30px;
		text-align: center;
		color: white;
		margin: 0;
		z-index: 2;
		position: relative;
		top: -10px;
	}

	.wave-container {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 30px;
		z-index: 1;

		.waves {
			position: absolute;
			bottom: 0;
			left: 0;
			width: 100%;
			height: 30px;
			min-height: 30px;

			.parallax>use {
				animation: move-forever 12s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;

				&:nth-child(1) {
					animation-delay: -2s;
					animation-duration: 7s;
				}

				&:nth-child(2) {
					animation-delay: -3s;
					animation-duration: 10s;
				}

				&:nth-child(3) {
					animation-delay: -4s;
					animation-duration: 13s;
				}

				&:nth-child(4) {
					animation-delay: -5s;
					animation-duration: 20s;
				}
			}
		}
	}
}

.aside {
	transition: width .5s;
	overflow-x: hidden;

	.menu {
		height: 100%;
		user-select: none;
		position: relative;

		.collapse-btn {
			position: absolute;
			bottom: 0;
			left: 0;
			right: 0;
		}
	}

	&.collapse {
		width: calc(var(--el-menu-icon-width) + var(--el-menu-base-level-padding)*2);
	}
}

@keyframes move-forever {
	0% {
		transform: translate3d(-90px, 0, 0);
	}

	100% {
		transform: translate3d(85px, 0, 0);
	}
}


.main {
	height: calc(100vh - 90px);
}
</style>