<template>
	<xn-form-container
		width="100%"
		:closable="false"
		:get-container="false"
		:style="{ position: 'absolute' }"
		:body-style="{ background: '#f0f2f5' }"
		:visible="visible"
		:destroy-on-close="true"
		@close="onClose"
	>
		<template #title>
			<span>费用分摊详情</span>
			<a-button style="float: right" @click="onClose">返回</a-button>
		</template>

		<a-card :bordered="false">
			<a-row :gutter="24" style="margin-bottom: 12px">
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>费用分摊单号:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.code }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>分摊方式:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.shareMethod }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>直接人工合计:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.artificialTotal }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>辅助材料合计:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.auxiliaryTotal }}</span>
						</a-col>
					</a-row>
				</a-col>
			</a-row>
			<a-row :gutter="24" style="margin-bottom: 12px">
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>制造费用合计:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.manufactureTotal }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>折旧费用合计:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.depreciationTotal }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>水电费用合计:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.hydropowerTotal }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>其它费用合计:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.otherTotal }}</span>
						</a-col>
					</a-row>
				</a-col>
			</a-row>
			<a-row :gutter="24" style="margin-bottom: 12px">
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>操作人:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ bizTool.obtainCreateUser(formData) }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>操作日期:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ bizTool.obtainCreateTime(formData) }}</span>
						</a-col>
					</a-row>
				</a-col>
			</a-row>
			<a-row :gutter="24">
				<a-col :span="6">
					<a-row style="color: red">
						<a-col :span="7">
							<span>审核状态:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.approverStatus }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6" v-if="formData.approveUserName">
					<a-row>
						<a-col :span="7">
							<span>审批人:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ bizTool.obtainApprover(formData) }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6" v-if="formData.approveUserName">
					<a-row>
						<a-col :span="7">
							<span>审批日期:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ bizTool.obtainApproverTime(formData) }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6" v-if="formData.refuseReason">
					<a-row>
						<a-col :span="7">
							<span>拒绝理由:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.refuseReason }}</span>
						</a-col>
					</a-row>
				</a-col>
			</a-row>
		</a-card>
		<a-row>
			<a-col :span="24">
				<a-row>
					<a-button class="childAddButton"> 商品明细 </a-button>
				</a-row>
				<a-table
					:pagination="false"
					:columns="goodsColumns"
					:data-source="formData.costSharingDetailAddParamList"
					:scroll="{ x: 1000 }"
				>
					<template #bodyCell="{ index, record, column }">
						<template v-if="column.dataIndex === 'index'">
							<span>{{ index + 1 }}</span>
						</template>

						<template v-if="column.dataIndex === 'productStorageCode'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.productStorageCode" />
						</template>

						<template v-if="column.dataIndex === 'productNo'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.productNo" />
						</template>

						<template v-if="column.dataIndex === 'unit'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.unit" />
						</template>

						<template v-if="column.dataIndex === 'num'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.num" />
						</template>

						<template v-if="column.dataIndex === 'workHours'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.workHours" />
						</template>

						<template v-if="column.dataIndex === 'artificial'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.artificial" />
						</template>

						<template v-if="column.dataIndex === 'auxiliary'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.auxiliary" />
						</template>

						<template v-if="column.dataIndex === 'manufacture'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.manufacture" />
						</template>

						<template v-if="column.dataIndex === 'depreciation'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.depreciation" />
						</template>

						<template v-if="column.dataIndex === 'hydropower'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.hydropower" />
						</template>
						<template v-if="column.dataIndex === 'other'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.other" />
						</template>
					</template>
				</a-table>
			</a-col>
		</a-row>
		<a-row style="margin-top: 50px" justify="center">
			<a-space>
				<a-button
					v-if="formData.approverStatus == bizTool.audit && hasPerm('PRODUCE_COST_APPROVED')"
					:loading="passLoading"
					type="primary"
					style="width: 100px; border-radius: 5px"
					@click="approval"
					>审核通过</a-button
				>
				<a-button
					v-if="formData.approverStatus == bizTool.audit && hasPerm('PRODUCE_COST_APPROVED')"
					:loading="rejectLoading"
					danger
					style="width: 100px; border-radius: 5px"
					@click="approvalRejection"
					>审核拒绝</a-button
				>
				<a-button v-if="hasPerm('PRODUCE_COST_PRINT')" type="primary" ghost style="width: 100px; border-radius: 5px"
					>打印</a-button
				>
				<a-button style="width: 100px; border-radius: 5px" @click="onClose">关闭</a-button>
			</a-space>
		</a-row>
		<pass-reject-form :visibleAttachment="false" ref="passRejectFormRef" @ok="passRejectFormOk" />
	</xn-form-container>
