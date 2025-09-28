<template>
	<div class="page_container">
		<div class="page_container_scroll">
			<a-card :bordered="false" style="margin-bottom: 10px">
				<a-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" :model="searchFormState">
					<a-row :gutter="24">
						<a-col :span="6">
							<a-form-item name="code" label="退料单号">
								<a-input v-model:value="searchFormState.code" placeholder="请输入领料单号" />
							</a-form-item>
						</a-col>
						<a-col :span="6">
							<a-form-item name="searchKey" label="关键字">
								<a-input v-model:value="searchFormState.searchKey" placeholder="请输入关键字" />
							</a-form-item>
						</a-col>
						<a-col :span="6">
							<a-form-item name="warehouseId" label="仓库">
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
					:columns="columns"
					:data="loadData"
					bordered
					:scroll="{ x: 700 }"
					:tool-config="toolConfig"
				>
					<template #operator class="table-operator">
						<div style="display: flex; justify-content: space-between">
							<a-select
								:default-value="globalOrg[0]"
								ref="select"
								:options="globalOrg"
								v-model:value="searchFormState.globalOrg"
								style="width: 120px"
							>
							</a-select>

							<div>
								<a-button v-if="hasPerm('PRODUCE_RETURN_IMPORT')" type="primary"> 导入 </a-button>
								<a-button
									v-if="hasPerm('PRODUCE_RETURN_ADD')"
									type="primary"
									@click="formRef.onOpen()"
									style="margin-left: 15px"
								>
									<template #icon><plus-outlined /></template>
									新增
								</a-button>
							</div>
						</div>
					</template>

					<template #bodyCell="{ column, record, index }">
						<template v-if="column.dataIndex === 'index'">
							<span>{{ index + 1 }}</span>
						</template>

						<template v-if="column.dataIndex === 'action'">
							<div
								v-if="hasPerm('PRODUCE_RETURN_APPROVED') && record.approveStatus == bizTool.audit"
								style="margin-right: 10px; display: inline-block"
							>
								<a @click="infoRef.onOpen(record)">审核</a>
								<a-divider type="vertical" />
							</div>
							<div v-else style="margin-right: 10px; display: inline-block">
								<a @click="infoRef.onOpen(record)">查看</a>
								<a-divider type="vertical" />
							</div>
							<div v-if="record.createUser == userInfo.id" style="display: inline-block">
								<a-popconfirm
									v-if="record.approveStatus != bizTool.reviewPass"
									title="是否删除?"
									@confirm="remove(record)"
								>
									<a-button type="link" danger size="small">删除</a-button>
								</a-popconfirm>
								<a-divider
									v-if="record.approveStatus != bizTool.reviewPass"
									style="margin-left: 10px"
									type="vertical"
								/>
								<a v-if="record.approveStatus != bizTool.reviewPass" @click="formRef.onOpen(record)">编辑</a>
							</div>
						</template>
					</template>
				</s-table>
			</a-card>
			<Form ref="formRef" @successful="tableRef.refresh(true)" />
			<Info ref="infoRef" @successful="tableRef.refresh(true)" />
		</div>
	</div>
</template>

<script setup name="produceReceive">
	import returnmaterialApi from '@/api/produce/returnmaterialApi'
	import dayjs from 'dayjs'
	import Form from './form.vue'
	import Info from './info.vue'
	import tool from '@/utils/tool'
	import bizTool from '@/utils/bizTool'
	import xnPageSelector from '@/components/XnPageSelect/index.vue'
	import storeCenterApi from '@/api/base_data/storeCenterApi'
	import { onMounted } from 'vue'
	const userInfo = tool.data.get('USER_INFO')

	onMounted(() => {
		nextTick(() => {
			warehouseRef.value.onPage({})
		})
	})

	const globalOrg = tool.dictList('global_org')
	const columns = [
		{
			title: '序号',
			dataIndex: 'index',
			ellipsis: true,
			width: 80,
			align: 'center'
		},
		{
			title: '审核状态',
			dataIndex: 'approveStatus',
			ellipsis: true,
			align: 'center',
			width: 100
		},
		{
			title: '退料单号',
			dataIndex: 'code',
			width: 130,
			align: 'center',
			checked: true,
			ellipsis: true
		},
		{
			title: '仓库编号',
			dataIndex: 'warehouseNum',
			width: 120,
			align: 'center',
			ellipsis: true
		},
		{
			title: '退料部门',
			dataIndex: 'deptName',
			ellipsis: true,
			align: 'center',
			width: 120
		},
		{
			title: '申请数量',
			dataIndex: 'quantity',
			align: 'center',
			width: 150,
			ellipsis: true
		},
		{
			title: '退料数量',
			dataIndex: 'reNum',
			align: 'center',
			width: 150,
			ellipsis: true
		},

		{
			title: '总金额',
			dataIndex: 'totalAmount',
			align: 'center',
			width: 80
		},
		{
			title: '退料日期',
			dataIndex: 'reDate',
			align: 'center',
			width: 130
		},
		{
			title: '操作人',
			dataIndex: 'createUserName',
			align: 'center',
			width: 120,
			ellipsis: true
		},
		{
			title: '操作时间',
			dataIndex: 'createTime',
			align: 'center',
			width: 130
		},
		{
			title: '审核人',
			dataIndex: 'approveUserName',
			align: 'center',
			width: 120,
			ellipsis: true
		},
		{
			title: '审核时间',
			dataIndex: 'approveTime',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 200,
			fixed: 'right'
		}
	]

	const toolConfig = { refresh: true, height: true, columnSetting: true, striped: false }
	// 定义tableDOM
	const tableRef = ref(null)
	const infoRef = ref()
	const formRef = ref()
	const warehouseRef = ref()
	const searchFormRef = ref()
	const searchFormState = ref({})

	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		return returnmaterialApi
			.getPage(Object.assign(parameter, searchFormState.value))
			.then((data) => {
				data.records.forEach((element) => {
					element['createTime'] = bizTool.obtainCreateTime(element)
					element['createUserName'] = bizTool.obtainCreateUser(element)
					element['approveTime'] = bizTool.obtainApproverTime(element)
					element['approveUserName'] = bizTool.obtainApprover(element)
					element['reDate'] = dayjs(element['reDate']).format('YYYY-MM-DD hh:mm')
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
		returnmaterialApi.delete(params).then(() => {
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
