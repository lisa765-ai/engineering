<template>
	<xn-form-container
		:title="formData.id ? '编辑' : '新增'"
		:width="500"
		:visible="visible"
		:destroy-on-close="true"
		@close="onClose"
	>
		<a-form
			:wrapper-col="{ span: 18 }"
			:label-col="{ span: 6 }"
			autocomplete="off"
			ref="formRef"
			:model="formData"
			:rules="formRules"
		>
			<a-row>
				<a-col :span="24">
					<a-form-item label="资质类别" name="category">
						<a-input v-model:value="formData.category" placeholder="请输入资质类别" allow-clear />
					</a-form-item>
				</a-col>
			</a-row>
			<a-row>
				<a-col :span="24">
					<a-form-item label="资质等级" name="grade">
						<a-select :getPopupContainer="trigger => trigger.parentNode" v-model:value="formData.grade" placeholder="请选择资质等级">
							<a-select-option value="一级">一级</a-select-option>
							<a-select-option value="二级">二级</a-select-option>
							<a-select-option value="三级">三级</a-select-option>
						</a-select>
					</a-form-item>
				</a-col>
			</a-row>
			<a-row>
				<a-col :span="24">
					<a-form-item label="资质名称" name="name">
						<a-input v-model:value="formData.name" placeholder="请输入资质名称" allow-clear />
					</a-form-item>
				</a-col>
			</a-row>
			<a-row>
				<a-col :span="24">
					<a-form-item label="年审限定" name="annual">
						<a-input v-model:value="formData.annual" placeholder="请输入年审限定" allow-clear />
					</a-form-item>
				</a-col>
			</a-row>
		</a-form>
		<template #footer>
			<a-button type="primary" @click="onSubmit" :loading="submitLoading">提交</a-button>
		</template>
	</xn-form-container>
</template>

<script setup name="honorForm">
	import { required, rules } from '@/utils/formRules'
	import aptitudeApi from '@/api/base_data/aptitudeApi'
	// 定义emit事件
	//PROCUREMENT_PARTNERS
	const emit = defineEmits({ successful: null })
	// 默认是关闭状态
	const visible = ref(false)
	const formRef = ref()
	const formData = ref({})
	const submitLoading = ref(false)
	// 打开抽屉
	const onOpen = (record) => {
		visible.value = true
		if (record) {
			formData.value = Object.assign({}, record)
		} else {
			formData.value = {}
		}
	}

	// 关闭抽屉
	const onClose = () => {
		visible.value = false
	}

	// 默认要校验的
	const formRules = {
		category: [required('请输入资质类别')],
		name: [required('请输入资质名称')],
		grade: [required('请选择资质等级')],
		annual: [required('请输入年审限定'), rules.number]
	}

	// 验证并提交数据
	const onSubmit = () => {
		formRef.value
			.validate()
			.then(() => {
				submitLoading.value = true
				aptitudeApi
					.addOrEdit(formData.value.id ? 'edit' : 'add', formData.value)
					.then(() => {
						visible.value = false
						emit('successful')
					})
					.finally(() => {
						submitLoading.value = false
					})
			})
			.catch(() => {})
	}
	// 调用这个函数将子组件的一些数据和方法暴露出去
	defineExpose({
		onOpen
	})
</script>

<style scoped :type="less">
	.childAddButton {
		margin-bottom: 10px;
	}
</style>
