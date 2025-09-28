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
							<a-form-item name="proId" label="项目">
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
							<a-form-item label="供应商" name="supplierId">
								<xn-page-selector
									ref="supplierRef"
									:show-search="true"
									:field-names="{ label: 'name', value: 'id' }"
									:page-function="(param) => querySupplierList(param)"
									v-model:value="searchFormState.supplierId"
									placeholder="请选择供应商"
								>
								</xn-page-selector>
							</a-form-item>
						</a-col>

						<a-col v-show="advanced" :span="6">
							<a-form-item label="审核状态" name="approveStatus">
								<a-select
									allowClear
									:options="bizTool.getReviewStatus()"
									v-model:value="searchFormState.approveStatus"
									placeholder="请选择审核状态"
								>
								</a-select>
							</a-form-item>
						</a-col>
						<a-col v-show="advanced" :span="6">
							<a-form-item label="采购员" name="orderPersonId">
								<xn-page-selector
									:field-names="{ label: 'name', value: 'id' }"
									:page-function="(param) => orgApi.orgUserSelector(param)"
									:show-search="true"
									search-field="name"
									ref="userRef"
									v-model:value="searchFormState.orderPersonId"
									placeholder="请选择采购员"
								>
								</xn-page-selector>
							</a-form-item>
						</a-col>
						<a-col v-show="advanced" :span="6">
							<a-form-item label="结算日期" name="settingTime">
								<a-date-picker
									format="YYYY-MM-DD"
									style="width: 100%"
									valueFormat="YYYY-MM-DD hh:mm:ss"
									v-model:value="searchFormState.settingTime"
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
						</div>
					</template>
					<template #bodyCell="{ index, column, record }">
						<template v-if="column.dataIndex === 'index'">
							<span>{{ index + 1 }}</span>
						</template>

						<template v-if="column.dataIndex === 'action'">
							<a @click="infoRef.onOpen(record)">查看</a>
						</template>
					</template>
				</s-table>
			</a-card>
			<Form ref="formRef" @successful="tableRef.refresh(true)" />
			<Info ref="infoRef" />
		</div>
	</div>
</template>

<script setup name="dbs">
	import purchasingOrderApi from '@/api/purchasing/order/purchasingOrderApi'
	import Form from './form.vue'
	import Info from './info.vue'
	import dayjs from 'dayjs'
	import { onMounted } from 'vue'
	import tool from '@/utils/tool'
	import xnPageSelector from '@/components/XnPageSelect/index.vue'
	import pmApi from '@/api/pm/pm/index'
	import bizTool from '@/utils/bizTool'
	import orgApi from '@/api/sys/orgApi'
	import supplierApi from '@/api/base_data/supplierApi'
	const advanced = ref(false)
	const toggleAdvanced = () => {
		advanced.value = !advanced.value
	}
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
			dataIndex: 'stateText',
			ellipsis: true,
			align: 'center',
			width: 80
		},
		{
			title: '订单编号',
			dataIndex: 'code',
			ellipsis: true,
			align: 'center',
			width: 140
		},
		{
			title: '项目编号',
			dataIndex: 'proId',
			align: 'center',
			width: 170,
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
			title: '结算日期',
			dataIndex: 'settingTime',
			align: 'center',
			width: 130
		},
		{
			title: '采购员',
			dataIndex: 'orderPerson',
			align: 'center',
			width: 120,
			ellipsis: true
		},
		{
			title: '供应商名称',
			dataIndex: 'supplierName',
			align: 'center',
			width: 150,
			ellipsis: true
		},
		// {
		// 	title: '采购含税金额',
		// 	dataIndex: 'taxAmount',
		// 	align: 'center',
		// 	width: 120,
		// 	ellipsis: true
		// },
		// {
		// 	title: '采购不含税金额',
		// 	dataIndex: 'noTaxAmount',
		// 	align: 'center',
		// 	width: 120,
		// 	ellipsis: true
		// },
		{
			title: '商品数量',
			dataIndex: 'waresNum',
			align: 'center',
			width: 100,
			ellipsis: true
		},
		{
			title: '预计到货日期',
			dataIndex: 'expectDate',
			align: 'center',
			width: 130
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 100,
			fixed: 'right'
		}
	]

	const toolConfig = { refresh: true, height: true, columnSetting: true, striped: false }
	// 定义tableDOM
	const tableRef = ref(null)
	const formRef = ref()
	const infoRef = ref()
	const searchFormRef = ref()
	const searchFormState = ref({})
	const proinfoRef = ref()
	const supplierRef = ref()
	const userRef = ref()

	const querySupplierList = (params) => {
		return new Promise((resolve, rejected) => {
			supplierApi
				.getPage(params)
				.then((res) => {
					res.records = res.records.map((it) => {
						return {
							id: it.id,
							name: it.supplierEntity == 1 ? it.companyName : it.name
						}
					})
					resolve(res)
				})
				.catch((e) => rejected(e))
		})
	}
	onMounted(() => {
		nextTick(() => {
			proinfoRef.value.onPage({})
			supplierRef.value.onPage({})
			userRef.value.onPage({})
		})
	})
	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		return purchasingOrderApi
			.getPage(Object.assign(parameter, searchFormState.value))
			.then((data) => {
				data.records.forEach((element) => {
					element['expectDate'] = dayjs(element['expectDate']).format('YYYY-MM-DD HH:mm')
					element['settingTime'] = dayjs(element['settingTime']).format('YYYY-MM-DD HH:mm')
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
		purchasingOrderApi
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
