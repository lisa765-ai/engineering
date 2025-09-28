<template>
	<div class="page_container">
		<div class="page_container_scroll">
			<a-card :bordered="false" style="margin-bottom: 10px">
				<a-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" :model="searchFormState">
					<a-row :gutter="24">
						<a-col :span="6">
							<a-form-item name="code" label="入库单号">
								<a-input v-model:value="searchFormState.code" placeholder="请输入入库单号" />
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
							<a-form-item name="deliveryUnitId" label="交货单位">
								<a-tree-select
									v-model:value="searchFormState.deliveryUnitId"
									style="width: 100%"
									:dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
									placeholder="请选择交货单位"
									allow-clear
									tree-default-expand-all
									:tree-data="treeData"
									:field-names="{
										children: 'children',
										label: 'name',
										value: 'id'
									}"
									selectable="false"
									tree-line
								></a-tree-select>
							</a-form-item>
						</a-col>
						<a-col :span="6" v-show="advanced">
							<a-form-item name="deliveryDate" label="交货日期">
								<a-date-picker
									format="YYYY-MM-DD"
									placeholder="请选择交货日期"
									style="width: 100%"
									v-model:value="searchFormState.deliveryDate"
								/>
							</a-form-item>
						</a-col>
						<a-col :span="6" v-show="advanced">
							<a-form-item name="custodianId" label="保管人">
								<xn-page-selector
									:field-names="{ label: 'name', value: 'id' }"
									:page-function="(param) => orgApi.orgUserSelector(param)"
									:show-search="true"
									search-field="name"
									ref="custodianRef"
									v-model:value="searchFormState.custodianId"
									placeholder="请选择保管人"
								>
								</xn-page-selector>
							</a-form-item>
						</a-col>
						<a-col v-show="advanced" :span="6">
							<a-form-item name="acceptPerId" label="验收人">
								<xn-page-selector
									:field-names="{ label: 'name', value: 'id' }"
									:page-function="(param) => orgApi.orgUserSelector(param)"
									:show-search="true"
									search-field="name"
									ref="acceptPerRef"
									v-model:value="searchFormState.acceptPerId"
									placeholder="请选择验收人"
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
								<a-button v-if="hasPerm('PRODUCE_STORGE_IMPORT')" type="primary"> 导入 </a-button>
								<a-button
									v-if="hasPerm('PRODUCE_STORGE_ADD')"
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
					<template #bodyCell="{ index, column, record }">
						<template v-if="column.dataIndex === 'index'">
							<span>{{ index + 1 }}</span>
						</template>

						<template v-if="column.dataIndex === 'action'">
							<div
								v-if="hasPerm('PRODUCE_STORGE_APPROVED') && record.approveStatus == bizTool.audit"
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
								<a-popconfirm v-if="record.approveStatus != bizTool.audit" title="是否删除?" @confirm="remove(record)">
									<a-button type="link" danger size="small">删除</a-button>
								</a-popconfirm>
								<a-divider v-if="record.approveStatus != bizTool.audit" style="margin-left: 10px" type="vertical" />
								<a v-if="record.approveStatus == bizTool.audit" @click="formRef.onOpen(record)">编辑</a>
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

<script setup name="produceStorge">
	import productstorageApi from '@/api/produce/productstorageApi'
	import Form from './form.vue'
	import Info from './info.vue'
	import dayjs from 'dayjs'
	import tool from '@/utils/tool'
	import bizTool from '@/utils/bizTool'
	import orgApi from '@/api/sys/orgApi'
	import xnPageSelector from '@/components/XnPageSelect/index.vue'
	import storeCenterApi from '@/api/base_data/storeCenterApi'
	import { onMounted } from 'vue'
	import bizPositionApi from '@/api/biz/bizPositionApi'
	const userInfo = tool.data.get('USER_INFO')
	onMounted(() => {
		bizPositionApi.positionOrgTreeSelector().then((res) => {
			treeData.value = res
		})
		nextTick(() => {
			warehouseRef.value.onPage({})
			custodianRef.value.onPage({})
			acceptPerRef.value.onPage({})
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
			width: 80,
			align: 'center'
		},
		{
			title: '入库单号',
			dataIndex: 'code',
			ellipsis: true,
			align: 'center',
			width: 150
		},
		{
			title: '仓库编号',
			dataIndex: 'warehouseNum',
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
			title: '交货单位',
			dataIndex: 'deliveryUnitName',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '交货日期',
			dataIndex: 'deliveryDate',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '总数量',
			dataIndex: 'totalNum',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '含税总金额',
			dataIndex: 'taxPrice',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '不含税总金额',
			dataIndex: 'noTaxPrice',
			align: 'center',
			width: 130,
			ellipsis: true
		},

		{
			title: '验收人',
			dataIndex: 'acceptPerName',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '保管人',
			dataIndex: 'custodianName',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '操作人',
			dataIndex: 'createUserName',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '操作日期',
			dataIndex: 'createTime',
			align: 'center',
			width: 130
		},
		{
			title: '审批人',
			dataIndex: 'approveUserName',
			align: 'center',
			width: 130,
			ellipsis: true
		},
		{
			title: '审批时间',
			dataIndex: 'approveTime',
			align: 'center',
			width: 130
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 180,
			fixed: 'right'
		}
	]

	const globalOrg = tool.dictList('global_org')
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	// 定义tableDOM
	const tableRef = ref(null)
	const formRef = ref()
	const warehouseRef = ref()
	const infoRef = ref()
	const acceptPerRef = ref()
	const custodianRef = ref()
	const searchFormRef = ref()
	const searchFormState = ref({})
	const advanced = ref(false)
	const toggleAdvanced = () => {
		advanced.value = !advanced.value
	}

	// 定义机构元素
	const treeData = ref([])
	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		let searchParams = { ...searchFormState.value }
		if (searchParams.deliveryDate) {
			searchParams.deliveryDate = dayjs(searchParams.deliveryDate).format('YYYY-MM-DD')
		}
		return productstorageApi
			.getPage(Object.assign(parameter, searchParams))
			.then((data) => {
				data.records.forEach((element) => {
					element['createTime'] = bizTool.obtainCreateTime(element)
					element['createUserName'] = bizTool.obtainCreateUser(element)
					element['approveUserName'] = bizTool.obtainApprover(element)
					element['approveTime'] = bizTool.obtainApproverTime(element)
					element['deliveryDate'] = dayjs(element.deliveryDate).format('YYYY-MM-DD hh:mm')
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
		productstorageApi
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
