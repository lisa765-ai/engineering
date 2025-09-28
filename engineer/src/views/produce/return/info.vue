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
			<span>生产退料详情</span>
			<a-button style="float: right" @click="onClose">返回</a-button>
		</template>

		<a-card :bordered="false">
			<a-row :gutter="24" style="margin-bottom: 12px">
				<a-col :span="6">
					<a-row>
						<a-col :span="9">
							<span>退料单编号:</span>
						</a-col>
						<a-col :span="15">
							<span>{{ formData.code }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>仓库名称:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.warehouseName }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>仓库编号:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.warehouseNum }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>退料数量:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.reNum }}</span>
						</a-col>
					</a-row>
				</a-col>
			</a-row>
			<a-row :gutter="24" style="margin-bottom: 12px">
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>总金额:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.totalAmount }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>退料部门:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.deptName }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>退料日期:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.materialDate }}</span>
						</a-col>
					</a-row>
				</a-col>
				<a-col :span="6">
					<a-row>
						<a-col :span="7">
							<span>申请数量:</span>
						</a-col>
						<a-col :span="17">
							<span>{{ formData.quantity }}</span>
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
		<a-row>
			<a-col :span="24">
				<a-row>
					<a-button class="childAddButton"> 商品明细 </a-button>
				</a-row>
				<a-table
					:pagination="false"
					:columns="goodsColumns"
					:data-source="formData.returnMaterialDetailAddParamList"
					:scroll="{ x: 1000 }"
				>
					<template #bodyCell="{ index, record, column }">
						<template v-if="column.dataIndex === 'index'">
							<span>{{ index + 1 }}</span>
						</template>

						<template v-if="column.dataIndex === 'takeDeliveryNum'">
							<a-input disabled :style="{ width: column.width }" v-model:value="record.takeDeliveryNum" />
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
		</a-row>
		<div style="margin-top: 15px">
			<span style="color: #333; font-size: 16px; font-weight: 600">合计</span>
		</div>
		<a-row :gutter="24" style="margin-bottom: 50px; margin-top: 15px; margin-left: 20px">
			<a-col :span="6">
				<div style="margin-right: 12px; display: inline-block">
					<span>退料数量:</span>
				</div>
				<a-input style="width: 50%; border-radius: 5px" disabled placeholder="0" v-model:value="formData.reNum" />
			</a-col>
			<a-col :span="6">
				<div style="margin-right: 12px; display: inline-block">
					<span>含税总金额</span>
				</div>
				<a-input style="width: 50%; border-radius: 5px" disabled placeholder="0" v-model:value="formData.taxAmount" />
			</a-col>
			<a-col :span="6">
				<div style="margin-right: 12px; display: inline-block">
					<span>不含税总金额</span>
				</div>
				<a-input style="width: 50%; border-radius: 5px" disabled placeholder="0" v-model:value="formData.noTaxAmount" />
			</a-col>
		</a-row>
		<a-row style="margin-top: 50px" justify="center">
			<a-space size="middle">
				<a-button
					v-if="formData.approveStatus == bizTool.audit && hasPerm('PURCHASE_RECEIPT_APPROVED')"
					:loading="passLoading"
					type="primary"
					style="width: 100px; border-radius: 5px"
					@click="approval"
					>审核通过</a-button
				>
				<a-button
					v-if="formData.approveStatus == bizTool.audit && hasPerm('PURCHASE_RECEIPT_APPROVED')"
					:loading="rejectLoading"
					danger
					style="width: 100px; border-radius: 5px"
					@click="approvalRejection"
					>审核拒绝</a-button
				>
				<a-button v-if="hasPerm('PURCHASE_RECEIPT_PRINT')" type="primary" ghost style="width: 100px; border-radius: 5px"
					>打印</a-button
				>
				<a-button style="width: 100px; border-radius: 5px" @click="onClose">关闭</a-button>
			</a-space>
		</a-row>
		<pass-reject-form :visibleAttachment="false" ref="passRejectFormRef" @ok="passRejectFormOk" />
	</xn-form-container>
</template>

