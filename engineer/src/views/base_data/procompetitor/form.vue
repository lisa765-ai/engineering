<template>
	<xn-form-container
		:title="formData.id ? '编辑' : '新增'"
		:width="1000"
		:visible="visible"
		:destroy-on-close="true"
		@close="onClose"
	>
		<a-form
			:wrapper-col="{ span: 16 }"
			:label-col="{ span: 8 }"
			autocomplete="off"
			labelAlign="right"
			ref="formRef"
			:model="formData"
			:rules="formRules"
		>
			<a-row>
				<a-col :span="12">
					<a-form-item label="公司名称" name="company">
						<a-input v-model:value="formData.company" placeholder="请输入公司名称" allow-clear />
					</a-form-item>
				</a-col>
				<a-col :span="12">
					<a-form-item label="公司法人" name="legalPerson">
						<a-input v-model:value="formData.legalPerson" placeholder="请输入公司法人" allow-clear />
					</a-form-item>
				</a-col>
			</a-row>
			<a-row>
				<a-col :span="12">
					<a-form-item label="公司规模" name="scale">
						<a-input v-model:value="formData.scale" placeholder="请输入公司规模" allow-clear />
					</a-form-item>
				</a-col>
				<a-col :span="12">
					<a-form-item label="产品特色" name="feature">
						<a-input v-model:value="formData.feature" placeholder="请输入产品特色" allow-clear />
					</a-form-item>
				</a-col>
			</a-row>
			<a-row>
				<a-col :span="12">
					<a-form-item label="经济实力" name="economics">
						<a-input v-model:value="formData.economics" placeholder="请输入经济实力" allow-clear />
					</a-form-item>
				</a-col>
				<a-col :span="12">
					<a-form-item label="竞争策略" name="strategy">
						<a-input v-model:value="formData.strategy" placeholder="请输入竞争策略" allow-clear />
					</a-form-item>
				</a-col>
			</a-row>
			<a-row>
				<a-col :span="12">
					<a-form-item label="备注">
						<a-textarea
							:autosize="{ minRows: 4, maxRows: 4 }"
							v-model:value="formData.remark"
							placeholder="请输入备注"
						/>
					</a-form-item>
				</a-col>
			</a-row>
		</a-form>
		<template #footer>
			<a-button type="primary" @click="onSubmit" :loading="submitLoading">提交</a-button>
		</template>
	</xn-form-container>
</template>

<script setup name="productForm">
	import { required } from '@/utils/formRules'
	import procompetitorApi from '@/api/base_data/procompetitorApi'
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
		company: [required('请输入公司名称')]
	}

	// 验证并提交数据
	const onSubmit = () => {
		formRef.value
			.validate()
			.then(() => {
				submitLoading.value = true
				procompetitorApi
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
