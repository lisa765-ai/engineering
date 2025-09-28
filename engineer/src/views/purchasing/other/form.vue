<template>
	<div>
		<xn-form-container
			:title="formData.id ? '编辑' : '新增'"
			:width="1000"
			:visible="visible"
			:destroy-on-close="true"
			@close="onClose"
		>
			<a-form
				:wrapper-col="{ span: 16 }"
				:label-col="{ span: 8 }"
				autocomplete="off"
				labelAlign="right"
				ref="formRef"
				:model="formData"
				:rules="formRules"
			>
				<a-row>
					<a-col :span="12">
						<a-form-item label="项目" name="proId">
							<xn-page-selector
								ref="proinfoRef"
								:field-names="{ label: 'name', value: 'id' }"
								:page-function="(param) => proinfo.proinfopage(param)"
								v-model:value="formData.proId"
								placeholder="请选择项目"
							>
							</xn-page-selector>
						</a-form-item>
					</a-col>
					<a-col :span="12">
						<a-form-item label="选择仓库" name="warehouseId">
							<xn-page-selector
								ref="warehouseRef"
								:field-names="{ label: 'warehouseName', value: 'id' }"
								:page-function="(param) => storeCenterApi.getPage(param)"
								v-model:value="formData.warehouseId"
								placeholder="请选择仓库"
							>
							</xn-page-selector>
						</a-form-item>
					</a-col>
				</a-row>
				<a-row>
					<a-col :span="12">
						<a-form-item label="实际到货日期" name="actualDate">
							<a-date-picker :getCalendarContainer="trigger => trigger.parentNode" format="YYYY-MM-DD" style="width: 100%" v-model:value="formData.actualDate" />
						</a-form-item>
					</a-col>
					<a-col :span="12">
						<a-form-item label="备注" name="remark">
							<a-input v-model:value="formData.remark" placeholder="请输入备注" allow-clear />
						</a-form-item>
					</a-col>
				</a-row>
				<a-row>
					<a-col :span="24">
						<a-row>
							<a-button type="primary" class="childAddButton" @click="addProduct()">
								<PlusOutlined />
								新增
							</a-button>
							<a-popconfirm title="是否删除?" @confirm="removeGoods()">
								<a-button style="margin-left: 12px" type="remove" danger>
									<LineOutlined />
									删除
								</a-button>
							</a-popconfirm>
						</a-row>
						<a-table
							:row-selection="options.rowSelection"
							:pagination="false"
							:columns="goodsColumns"
							:data-source="formData.warehousingDetailList"
							:scroll="{ x: 1000 }"
						>
							<template #bodyCell="{ index, record, column }">
								<template v-if="column.dataIndex === 'index'">
									<span>{{ index + 1 }}</span>
								</template>

								<template v-if="column.dataIndex === 'orderPrice'">
									<a-input
										@input="priceChange(record)"
										:style="{ width: column.width }"
										v-model:value="record.orderPrice"
									/>
								</template>

								<template v-if="column.dataIndex === 'orderNum'">
									<a-input
										@input="orderNumChange(record)"
										:style="{ width: column.width }"
										v-model:value="record.orderNum"
									/>
								</template>
								<template v-if="column.dataIndex === 'takeDeliveryNum'">
									<a-input
										@input="takeDeliveryNumChange(record)"
										:style="{ width: column.width }"
										v-model:value="record.takeDeliveryNum"
									/>
								</template>

								<template v-if="column.dataIndex === 'taxRate'">
									<a-input
										@input="orderTaxRateChange(record)"
										:style="{ width: column.width }"
										v-model:value="record.taxRate"
									/>
								</template>

								<template v-if="column.dataIndex === 'taxPrice'">
									<a-input
										@input="taxChange(record)"
										:style="{ width: column.width }"
										v-model:value="record.taxPrice"
									/>
								</template>

								<template v-if="column.dataIndex === 'noTaxPrice'">
									<a-input
										@input="excludingTaxChange(record)"
										:style="{ width: column.width }"
										v-model:value="record.noTaxPrice"
									/>
								</template>

								<template v-if="column.dataIndex === 'remark'">
									<a-input :style="{ width: column.width }" v-model:value="record.remark" />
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
							<span>采购数量:</span>
						</div>
						<a-input style="width: 50%; border-radius: 5px" disabled placeholder="0" v-model:value="waresNum" />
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
			</a-form>


		</xn-form-container>
		<productSelector
			:data-provider="getOrderDetailList"
			:columns="selectorColumns"
			@onProductChange="onProductChange"
			ref="productsRef"
		/>
	</div>
</template>

