<template>
	<div class="user-bar">
		<a-dropdown class="user panel-item" v-if="userChild">
			<div class="user-avatar">
				<label class="mr-2"> {{ userInfo.account }}</label>
				<SwitchOrg />
			</div>

			<template #overlay>
				<a-menu>
					<a-menu-item key="uc" v-for="user in userChild" @click="childLogin(user)">
						<UserOutlined style="margin-right: 8px" />
						<span>{{ user.account }}({{ user.orgName + '-' + user.positionName }}) {{ user.main }}</span>
					</a-menu-item>
				</a-menu>
			</template>
		</a-dropdown>
		<panel-search v-if="!isMobile" />
		<div class="screen panel-item hidden-sm-and-down" @click="fullscreen">
			<fullscreen-outlined />
		</div>
		<!--		<dev-user-message />-->
		<a-dropdown class="user panel-item">
			<div class="user-avatar">
				<a-avatar :src="userInfo.avatar" />
				<label>{{ userName }}</label>
			</div>
			<template #overlay>
				<a-menu>
					<a-menu-item key="uc" @click="handleUser('uc')">
						<UserOutlined style="margin-right: 8px" />
						<span>个人中心</span>
					</a-menu-item>
					<a-menu-item key="clearCache" @click="handleUser('clearCache')">
						<loading3-quarters-outlined style="margin-right: 8px" />
						<span>清理缓存</span>
					</a-menu-item>
					<a-menu-divider />
					<a-menu-item key="outLogin" @click="handleUser('outLogin')">
						<export-outlined style="margin-right: 8px" />
						<span>退出登录</span>
					</a-menu-item>
				</a-menu>
			</template>
		</a-dropdown>
		<a-dropdown v-if="!isMobile && visibleTools" class="panel-item">
			<global-outlined />
			<template #overlay>
				<a-menu :selected-keys="lang">
					<a-menu-item key="zh-cn" @click="handleIn18('zh-cn')">
						<span>简体中文</span>
					</a-menu-item>
					<a-menu-item key="en" @click="handleIn18('en')">
						<span>English</span>
					</a-menu-item>
				</a-menu>
			</template>
		</a-dropdown>
		<div v-if="setDrawer === 'true' && visibleTools" class="setting panel-item" @click="openSetting">
			<layout-outlined />
		</div>
	</div>

	<!-- 整体风格设置抽屉 -->
	<a-drawer v-model:visible="settingDialog" :closable="false" width="300">
		<setting />
	</a-drawer>
</template>

<script setup name="layoutUserBar">
import { createVNode } from 'vue'
import { ExclamationCircleOutlined } from '@ant-design/icons-vue'
import { Modal } from 'ant-design-vue'
import screenFull from 'screenfull'
import { message } from 'ant-design-vue'
import Setting from './setting.vue'
import router from '@/router'
import tool from '@/utils/tool'
import config from '@/config/index'
import loginApi from '@/api/auth/loginApi'
import { afterLogin } from '@/views/auth/login/util'
import DevUserMessage from './message.vue'
import PanelSearch from './panel-search/index.vue'
import { globalStore } from '@/store'
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()

const lang = ref(new Array(tool.data.get('APP_LANG') || config.LANG))
const settingDialog = ref(false)
const setDrawer = ref(import.meta.env.VITE_SET_DRAWER)
const store = globalStore()
const visibleTools = ref(false)
const isMobile = computed(() => {
	return store.isMobile
})
const userChild = ref(tool.data.get('USER_CHILD'))
const userInfo = computed(() => {
	return store.userInfo
})
const userName = ref(userInfo.value?.userName || '')

// 个人信息
const handleUser = (key) => {
	if (key === 'uc') {
		router.push({ path: '/usercenter' })
	}
	if (key === 'clearCache') {
		Modal.confirm({
			title: '提示',
			content: '确认清理所有缓存？',
			icon: createVNode(ExclamationCircleOutlined),
			maskClosable: false,
			okText: '确定',
			cancelText: '取消',
			onOk() {
				message.loading('正在清理中...', 1)
				tool.data.clear()
				setTimeout(() => {
					router.replace({ path: '/login' })
					location.reload()
				}, 100)
			},
			onCancel() { }
		})
	}
	if (key === 'outLogin') {
		Modal.confirm({
			title: '提示',
			content: '确认退出当前用户？',
			icon: createVNode(ExclamationCircleOutlined),
			maskClosable: false,
			onOk() {
				// 取得缓存中的token
				const token = tool.data.get('TOKEN')
				const param = {
					token: token
				}
				message.loading('退出中...', 1)
				loginApi
					.logout(param)
					.then(() => {
						// 清理掉个人的一些信息
						tool.data.remove('TOKEN')
						tool.data.remove('USER_INFO')
						tool.data.remove('MENU')
						tool.data.remove('PERMISSIONS')
						router.replace({ path: '/login' })
					})
					.catch(() => {
						tool.data.clear()
						router.replace({ path: '/login' })
						location.reload()
					})
			},
			onCancel() { }
		})
	}
}
// 设置多语言语种
const handleIn18 = (key) => {
	lang.value = []
	lang.value.push(key)
	locale.value = key
	tool.data.set('APP_LANG', key)
}
// 设置抽屉
const openSetting = () => {
	settingDialog.value = true
}
// 全屏
const fullscreen = () => {
	const element = document.documentElement
	if (screenFull.isEnabled) {
		screenFull.toggle(element)
	}
}
const childLogin = async (user) => {
	
	console.log(user)
	Modal.confirm({
		title: '提示',
		content: '确认要将账号切换为：' +  user.account+'(' +user.orgName + '-' + user.positionName + ') 吗?',
		icon: createVNode(ExclamationCircleOutlined),
		maskClosable: false,
		okText: '确定',
		cancelText: '取消',
		async onOk() {
			const loginData = {
				"account": user.account, //账号
				"password": "123123", //密码
				"device": "", //设备
				"validCode": "", //验证码
				"validCodeReqNo": "" //验证码请求号
			}
			const data = await loginApi.childLogin(loginData)
			console.log("childlogin", data)
			tool.data.clear()
			await afterLogin(data.token,data.child)
		
			setTimeout(() => {
				location.reload()
			}, 300)
		},
		onCancel() { }
	})

}
</script>

<style lang="less" scoped>
:deep(.ant-modal) {
	top: 20px;
}

:deep(.ant-modal-content) {
	border-radius: 10px;
}

.user-bar {
	display: flex;
	align-items: center;
	height: 100%;
}

.user-bar .user-avatar {
	height: 49px;
	display: flex;
	align-items: center;
}

.user-bar .user-avatar label {
	display: inline-block;
	margin-left: 5px;
	cursor: pointer;
}

.setting {
	margin-right: 10px;
}
</style>
