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
			<span>产品入库详情</span>
			<a-button style="float: right" @click="onClose">返回</a-button>
		</template>

		<a-card :bordered="false">
			<a-row :gutter="24" style="margin-bottom: 12px">
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>入库单编号:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.code }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>交货单位:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.deliveryUnitName }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>交货日期:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.deliveryDate }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>验收人:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.acceptPerName }}</span>
						</a-col>
					</a-row>
				</a-col>
			</a-row>
			<a-row :gutter="24" style="margin-bottom: 12px">
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>保管人:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.custodianName }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>收货仓库:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.warehouseName }}</span>
						</a-col>
					</a-row>
				</a-col>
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

			<a-row :gutter="24" style="margin-bottom: 12px">
				<a-col :span="6">
					<a-row style="color: red">
						<a-col :span="7">
							<span>审核状态:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.approveStatus }}</span>
						</a-col>
					</a-row>
				</a-col>

				<a-col :span="6" v-if="formData.approveUserName">
					<a-row>
						<a-col :span="7">
							<span>审核人:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ bizTool.obtainApprover(formData) }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6" v-if="formData.approveUserName">
					<a-row>
						<a-col :span="7">
							<span>审核时间:</span>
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

			<a-row :gutter="24">
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>备注:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.remark }}</span>
						</a-col>
					</a-row>
				</a-col>
			</a-row>
		</a-card>
		<a-col :span="24">
			<a-row>
				<a-col>
					<a-button class="childAddButton"> 产品明细 </a-button>
				</a-col>
			</a-row>

			<a-table
				:pagination="false"
				:columns="goodsColumns"
				:data-source="formData.productStorageDetailAddParamList"
				:scroll="{ x: 1000 }"
			>
				<template #bodyCell="{ index, record, column }">
					<template v-if="column.dataIndex === 'index'">
						<span>{{ index + 1 }}</span>
					</template>

					<template v-if="column.dataIndex === 'price'">
						<a-input disabled :style="{ width: column.width }" v-model:value="record.price" />
					</template>
					<template v-if="column.dataIndex === 'taxRate'">
						<a-input disabled :style="{ width: column.width }" v-model:value="record.taxRate" />
					</template>

					<template v-if="column.dataIndex === 'num'">
						<a-input disabled :style="{ width: column.width }" v-model:value="record.num" />
					</template>

					<template v-if="column.dataIndex === 'taxPrice'">
						<a-input disabled :style="{ width: column.width }" v-model:value="record.taxPrice" />
					</template>

					<template v-if="column.dataIndex === 'noTaxPrice'">
						<a-input disabled :style="{ width: column.width }" v-model:value="record.noTaxPrice" />
					</template>

					<template v-if="column.dataIndex === 'remark'">
						<a-input disabled :style="{ width: column.width }" v-model:value="record.remark" />
					</template>
				</template>
			</a-table>
		</a-col>

		<div style="margin-top: 15px">
			<span style="color: #333; font-size: 16px; font-weight: 600">合计</span>
		</div>
		<a-row :gutter="24" style="margin-bottom: 50px; margin-top: 15px; margin-left: 20px">
			<a-col :span="6">
				<div style="margin-right: 12px; display: inline-block">
					<span>入库数量:</span>
				</div>
				<a-input style="width: 50%; border-radius: 5px" disabled placeholder="0" v-model:value="totalNum" />
			</a-col>
			<a-col :span="6">
				<div style="margin-right: 12px; display: inline-block">
					<span>含税总金额</span>
				</div>
				<a-input style="width: 50%; border-radius: 5px" disabled placeholder="0" v-model:value="taxAmount" />
			</a-col>
			<a-col :span="6">
				<div style="margin-right: 12px; display: inline-block">
					<span>不含税总金额</span>
				</div>
				<a-input style="width: 50%; border-radius: 5px" disabled placeholder="0" v-model:value="noTaxAmount" />
			</a-col>
		</a-row>

		<a-row style="margin-top: 50px" justify="center">
			<a-space size="middle">
				<a-button
					v-if="formData.approveStatus == bizTool.audit && hasPerm('PRODUCE_STORGE_APPROVED')"
					:loading="passLoading"
					type="primary"
					style="width: 100px; border-radius: 5px"
					@click="approval"
					>审核通过</a-button
				>
				<a-button
					v-if="formData.approveStatus == bizTool.audit && hasPerm('PRODUCE_STORGE_APPROVED')"
					:loading="rejectLoading"
					danger
					style="width: 100px; border-radius: 5px"
					@click="approvalRejection"
					>审核拒绝</a-button
				>
				<a-button v-if="hasPerm('PRODUCE_STORGE_PRINT')" type="primary" ghost style="width: 100px; border-radius: 5px"
					>打印</a-button
				>
				<a-button style="width: 100px; border-radius: 5px" @click="onClose">关闭</a-button>
			</a-space>
		</a-row>
		<pass-reject-form :visibleAttachment="false" ref="passRejectFormRef" @ok="passRejectFormOk" />
	</xn-form-container>
