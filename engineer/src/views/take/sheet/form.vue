<template>
	<xn-form-container
		:title="formData.id ? '编辑' : '新增'"
		width="1000"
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
					<a-form-item label="盘点仓库" name="warehouseId">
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
				<a-col :span="12">
					<a-form-item label="盘点类别" name="type">
						<a-select :getPopupContainer="trigger => trigger.parentNode" v-model:value="formData.type" placeholder="请选择盘点类别">
							<a-select-option value="全场盘点">全场盘点 </a-select-option>
							<a-select-option value="单品盘点">单品盘点 </a-select-option>
						</a-select>
					</a-form-item>
				</a-col>
			</a-row>
			<a-row>
				<a-col :span="12">
					<a-form-item label="备注">
						<a-textarea
							:autosize="{ minRows: 2, maxRows: 2 }"
							v-model:value="formData.remark"
							placeholder="请输入备注"
						/>
					</a-form-item>
				</a-col>
			</a-row>
			<a-row>
				<a-col :span="24">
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

					<a-table
						:row-selection="options.rowSelection"
						:pagination="false"
						:columns="goodsColumns"
						:data-source="formData.proWaresSheetDetailList"
						:scroll="{ x: 700 }"
					>
						<template #bodyCell="{ column, record }">
							<template v-if="column.dataIndex === 'remark'">
								<div class="editable-cell">
									<a-input v-model:value="record.remark" />
								</div>
							</template>
							<template v-if="column.dataIndex === 'checkNum'">
								<div class="editable-cell">
									<a-input v-model:value="record.checkNum" />
								</div>
							</template>
							<template v-if="column.dataIndex === 'checkNumChange'">
								<div class="editable-cell">
									<a-input v-model:value="record.checkNumChange" />
								</div>
							</template>
							<template v-if="column.dataIndex === 'checkDifference'">
								<div class="editable-cell">
									<a-input v-model:value="record.checkDifference" />
								</div>
							</template>
						</template>
					</a-table>
				</a-col>
			</a-row>
		</a-form>
		<template #footer>
			<a-button type="primary" @click="onSubmit" :loading="submitLoading">提交</a-button>
		</template>
	</xn-form-container>

	<productSelector
		:data-provider="getStockTransGoodsList"
		:columns="selectorColumns"
		@onProductChange="onSelectProductChange"
		ref="productsRef"
	/>
</template>

