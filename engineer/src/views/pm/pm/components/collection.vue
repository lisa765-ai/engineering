 

<template>
    <s-table ref="tableRef"  :data="loadData"  :scroll="{ x: 1200, }"  :columns="columns" :pagination="false" class="mb-2">
        <template #bodyCell="{ column, record, index }">
            <template v-if="column.key === 'index'">
                {{ index + 1 }}
            </template>
        </template>
    </s-table>
</template>

<script setup name="invitebid">
import api from '@/api/pm/cost/realcost'
const props = defineProps({
    proId: {
        type: String,
    },
})
const { proId } = toRefs(props)

const columns = [
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',
    },
 
    {
        title: '记录编号',
        dataIndex: 'code',
        key: 'code',
    },
    
    {
        title: '项目名称',
        dataIndex: 'name',
        key: 'name',
    },
    {
        title: '甲方名称',
        dataIndex: 'nameofA',
        key: 'nameofA',
    },
    {
        title: '回款日期',
        dataIndex: 'collectionDate',
        key: 'collectionDate',
    },
    {
        title: '回款类型',
        dataIndex: 'type',
        key: 'type',
    },
    {
        title: '回款金额',
        dataIndex: 'money',
        key: 'money',
    },

    {
        title: '登记人',
        dataIndex: 'registrant',
        key: 'registrant',
    },
    {
        title: '登记部门',
        dataIndex: 'registrationDepartment',
        key: 'registrationDepartment',
    },
    {
        title: '操作时间',
        dataIndex: 'operationTime',
        key: 'operationTime',
    },
]
const tableRef = ref()
const loadData = (parameter) => {
    const searchFormState = ref({
        proId: proId
    })
    searchFormState.value.current = parameter.current
    searchFormState.value.size = parameter.size
    return api.page(searchFormState.value).then((res) => {
        return res
    })
}


watch(
    () => props.proId,
    (newVal, oldVal) => {
        if (newVal) {
            nextTick(() => {
                tableRef.value.refresh(true)
            })
        }
    },
    { deep: true, immediate: true }
)
</script>
