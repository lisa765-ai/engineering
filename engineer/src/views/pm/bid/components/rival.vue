<template>
    <a-modal v-model:visible="visible" :closable="false" :width="900" :wrap-style="{ overflow: 'hidden' }" @ok="onClose">
        <a-form ref="searchFormRef" name="advanced_search" :model="searchFormState" class="ant-advanced-search-form">
            <a-row :gutter="24">

                <a-col :span="16">
                    <a-form-item name="name">
                        <a-input v-model:value="searchFormState.name" placeholder="请输入检索条件" />
                    </a-form-item>
                </a-col>

                <a-col :span="8" class="text-right">
                    <a-button type="primary" @click="refresh(true)">查询</a-button>
                </a-col>
            </a-row>
        </a-form>
        <s-table ref="tableRef"  tableLayout="fixed" :row-selection="{
            type: 'checkbox',
            selectedRowKeys: selectedRowKeys, onChange: onSelectChange
        }" :data="loadData" bordered :columns="columns" class="mb-2">
            <template #bodyCell="{ column, record, index }">
                <template v-if="column.key === 'index'">
                    {{ index + 1 }}
                </template>
                <template v-if="column.key === 'costUnitPrice'">
                    {{ Number(record.laborUnitPrice) + Number(record.unitPrice) }}
                </template>
                <template v-if="column.key === 'bidPrice'">
                    <a-input-number :precision="2" :min="0"   v-model:value="record.bidPrice"  ></a-input-number>
                </template>
                <template v-if="column.key === 'remark'">
                    <a-input v-model:value="record.remark" ></a-input>
                </template>
            </template>
        </s-table>
    </a-modal>
</template>
<script setup>
import Api from '@/api/pm/bid/index'
import { ref } from 'vue';
const tableRef = ref()

const visible = ref(false)
const show = (selectRows) => {
    console.log("show", selectRows)
    visible.value = true
}


const searchFormState = ref({})

const loadData = (parameter) => {
    searchFormState.value.current = parameter.current
    searchFormState.value.size = parameter.size
    return Api.competitorPage(searchFormState.value).then((res) => {
        const newRes = res.records.map(obj => {
            return { ...obj, quantities: 1, synUnitPrice:Number(obj.laborUnitPrice) + Number(obj.unitPrice) };
        });
        res.records = newRes
        return res
    })
}

const selectedRows = ref([])
const selectedRowKeys = ref([])
const onSelectChange = (keys, rows) => {
    selectedRows.value = rows;

    console.log('selectedRowKeys changed: ', selectedRows);
}

const emits = defineEmits(['onClose'])
const onClose = () => {
    visible.value = false;
    emits('onClose', selectedRows.value)
};
defineExpose({
    show
});
const refresh = () => {
    tableRef.value.refresh(true)
}
const columns = [
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',

    },
    {
        title: '公司名称',
        dataIndex: 'company',
        key: 'company',
    },
    {
        title: '公司法人',
        dataIndex: 'legalPerson',
        key: 'legalPerson',
        width: 140,
    },
    // {
    //     title: '竞争对手',
    //     dataIndex: 'compertiter',
    //     key: 'compertiter',
    // },
   
    {
        title: '投标报价',
        dataIndex: 'bidPrice',
        key: 'bidPrice',
    },
    {
        title: '备注',
        dataIndex: 'remark',
        key: 'remark',
    },
]

</script>