</template>

<script setup name="dbsForm">
	import dayjs from 'dayjs'
	import costsharingApi from '@/api/produce/costsharingApi'
	import bizTool from '@/utils/bizTool'
	import PassRejectForm from '@/views/flw/task/todoTask/passRejectForm.vue'
	import { Modal } from 'ant-design-vue'
	const rejectLoading = ref(false)
	const passLoading = ref(false)
	const passRejectFormRef = ref()
	// 定义emit事件
	//PROCUREMENT_PARTNERS
	const emit = defineEmits({ successful: null })
	// 默认是关闭状态
	const visible = ref(false)
	// 表单数据，也就是默认给一些数据
	const formData = ref({})

	const passRejectFormOk = (value) => {
		let refuseReason = value.comment
		rejectLoading.value = true
		costsharingApi
			.approveRefuse({
				id: formData.value.id,
				refuseReason: refuseReason
			})
			.then(() => {
				visible.value = false
				emit('successful')
			})
			.catch(() => {})
			.finally(() => (rejectLoading.value = false))
	}

	const approval = () => {
		Modal.confirm({
			title: '提示信息',
			content: '是否执行审核通过操作？',
			maskClosable: false,
			okText: '确定',
			cancelText: '取消',
			onOk: () => {
				passLoading.value = true
				costsharingApi
					.approvePass({
						id: formData.value.id
					})
					.then(() => {
						visible.value = false
						emit('successful')
					})
					.catch(() => {})
					.finally(() => (passLoading.value = false))
			},
			onCancel: () => {}
		})
	}

	const approvalRejection = () => {
		passRejectFormRef.value.onOpen('REJECT', true)
	}
	// 打开抽屉
	const onOpen = (record) => {
		visible.value = true
		formData.value = {}
		if (record) {
			let params = { ...record }
			formData.value = params
			loadDetail(params)
		} else {
			formData.value.deliveryDate = ref(dayjs())
		}
	}

	const loadDetail = (record) => {
		costsharingApi
			.detail({
				id: record.id
			})
			.then((res) => {
				res.costSharingDetailList.forEach((element) => {
					// element['key'] = element['materialId']
					// element['name'] = element['proMaterial']['name']
				})
				formData.value.costSharingDetailAddParamList = res.costSharingDetailList
			})
			.catch(() => {})
	}

	// 关闭抽屉
	const onClose = () => {
		visible.value = false
	}

	// 调用这个函数将子组件的一些数据和方法暴露出去
	defineExpose({
		onOpen
	})

	const goodsColumns = [
		{
			title: '序号',
			dataIndex: 'index',
			ellipsis: true,
			width: 80,
			align: 'center'
		},
		{
			title: '产品入库单号',
			width: 120,
			dataIndex: 'productStorageCode',
			align: 'center',
			ellipsis: true
		},
		{
			title: '产品代码',
			width: 120,
			dataIndex: 'productNo',
			align: 'center',
			ellipsis: true
		},

		{
			title: '单位',
			width: 120,
			dataIndex: 'unit',
			align: 'center',
			ellipsis: true
		},
		{
			title: '产品数量',
			width: 100,
			dataIndex: 'num',
			align: 'center',
			ellipsis: true
		},
		{
			title: '工时(小时)',
			width: 100,
			dataIndex: 'workHours',
			align: 'center',
			ellipsis: true
		},
		{
			title: '直接人工',
			width: 100,
			dataIndex: 'artificial',
			align: 'center',
			ellipsis: true
		},
		{
			title: '辅助材料',
			width: 100,
			dataIndex: 'auxiliary',
			align: 'center',
			ellipsis: true
		},
		{
			title: '制造费用',
			width: 100,
			dataIndex: 'manufacture',
			align: 'center',
			ellipsis: true
		},
		{
			title: '折旧费用',
			width: 100,
			dataIndex: 'depreciation',
			align: 'center',
			ellipsis: true
		},
		{
			title: '水电费用',
			width: 100,
			dataIndex: 'hydropower',
			align: 'center',
			ellipsis: true
		},
		{
			title: '其它费用',
			width: 100,
			dataIndex: 'other',
			align: 'center',
			ellipsis: true
		}
	]
</script>

<style scoped :type="less">
	.childAddButton {
		margin-bottom: 12px;
		margin-top: 12px;
	}
</style>