<script setup name="takeSheetForm">
	import { required } from '@/utils/formRules'
	import { message } from 'ant-design-vue'
	import storeCenterApi from '@/api/base_data/storeCenterApi'
	import stockTakingApi from '@/api/warehouse/stockTakingApi'
	import warehouseApi from '@/api/warehouse/warehouseApi'
	import productSelector from '@/components/Selector/productSelector.vue'
	import xnPageSelector from '@/components/XnPageSelect/index.vue'
	import bizTool from '@/utils/bizTool'
	// 定义emit事件
	//PROCUREMENT_PARTNERS
	const emit = defineEmits({ successful: null })
	// 默认是关闭状态
	const visible = ref(false)
	const formRef = ref()
	const warehouseRef = ref()
	const productsRef = ref()
	const formData = ref({})
	const submitLoading = ref(false)
	// 打开抽屉
	const onOpen = (record) => {
		formData.value = {}
		visible.value = true
		if (record) {
			formData.value = { ...record }
			loadDetail(record)
		}
		nextTick(() => {
			warehouseRef.value.onPage({})
		})
	}

	const options = {
		rowSelection: {
			onChange: (selectedRowKey, selectedRows) => {
				selectedRowKeys.value = selectedRowKey
			}
		}
	}
	const selectedRowKeys = ref([])

	const removeGoods = () => {
		let datas = formData.value.proWaresSheetDetailList
		selectedRowKeys.value.forEach((element) => {
			let index = datas.findIndex((it) => {
				return it['key'] == element
			})
			if (index >= 0) {
				datas.splice(index, 1)
			}
		})
		selectedRowKeys.value = []
	}

	const addProduct = () => {
		if (!formData.value.warehouseId) {
			message.error('请选择盘点仓库')
		} else {
			productsRef.value.showDialog(formData.value.proWaresSheetDetailList)
		}
	}

	const onSelectProductChange = (items) => {
		items.forEach((it) => {
			let find = (formData.value.proWaresSheetDetailList || []).find((element) => {
				return element['key'] == it['key']
			})
			if (find) {
				it['checkNum'] = find['checkNum']
				it['checkNumChange'] = find['checkNumChange']
				it['checkDifference'] = find['checkDifference']
			}
		})
		formData.value.proWaresSheetDetailList = [].concat(items)
	}

	const loadDetail = (record) => {
		stockTakingApi
			.detail({
				id: record.id
			})
			.then((res) => {
				formData.value.proWaresSheetDetailList = res.proWaresSheetDetailList.map((it) => {
					if (it.proMaterial) {
						it['category'] = '物料'
						it['materialName'] = it['proMaterial'].name
						it['code'] = it['proMaterial']['code']
						it['waresPrice'] = it['proMaterial'].unitPrice
						it['unit'] = it['proMaterial'].unit
						it['spec'] = it['proMaterial'].spec
						it['key'] = it['materialId']
						it['unitPrice'] = it['materialId'].unitPrice
					} else {
						it['key'] = it['productId']
						it['category'] = '产品'
						it['productNo'] = it['productCode']
						it['product'] = it['productName']
					}
					return it
				})
			})
			.catch(() => {})
	}

	const getStockTransGoodsList = (parameter) => {
		return warehouseApi
			.warehousenumPage(
				Object.assign(parameter, {
					warehouseId: formData.value.warehouseId
				})
			)
			.then((data) => {
				data.records.forEach((it) => {
					let key
					if (it.category == bizTool.productName) {
						key = it['id']
						it['productId'] = it['id']
					} else {
						key = it['materialId']
						it['id'] = it['materialId']
					}
					it['key'] = key
					it['remark'] = ''
				})
				return data
			})
			.catch(() => {})
	}

	// 关闭抽屉
	const onClose = () => {
		visible.value = false
	}

	// 默认要校验的
	const formRules = {
		warehouseId: [required('请选择仓库')],
		type: [required('请选择盘点类别')]
	}

	// 验证并提交数据
	const onSubmit = () => {
		let msg = null
		let detailList = formData.value.proWaresSheetDetailList
		if (!detailList || detailList.length <= 0) {
			message.error('请选择商品')
			return
		}
		for (let [index, item] of formData.value.proWaresSheetDetailList.entries()) {
			let count = item['checkNum']
			if (!count || count.length <= 0) {
				msg = `第${index + 1}行盘点数量不能为空!`
				break
			}
			let reg = /^[0-9]*$/
			if (!reg.test(count)) {
				msg = `填写内容必须是纯数字`
				break
			}
			if (parseInt(count) <= 0) {
				msg = `第${index + 1}行盘点数量不能小于0!`
				break
			}
		}
		if (msg) {
			message.error(msg)
			return
		}

		formRef.value
			.validate()
			.then(() => {
				let params = { ...formData.value }
				submitLoading.value = true
				let detailList  = params.proWaresSheetDetailList.map((it) => {
					return {
						materialId: it['materialId'],
						productId: it['productId'],
						waresNum: it['waresNum'],
						checkNumChange: it['checkNumChange'],
						checkDifference: it['checkDifference'],
						checkNum: it['checkNum'],
						remark: it['remark']
					}
				})
				if(params.id){
					params.waresSheetDetailEditParamList = detailList
					params.proWaresSheetDetailList = null
				}else{
					params.proWaresSheetDetailList = detailList
				}

				stockTakingApi
					.addOrEdit(params.id ? 'edit' : 'add', params)
					.then(() => {
						visible.value = false
						emit('successful')
					})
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

	const selectorColumns = [
		{
			title: '序号',
			dataIndex: 'index',
			ellipsis: true,
			width: '50px',
			align: 'center'
		},
		{
			title: '分类',
			width: 100,
			dataIndex: 'category',
			align: 'center',
			ellipsis: true
		},

		{
			title: '编号',
			width: 100,
			dataIndex: 'code',
			align: 'center',
			ellipsis: true,
			customRender: ({ record }) => {
				return record.category == bizTool.productName ? record.productNo : record.code
			}
		},
		{
			title: '名称',
			width: 100,
			dataIndex: 'materialName',
			align: 'center',
			ellipsis: true,
			customRender: ({ record }) => {
				return record.category == bizTool.productName ? record.product : record.materialName
			}
		},

		{
			title: '单位',
			width: 100,
			dataIndex: 'unit',
			align: 'center',
			ellipsis: true,
			customRender: ({ record }) => {
				return record.category == bizTool.productName ? record.productUnit : record.unit
			}
		},
		{
			title: '型号',
			width: 100,
			dataIndex: 'spec',
			align: 'center',
			ellipsis: true,
			customRender: ({ record }) => {
				return record.category == bizTool.productName ? record.productSpec : record.spec
			}
		},
		{
			title: '库存数量',
			width: 100,
			dataIndex: 'waresNum',
			align: 'center'
		}
	]

	const goodsColumns = [
		{
			title: '分类',
			width: 100,
			dataIndex: 'category',
			align: 'center',
			ellipsis: true
		},
		{
			title: '编号',
			width: 100,
			dataIndex: 'code',
			align: 'center',
			ellipsis: true,
			customRender: ({ record }) => {
				return record.category == bizTool.productName ? record.productNo : record.code
			}
		},
		{
			title: '名称',
			width: 100,
			dataIndex: 'materialName',
			align: 'center',
			ellipsis: true,
			customRender: ({ record }) => {
				return record.category == bizTool.productName ? record.product : record.materialName
			}
		},

		{
			title: '单位',
			width: 100,
			dataIndex: 'unit',
			align: 'center',
			ellipsis: true,
			customRender: ({ record }) => {
				return record.category == bizTool.productName ? record.productUnit : record.unit
			}
		},
		{
			title: '型号',
			width: 100,
			dataIndex: 'spec',
			align: 'center',
			ellipsis: true,
			customRender: ({ record }) => {
				return record.category == bizTool.productName ? record.productSpec : record.spec
			}
		},
		{
			title: '库存数量',
			width: 100,
			dataIndex: 'waresNum',
			align: 'center',
			ellipsis: true
		},
		{
			title: '盘点数量',
			width: 100,
			dataIndex: 'checkNum',
			align: 'center'
		},
		{
			title: '修改后盘点数量',
			width: 150,
			dataIndex: 'checkNumChange',
			align: 'center'
		},
		{
			title: '盘点差异数量',
			width: 150,
			dataIndex: 'checkDifference',
			align: 'center'
		},
		{
			title: '备注',
			width: 130,
			dataIndex: 'remark',
			align: 'center'
		}
	]
</script>

<style scoped :type="less">
	.childAddButton {
		margin-bottom: 10px;
	}
</style>
