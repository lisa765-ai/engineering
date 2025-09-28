<template>
	<a-card :bordered="false" style="margin-bottom: 10px">
		<a-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" :model="searchFormState">
			<a-row :gutter="24">
				<a-col :span="8">
					<a-form-item name="company" label="仓库名称">
						<a-input v-model:value="searchFormState.warehouseName" placeholder="请输入仓库名称" />
					</a-form-item>
				</a-col>
				<a-col :span="8">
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
				<div style="display: flex; justify-content: space-between">
					<a-select :getPopupContainer="trigger => trigger.parentNode" ref="select" v-model:value="value1" style="width: 120px">
						<a-select-option value="本机构">本机构</a-select-option>
						<a-select-option value="全联盟">全联盟</a-select-option>
					</a-select>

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

<script setup name="promaterial">
	import storeCenterApi from '@/api/base_data/storeCenterApi'
	import Form from './form.vue'

	const columns = [
		{
			title: '序号',
			dataIndex: 'index',
			ellipsis: true,
			width: '50px',
			align: 'center'
		},
		{
			title: '仓库名称',
			dataIndex: 'warehouseName',
			width: '120px',
			align: 'center',
			checked: true
		},
		{
			title: '仓库编号',
			dataIndex: 'warehouseNum',
			width: '100px',
			align: 'center'
		},
		{
			title: '联系人',
			dataIndex: 'contacts',
			ellipsis: true,
			align: 'center',
			width: '100px'
		},
		{
			title: '手机号码',
			dataIndex: 'phone',
			align: 'center',
			width: '100px'
		},
		{
			title: '地区',
			dataIndex: 'area',
			align: 'center',
			width: '120px'
		},
		{
			title: '仓库地址',
			dataIndex: 'warehouseAddr',
			align: 'center',
			width: '120px'
		},
		{
			title: '仓库人数',
			dataIndex: 'num',
			align: 'center',
			width: '80px'
		},
		{
			title: '备注',
			dataIndex: 'remark',
			align: 'center',
			width: '120px'
		},
		{
			title: '状态',
			dataIndex: 'status',
			align: 'center',
			width: '80px'
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: '120px',
			fixed: 'right'
		}
	]

	let value1 = ref('本机构')
	const toolConfig = { refresh: true, height: true, columnSetting: true, striped: false }
	// 定义tableDOM
	const tableRef = ref(null)
	const formRef = ref()
	const searchFormRef = ref()
	const searchFormState = ref({})

	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		return storeCenterApi
			.getPage(Object.assign(parameter, searchFormState.value))
			.then((data) => {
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
		storeCenterApi.delPromaterial(params).then(() => {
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
