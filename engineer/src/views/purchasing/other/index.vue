<template>
	<div class="page_container">
		<div class="page_container_scroll">
			<a-card :bordered="false" style="margin-bottom: 10px">
				<a-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" :model="searchFormState">
					<a-row :gutter="24">
						<a-col :span="6">
							<a-form-item name="code" label="订单编号">
								<a-input v-model:value="searchFormState.code" placeholder="请输入订单编号" />
							</a-form-item>
						</a-col>
						<a-col :span="6">
							<a-form-item label="项目" name="proId">
								<xn-page-selector
									:field-names="{ label: 'name', value: 'id' }"
									:page-function="(param) => pmApi.proinfopage(param)"
									:show-search="true"
									search-field="name"
									ref="proinfoRef"
									v-model:value="searchFormState.proId"
									placeholder="请选择项目"
								>
								</xn-page-selector>
							</a-form-item>
						</a-col>
						<a-col :span="6">
							<a-form-item label="审核状态" name="status">
								<a-select
									allowClear
									:options="bizTool.getReviewStatus()"
									v-model:value="searchFormState.status"
									placeholder="请选择审核状态"
								>
								</a-select>
							</a-form-item>
						</a-col>
						<a-col v-show="advanced" :span="6">
							<a-form-item label="仓库" name="warehouseId">
								<xn-page-selector
									ref="warehouseRef"
									:field-names="{ label: 'warehouseName', value: 'id' }"
									:page-function="(param) => storeCenterApi.getPage(param)"
									v-model:value="searchFormState.warehouseId"
									placeholder="请选择仓库"
								>
								</xn-page-selector>
							</a-form-item>
						</a-col>
						<a-col v-show="advanced" :span="6">
							<a-form-item label="实际到货日期" name="actualDate">
								<a-date-picker
									format="YYYY-MM-DD"
									style="width: 100%"
									valueFormat="YYYY-MM-DD hh:mm:ss"
									v-model:value="searchFormState.actualDate"
								/>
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
							<a @click="toggleAdvanced" style="margin-left: 8px">
								{{ advanced ? '收起' : '展开' }}
								<component :is="advanced ? 'up-outlined' : 'down-outlined'" />
							</a>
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
								<a-button
									v-if="hasPerm('PURCHASE_OTHER_ADD')"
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
					<template #headerCell="{ column }">
						<template v-if="column.dataIndex === 'actualDate'">
							<span style="color: red">{{ column.title }}</span>
						</template>
					</template>
					<template #bodyCell="{ index, column, record }">
						<template v-if="column.dataIndex === 'index'">
							<span>{{ index + 1 }}</span>
						</template>

						<template v-if="column.dataIndex === 'action'">
							<div
								v-if="hasPerm('PURCHASE_OTHER_APPROVED') && record.approveStatus == bizTool.audit"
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
								<a-divider v-if="record.approveStatus == bizTool.audit" style="margin-left: 10px" type="vertical" />
								<a v-if="record.approveStatus == bizTool.audit" @click="formRef.onOpen(record)">编辑</a>
							</div>
						</template>
					</template>
				</s-table>
			</a-card>

		</div>
	</div>
</template>

<script setup name="dbs">
	import warehousingApi from '@/api/purchasing/warehousing/warehousingApi'
	import Form from './form.vue'
	import Info from './info.vue'
	import dayjs from 'dayjs'
	import tool from '@/utils/tool'
	import bizTool from '@/utils/bizTool'
	import pmApi from '@/api/pm/pm/index'
	import storeCenterApi from '@/api/base_data/storeCenterApi'
	import xnPageSelector from '@/components/XnPageSelect/index.vue'
	import { onMounted } from 'vue'
	const userInfo = tool.data.get('USER_INFO')
	const proinfoRef = ref()
	const warehouseRef = ref()
	const globalOrg = tool.dictList('global_org')

	const advanced = ref(false)
	const toggleAdvanced = () => {
		advanced.value = !advanced.value
	}

	onMounted(() => {
		nextTick(() => {
			proinfoRef.value.onPage({})
			warehouseRef.value.onPage({})
		})
	})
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
			title: '订单编号',
			dataIndex: 'code',
			ellipsis: true,
			align: 'center',
			width: 150
		},
		{
			title: '项目编号',
			dataIndex: 'proId',
			align: 'center',
			width: 150,
			ellipsis: true
		},
		{
			title: '项目名称',
			dataIndex: 'proName',
			align: 'center',
			width: 150,
			ellipsis: true
		},
		{
			title: '仓库名称',
			dataIndex: 'warehouseName',
			align: 'center',
			width: 150,
			ellipsis: true
		},
		{
			title: '采购含税金额',
			dataIndex: 'taxAmount',
			align: 'center',
			width: 120,
			ellipsis: true
		},
		{
			title: '采购不含税金额',
			dataIndex: 'noTaxAmount',
			align: 'center',
			width: 120,
			ellipsis: true
		},
		{
			title: '商品数量',
			dataIndex: 'waresNum',
			align: 'center',
			width: 80
		},
		{
			title: '实际到货日期',
			dataIndex: 'actualDate',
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
			width: 130,
			ellipsis: true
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

	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	// 定义tableDOM
	const tableRef = ref(null)
	const formRef = ref()
	const infoRef = ref()
	const searchFormRef = ref()
	const searchFormState = ref({})

	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		return warehousingApi
			.getPage(Object.assign(parameter, searchFormState.value))
			.then((data) => {
				data.records.forEach((element) => {
					element['actualDate'] = dayjs(element['actualDate']).format('YYYY-MM-DD HH:mm')
					element['createTime'] = bizTool.obtainCreateTime(element)
					element['createUserName'] = bizTool.obtainCreateUser(element)
					element['approveTime'] = bizTool.obtainApproverTime(element)
					element['approveUserName'] = bizTool.obtainApprover(element)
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
		console.log(record)
		let params = [
			{
				id: record.id
			}
		]
		warehousingApi
			.delete(params)
			.then(() => {
				tableRef.value.refresh()
			})
			.catch(() => {})
	}
</script>

<style scoped>
	.primaryAdd {
		margin-right: 10px;
	}

	.admin-buttom-left {
		margin-left: 8px;
	}
</style>
