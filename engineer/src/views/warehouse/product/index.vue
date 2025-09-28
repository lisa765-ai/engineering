<template>
	<a-card :bordered="false" style="margin-bottom: 10px">
		<a-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" :model="searchFormState">
			<a-row :gutter="24">
				<a-col :span="6">
					<a-form-item name="searchKey" label="关键字">
						<a-input v-model:value="searchFormState.searchKey" placeholder="请输入关键字" />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-form-item label="仓库" name="warehouseId">
						<xn-page-selector
							ref="warehouseRef"
							:show-search="true"
							search-field="warehouseName"
							:field-names="{ label: 'warehouseName', value: 'id' }"
							:page-function="(param) => storeCenterApi.getPage(param)"
							v-model:value="searchFormState.warehouseId"
							placeholder="请选择仓库"
						>
						</xn-page-selector>
					</a-form-item>
				</a-col>

				<a-col :span="6">
					<a-button type="primary" @click="tableRef.refresh(true)">
						<template #icon>
							<SearchOutlined />
						</template>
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
		<s-table
			ref="tableRef"
			:columns="categoryState == bizTool.productName ? productColumns : columns"
			:data="loadData"
			bordered
			:scroll="{ x: 700 }"
			:tool-config="toolConfig"
		>
			<template #operator class="table-operator">
				<div style="display: flex; justify-content: space-between">
					<div>
						<a-select
							:default-value="globalOrg[0]"
							ref="select"
							:options="globalOrg"
							v-model:value="searchFormState.globalOrg"
							style="width: 120px"
						>
						</a-select>

						<a-select
							@change="onCategoryChange"
							:default-value="categoryState"
							v-model:value="categoryState"
							style="width: 120px; margin-left: 20px"
						>
							<a-select-option value="物料">物料</a-select-option>
							<a-select-option value="产品">产品</a-select-option>
						</a-select>
					</div>

					<a-space v-if="hasPerm('WAREHOUSE_PRODUCE_IMPORT_MATERIAL')">
						<a-button @click="importWithType(1)" ghost type="primary"> 导入物料 </a-button>
						<a-button @click="importWithType(2)" ghost type="primary"> 导入产品 </a-button>
					</a-space>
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
	<xn-import :upload-request="(params) => onUpload(params)" @download-template="onDownload" ref="impExpRef"></xn-import>
</template>

<script setup name="product">
	import warehouseApi from '@/api/warehouse/warehouseApi'
	import xnPageSelector from '@/components/XnPageSelect/index.vue'
	import Form from './form.vue'
	import tool from '@/utils/tool'
	import storeCenterApi from '@/api/base_data/storeCenterApi'
	import { onMounted } from 'vue'
	const globalOrg = tool.dictList('global_org')
	import bizTool from '@/utils/bizTool'
	import downloadUtil from '@/utils/downloadUtil'

	onMounted(() => {
		nextTick(() => {
			warehouseRef.value.onPage({})
		})
	})

	const onCategoryChange = (value, item) => {
		categoryState.value = value
		tableRef.value.refresh()
	}

	const columns = [
		{
			title: '序号',
			dataIndex: 'index',
			ellipsis: true,
			width: 80,
			align: 'center'
		},
		{
			title: '商品名称',
			dataIndex: 'materialName',
			ellipsis: true,
			align: 'center',
			width: 150
		},
		{
			title: '分类',
			dataIndex: 'category',
			align: 'center',
			width: 120,
			ellipsis: true
		},

		{
			title: '含税单价',
			dataIndex: 'waresPrice',
			align: 'center',
			width: 100,
			ellipsis: true
		},
		{
			title: '含税总价',
			dataIndex: 'waresAmount',
			align: 'center',
			width: 100,
			ellipsis: true
		},
		{
			title: '库存数量',
			dataIndex: 'waresNum',
			align: 'center',
			width: 100,
			ellipsis: true
		},
		{
			title: '仓库编号',
			dataIndex: 'warehouseNum',
			width: 120,
			align: 'center'
		},
		{
			title: '仓库名称',
			dataIndex: 'warehouseName',
			width: 150,
			align: 'center',
			ellipsis: true
		}
		// {
		// 	title: '操作人',
		// 	dataIndex: 'createUserName',
		// 	align: 'center',
		// 	width: 130,
		// 	ellipsis: true
		// },
		// {
		// 	title: '操作日期',
		// 	dataIndex: 'createTime',
		// 	align: 'center',
		// 	width: 130
		// }
	]

	const productColumns = [
		{
			title: '序号',
			dataIndex: 'index',
			ellipsis: true,
			width: 80,
			align: 'center'
		},
		{
			title: '商品名称',
			dataIndex: 'materialName',
			ellipsis: true,
			align: 'center',
			width: 150
		},
		{
			title: '分类',
			dataIndex: 'category',
			align: 'center',
			width: 120,
			ellipsis: true
		},

		{
			title: '含税单价',
			dataIndex: 'waresPrice',
			align: 'center',
			width: 100,
			ellipsis: true
		},
		{
			title: '含税总价',
			dataIndex: 'waresAmount',
			align: 'center',
			width: 100,
			ellipsis: true
		},
		{
			title: '库存数量',
			dataIndex: 'waresNum',
			align: 'center',
			width: 100,
			ellipsis: true
		},
		{
			title: '仓库编号',
			dataIndex: 'warehouseNum',
			width: 120,
			align: 'center'
		},
		{
			title: '仓库名称',
			dataIndex: 'warehouseName',
			width: 150,
			align: 'center',
			ellipsis: true
		}
		// {
		// 	title: '操作人',
		// 	dataIndex: 'createUserName',
		// 	align: 'center',
		// 	width: 130,
		// 	ellipsis: true
		// },
		// {
		// 	title: '操作日期',
		// 	dataIndex: 'createTime',
		// 	align: 'center',
		// 	width: 130
		// }
	]
	const toolConfig = { refresh: true, height: true, columnSetting: true, striped: false }
	// 定义tableDOM
	const tableRef = ref(null)
	const formRef = ref()
	const impExpRef = ref()
	const importType = ref(1)
	const warehouseRef = ref()
	const searchFormRef = ref()
	const searchFormState = ref({})
	const categoryState = ref('物料')

	const importWithType = (type) => {
		importType.value = type
		impExpRef.value.onOpen()
	}

	const onDownload = () => {
		let type = importType.value
		let api =
			type == 1 ? warehouseApi.downloadImportWareMaterialTemplate() : warehouseApi.downloadImportWareProductTemplate()
		api
			.then((res) => {
				downloadUtil.resultDownload(res)
			})
			.catch(() => {})
	}

	const onUpload = (params) => {
		return new Promise((resolve, rejected) => {
			let type = importType.value
			let api = type == 1 ? warehouseApi.importMaterial(params) : warehouseApi.importProduct(params)
			api
				.then((res) => {
					tableRef.value.refresh(true)
					resolve()
				})
				.catch((e) => {
					rejected(e)
				})
		})
	}
	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		parameter['category'] = categoryState.value
		return warehouseApi
			.warehousenumPage(Object.assign(parameter, searchFormState.value))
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
		warehouseApi.delWarehouse(params).then(() => {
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