</template>

<script setup name="produceStorgeInfo">
	import dayjs from 'dayjs'
	import productstorageApi from '@/api/produce/productstorageApi'
	import bizTool from '@/utils/bizTool'
	import PassRejectForm from '@/views/flw/task/todoTask/passRejectForm.vue'
	import { Modal } from 'ant-design-vue'
	// 定义emit事件
	//PROCUREMENT_PARTNERS
	const emit = defineEmits({ successful: null })
	// 默认是关闭状态
	const visible = ref(false)

	// 表单数据，也就是默认给一些数据
	const formData = ref({})
	const rejectLoading = ref(false)
	const passLoading = ref(false)
	const passRejectFormRef = ref()
	const totalNum = ref(0)
	const taxAmount = ref(0)
	const noTaxAmount = ref(0)

	const passRejectFormOk = (value) => {
		let refuseReason = value.comment
		rejectLoading.value = true
		productstorageApi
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
				productstorageApi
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
		let params = { ...record }
		params.deliveryDate = dayjs(params.deliveryDate).format('YYYY-MM-DD HH:mm')
		totalNum.value = params.totalNum
		noTaxAmount.value = params.noTaxPrice
		taxAmount.value = params.taxPrice
		formData.value = params
		loadDetail(params)
	}

	const loadDetail = (record) => {
		productstorageApi
			.detail({
				id: record.id
			})
			.then((res) => {
				res.productStorageDetailList.forEach((element) => {
					element['key'] = element['materialId']
				})
				formData.value.productStorageDetailAddParamList = res.productStorageDetailList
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
			width: 80,
			dataIndex: 'index',
			align: 'center'
		},
		{
			title: '产品编号',
			width: 120,
			dataIndex: 'productNo',
			align: 'center',
			ellipsis: true
		},
		{
			title: '产品名称',
			dataIndex: 'product',
			width: 180,
			align: 'center',
			ellipsis: true
		},
		{
			title: '单位',
			dataIndex: 'unit',
			width: 100,
			align: 'center'
		},
		{
			title: '规格型号',
			dataIndex: 'spec',
			width: 120,
			align: 'center'
		},
		{
			title: '入库价格',
			dataIndex: 'price',
			width: 120,
			align: 'center'
		},
		{
			title: '税率',
			dataIndex: 'taxRate',
			width: 120,
			align: 'center'
		},
		{
			title: '入库数量',
			dataIndex: 'num',
			width: 120,
			align: 'center'
		},
		{
			title: '含税金额',
			dataIndex: 'taxPrice',
			width: 120,
			align: 'center'
		},
		{
			title: '不含税金额',
			dataIndex: 'noTaxPrice',
			width: 140,
			align: 'center'
		},
		{
			title: '备注',
			dataIndex: 'remark',
			width: 200,
			align: 'center'
		}
	]
</script>

<style scoped :type="less">
	.childAddButton {
		margin-bottom: 12px;
		margin-top: 12px;
	}
</style>
