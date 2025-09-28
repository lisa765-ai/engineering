<template>
	<a-card :bordered="false" style="margin-bottom: 10px">
		<a-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" :model="searchFormState">
			<a-row :gutter="24">
				<a-col :span="6">
					<a-form-item name="name" label="资质名称">
						<a-input v-model:value="searchFormState.name" placeholder="请输入资质名称" />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-form-item name="category" label="资质类别">
						<a-input v-model:value="searchFormState.category" placeholder="请输入资质类别" />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-form-item grade="code" label="资质序列">
						<a-input v-model:value="searchFormState.code" placeholder="请输入资质序列" />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-button type="primary" @click="tableRef.refresh(true)">
						<template #icon><SearchOutlined /></template>
						查询
					</a-button>
					<a-button class="admin-buttom-left" @click="reset">
						<template #icon><redo-outlined /></template>
						重置
					</a-button>
				</a-col>
			</a-row>
		</a-form>
	</a-card>
	<a-card :bordered="false">
		<s-table ref="tableRef" :columns="columns" :data="loadData" bordered :scroll="{ x: 700 }" :tool-config="toolConfig">
			<template #operator class="table-operator">
				<div style="display: flex; justify-content: right">
					<a-button type="primary" @click="formRef.onOpen()">
						<template #icon><plus-outlined /></template>
						新增
					</a-button>
				</div>
			</template>
			<template #bodyCell="{ column, record, index }">
				<template v-if="column.dataIndex === 'index'">
					<span>{{ index + 1 }}</span>
				</template>
				<template v-if="column.dataIndex === 'action'">
					<a @click="formRef.onOpen(record)">编辑</a>
					<a-divider type="vertical" />
					<a-popconfirm title="是否删除?" @confirm="remove(record)">
						<a-button type="link" danger size="small">删除</a-button>
					</a-popconfirm>
				</template>
			</template>
		</s-table>
	</a-card>
	<Form ref="formRef" @successful="tableRef.refresh(true)" />
</template>

<script setup name="honor">
	import aptitudeApi from '@/api/base_data/aptitudeApi'
	import Form from './form.vue'
	import bizTool from '@/utils/bizTool'

	const columns = [
		{
			title: '序号',
			dataIndex: 'index',
			ellipsis: true,
			width: 80,
			align: 'center'
		},
		{
			title: '资质序列',
			dataIndex: 'code',
			width: 150,
			align: 'center',
			ellipsis: true
		},
		{
			title: '资质类别',
			dataIndex: 'category',
			width: 150,
			align: 'center',
			ellipsis: true
		},
		{
			title: '资质等级',
			dataIndex: 'grade',
			align: 'center',
			width: 150,
			ellipsis: true
		},
		{
			title: '资质名称',
			dataIndex: 'name',
			align: 'center',
			width: 150,
			ellipsis: true
		},
		{
			title: '年审限定',
			dataIndex: 'annual',
			align: 'center',
			width: 80,
			ellipsis: true
		},
		{
			title: '操作人',
			dataIndex: 'createUserName',
			align: 'center',
			width: 150,
			ellipsis: true
		},
		{
			title: '操作时间',
			dataIndex: 'createTime',
			align: 'center',
			width: 130
		},

		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 120,
			fixed: 'right'
		}
	]

	const toolConfig = { refresh: true, height: true, columnSetting: true, striped: false }
	// 定义tableDOM
	const tableRef = ref(null)
	const formRef = ref()
	const searchFormRef = ref()
	const searchFormState = ref({})

	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		return aptitudeApi
			.getPage(Object.assign(parameter, searchFormState.value))
			.then((data) => {
				data.records.forEach((element) => {
					element['createTime'] = bizTool.obtainCreateTime(element)
					element['createUserName'] = bizTool.obtainCreateUser(element)
				})
				return data
			})
			.catch(() => {})
	}
	// 重置
	const reset = () => {
		searchFormRef.value.resetFields()
		tableRef.value.refresh(true)
	}
	// 删除
	const remove = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		aptitudeApi.delete(params).then(() => {
			tableRef.value.refresh()
		})
	}
</script>

<style scoped>
	.ant-form-item {
		margin-bottom: 0 !important;
	}
	.primaryAdd {
		margin-right: 10px;
	}
	.admin-buttom-left {
		margin-left: 8px;
	}
</style>