<script setup name="warehousingForm">
	import { required } from '@/utils/formRules'
	import proinfo from '@/api/pm/pm/index'
	import productSelector from '@/components/Selector/productSelector.vue'
	import storeCenterApi from '@/api/base_data/storeCenterApi'
	import { message } from 'ant-design-vue'
	import { toRaw } from 'vue'
	import dayjs from 'dayjs'
	import warehousingApi from '@/api/purchasing/warehousing/warehousingApi'
	import xnPageSelector from '@/components/XnPageSelect/index.vue'
	import promaterialApi from '@/api/base_data/promaterialApi'
	// 定义emit事件
	//PROCUREMENT_PARTNERS
	const emit = defineEmits({ successful: null })
	// 默认是关闭状态
	const visible = ref(false)
	const productsRef = ref()
	const formRef = ref()
	const proinfoRef = ref()
	const warehouseRef = ref()
	// 表单数据，也就是默认给一些数据
	const formData = ref({})
	const submitLoading = ref(false)
	const waresNum = ref(0)
	const taxAmount = ref(0)
	const noTaxAmount = ref(0)

	// 打开抽屉
	const onOpen = (record) => {
		visible.value = true
		formData.value = {}
		if (record) {
			let params = { ...record }
			waresNum.value = params.waresNum
			noTaxAmount.value = params.noTaxAmount
			taxAmount.value = params.taxAmount
			params['actualDate'] = ref(dayjs(params.actualDate))
			formData.value = params
			loadDetail(params)
		} else {
			formData.value.actualDate = ref(dayjs())
		}

		nextTick(() => {
			warehouseRef.value.onPage({})
			proinfoRef.value.onPage({})
		})
	}

	const loadDetail = (record) => {
		warehousingApi
			.detail({
				id: record.id
			})
			.then((res) => {
				let detailList = res.warehousingDetailList || []
				detailList.forEach((it) => {
					it['key'] = it['materialId']
					it['brand'] = it['proMaterial']['brand']
					it['name'] = it['proMaterial']['name']
					it['unit'] = it['proMaterial']['unit']
					it['code'] = it['proMaterial']['code']
					it['spec'] = it['proMaterial']['spec']
				})
				formData.value.warehousingDetailList = detailList
			})
			.catch(() => {})
	}

	const options = {
		rowSelection: {
			onChange: (selectedRowKey, selectedRows) => {
				selectedRowKeys.value = selectedRowKey
			}
		}
	}

	const selectedRowKeys = ref([])

	const formatPrice = (text) => {
		let value = text.match(/^\d*(\.?\d{0,2})/g)[0] || null
		if (isNaN(value)) {
			return ''
		}
		return value
	}
	const priceChange = (record) => {
		record.orderPrice = formatPrice(record.orderPrice)
	}

	const taxChange = (record) => {
		record.taxPrice = formatPrice(record.taxPrice)
		taxAmount.value = totalTax()
	}

	const orderTaxRateChange = (record) => {
		let value = parseInt(record.taxRate.replace(/[^\d]+/g, ''))
		if (isNaN(value)) {
			record.taxRate = ''
		} else {
			record.taxRate = value
		}
	}

	const excludingTaxChange = (record) => {
		record.noTaxPrice = formatPrice(record.noTaxPrice)
		noTaxAmount.value = totalExcludingTaxTax()
	}

	const orderNumChange = (record) => {
		let value = parseInt(record.orderNum.replace(/[^\d]+/g, ''))
		if (isNaN(value)) {
			record.orderNum = ''
		} else {
			record.orderNum = value
			let takeDeliveryNum = parseInt(record.takeDeliveryNum)
			if (isNaN(takeDeliveryNum)) {
				record.receiveNum = '0'
			} else {
				if (takeDeliveryNum > value) {
					record.takeDeliveryNum = value
				}
				changeReNumber(record)
			}
		}
		waresNum.value = totalOrderNum()
	}

	const takeDeliveryNumChange = (record) => {
		let value = parseInt(record.takeDeliveryNum.replace(/[^\d]+/g, ''))
		if (isNaN(value)) {
			record.takeDeliveryNum = ''
		} else {
			let orderNum = parseInt(record.orderNum)
			if (!isNaN(orderNum)) {
				record.takeDeliveryNum = Math.min(orderNum, value)
				changeReNumber(record)
			} else {
				record.receiveNum = '0'
			}
		}
	}

	const changeReNumber = (record) => {
		let orderNum = parseInt(record.orderNum)
		let takeDeliveryNum = parseInt(record.takeDeliveryNum)
		if (isNaN(orderNum) || isNaN(takeDeliveryNum)) {
			record.receiveNum = '0'
		} else {
			record.receiveNum = orderNum - takeDeliveryNum
		}
	}

	const totalExcludingTaxTax = () => {
		let orderList = formData.value.warehousingDetailList || []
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
		let orderList = formData.value.warehousingDetailList || []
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
		let orderList = formData.value.warehousingDetailList || []
		let amount = 0
		orderList.forEach((it) => {
			let orderNum = it['orderNum']
			if (orderNum) {
				amount += parseInt(orderNum)
			}
		})
		return amount
	}

	const onProductChange = (items) => {
		let warehousingDetailList = formData.value.warehousingDetailList || []
		items.forEach((it) => {
			if (!it['receiveNum']) {
				it['receiveNum'] = 0
			}
			let find = warehousingDetailList.find((item) => {
				return item['id'] == it['id']
			})
			if (find) {
				it = Object.assign(it, find)
			}
		})
		formData.value.warehousingDetailList = items
		waresNum.value = totalOrderNum()
	}

	const selectorColumns = [
		{
			title: '序号',
			dataIndex: 'index',
			ellipsis: true,
			width: 80,
			align: 'center'
		},
		{
			title: '商品编号',
			width: 100,
			dataIndex: 'code',
			align: 'center',
			ellipsis: true
		},
		{
			title: '商品名称',
			width: 120,
			dataIndex: 'name',
			align: 'center',
			ellipsis: true
		},
		{
			title: '单位',
			width: 100,
			dataIndex: 'unit',
			align: 'center',
			ellipsis: true
		},
		{
			title: '规格',
			width: 100,
			dataIndex: 'spec',
			align: 'center',
			ellipsis: true
		},
		{
			title: '商品单价',
			width: 100,
			dataIndex: 'unitPrice',
			align: 'center',
			ellipsis: true
		}
	]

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
			title: '规格',
			dataIndex: 'spec',
			width: 120,
			align: 'center',
			ellipsis: true
		},
		{
			title: '采购价格',
			dataIndex: 'orderPrice',
			width: 120,
			align: 'center',
			ellipsis: true
		},
		{
			title: '税率',
			dataIndex: 'taxRate',
			width: 120,
			align: 'center',
			ellipsis: true
		},

		{
			title: '采购数量',
			dataIndex: 'orderNum',
			width: 120,
			align: 'center'
		},
		{
			title: '剩余收货数量',
			dataIndex: 'receiveNum',
			width: 120,
			align: 'center'
		},
		{
			title: '收货数量',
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

	// 默认要校验的
	const formRules = {
		proId: [required('请选择项目')],
		warehouseId: [required('请选择仓库')],
		actualDate: [required('请选择预计到货日期')]
	}

	const removeGoods = () => {
		let datas = formData.value.warehousingDetailList || []
		selectedRowKeys.value.forEach((element) => {
			let index = datas.findIndex((it) => {
				console.log(element, it)
				return it['id'] == element
			})
			if (index >= 0) {
				datas.splice(index, 1)
			}
		})
		selectedRowKeys.value = []
		waresNum.value = totalOrderNum()
		taxAmount.value = totalTax()
		noTaxAmount.value = totalExcludingTaxTax()
	}

	const addProduct = () => {
		if (!formData.value.warehousingDetailList) {
			formData.value.warehousingDetailList = []
		}
		// formData.value.warehousingDetailList.forEach((it) => {
		// 	it['key'] = it['id']
		// })
		productsRef.value.showDialog(formData.value.warehousingDetailList)
	}
	// 验证并提交数据
	const onSubmit = () => {
		formRef.value
			.validate()
			.then(() => {
				let orderList = toRaw(formData.value.warehousingDetailList) || []
				if (orderList.length <= 0) {
					message.error('请添加商品')
					return
				}
				let itemRules = [
					{
						field: 'orderPrice',
						error: '采购价格不能为空!'
					},
					{
						field: 'orderNum',
						error: '采购数量不能为空!'
					},
					{
						field: 'takeDeliveryNum',
						error: '收货数量不能为空!'
					}
				]
				let msg = null
				for (let i = 0; i < orderList.length; i++) {
					for (let rule of itemRules) {
						let item = orderList[i]
						let itemValue = item[rule['field']]
						if (!itemValue) {
							msg = `第${i + 1}行${rule['error']}`
							break
						}
					}
				}

				if (msg) {
					message.error(msg)
					return
				}
				submitLoading.value = true
				let params = { ...formData.value }
				warehousingApi
					.addOrEdit(
						Object.assign(params, {
							actualDate: params.actualDate.format('YYYY-MM-DD HH:mm:ss'),
							noTaxAmount: noTaxAmount.value,
							taxAmount: taxAmount.value,
							waresNum: waresNum.value
						})
					)
					.then(() => {
						visible.value = false
						emit('successful')
					})
					.catch(() => {})
					.finally(() => {
						submitLoading.value = false
					})
			})
			.catch(() => {})
	}
	// 调用这个函数将子组件的一些数据和方法暴露出去
	defineExpose({
		onOpen
	})

	const getOrderDetailList = (parameter) => {
		return promaterialApi
			.getPage(parameter)
			.then((res) => {
				res.records.forEach((it) => {
					it['key'] = it['id']
					it['materialId'] = it['id']
					it['remark'] = ''
				})
				return res
			})
			.catch(() => {})
	}
</script>

<style scoped :type="less">
	.childAddButton {
		margin-bottom: 10px;
	}
</style>