<script setup name="produceReceiveForm">
	import dayjs from 'dayjs'
	import { ref } from 'vue'
	import bizTool from '@/utils/bizTool'
	import { Modal } from 'ant-design-vue'
	import PassRejectForm from '@/views/flw/task/todoTask/passRejectForm.vue'
	import returnmaterialApi from '@/api/produce/returnmaterialApi'
	// 默认是关闭状态
	const visible = ref(false)
	const rejectLoading = ref(false)
	const passLoading = ref(false)
	const passRejectFormRef = ref()
	const formData = ref({})
	// 定义emit事件
	const emit = defineEmits({ successful: null })
	// 打开抽屉
	const onOpen = (record) => {
		formData.value = {}
		visible.value = true
		let params = { ...record }
		params.materialDate = dayjs(params.materialDate).format('YYYY-MM-DD HH:mm')
		formData.value = params
		loadDetail(record.id)
	}
	const passRejectFormOk = (value) => {
		let refuseReason = value.comment
		rejectLoading.value = true
		returnmaterialApi
			.approveRefuse({
				id: formData.value.id,
				refuseReason: refuseReason
			})
			.then(() => {
				visible.value = false
				emit('successful')
			})
			.catch(() => {})
			.finally(() => {
				rejectLoading.value = false
			})
	}

	const approval = () => {
		Modal.confirm({
			title: '提示信息',
			content: '是否执行审核通过操作？',
			maskClosable: false,
			okText: '确定',
			cancelText: '取消',
			onOk() {
				passLoading.value = true
				returnmaterialApi
					.approvePass({
						id: formData.value.id
					})
					.then(() => {
						visible.value = false
						emit('successful')
					})
					.catch(() => {})
					.finally(() => {
						passLoading.value = false
					})
			},
			onCancel() {}
		})
	}

	const approvalRejection = () => {
		passRejectFormRef.value.onOpen('REJECT', true)
	}
	const loadDetail = (id) => {
		returnmaterialApi
			.detail({
				id: id
			})
			.then((res) => {
				formData.value.returnMaterialDetailAddParamList = res.proReturnMaterialDetailList || []
				formData.value.reNum = totalOrderNum()
				formData.value.taxAmount = totalTax()
				formData.value.noTaxAmount = totalExcludingTaxTax()
			})
			.catch(() => {})
	}

	const totalExcludingTaxTax = () => {
		let orderList = formData.value.returnMaterialDetailAddParamList || []
		let amount = 0
		orderList.forEach((it) => {
			let noTaxPrice = it['noTaxPrice']
			if (noTaxPrice) {
				amount += parseFloat(noTaxPrice)
			}
		})
		return amount.toFixed(2).replace('.00', '')
	}
	const totalTax = () => {
		let orderList = formData.value.returnMaterialDetailAddParamList || []
		let amount = 0
		orderList.forEach((it) => {
			let taxPrice = it['taxPrice']
			if (taxPrice) {
				amount += parseFloat(taxPrice)
			}
		})
		return amount.toFixed(2).replace('.00', '')
	}

	const totalOrderNum = () => {
		let orderList = formData.value.returnMaterialDetailAddParamList || []
		let amount = 0
		orderList.forEach((it) => {
			let orderNum = it['takeDeliveryNum']
			if (orderNum) {
				amount += parseInt(orderNum)
			}
		})
		return amount
	}
	const goodsColumns = [
		{
			title: '序号',
			width: 80,
			dataIndex: 'index',
			align: 'center'
		},
		{
			title: '商品编号',
			width: 120,
			dataIndex: 'code',
			align: 'center',
			ellipsis: true
		},
		{
			title: '商品名称',
			dataIndex: 'name',
			width: 120,
			align: 'center',
			ellipsis: true
		},
		{
			title: '单位',
			dataIndex: 'unit',
			width: 120,
			align: 'center',
			ellipsis: true
		},
		{
			title: '规格型号',
			dataIndex: 'spec',
			width: 120,
			align: 'center',
			ellipsis: true
		},

		{
			title: '退料数量',
			dataIndex: 'takeDeliveryNum',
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

	// 关闭抽屉
	const onClose = () => {
		visible.value = false
	}

	// 调用这个函数将子组件的一些数据和方法暴露出去
	defineExpose({
		onOpen
	})
</script>

<style scoped :type="less">
	.childAddButton {
		margin-bottom: 12px;
		margin-top: 12px;
	}
</style>
