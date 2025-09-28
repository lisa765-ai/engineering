 

<template>
    <s-table ref="tableRef" :data="loadData"  :scroll="{ x: 1200, }"  :columns="columns" :pagination="false" class="mb-2">
        <template #bodyCell="{ column, record, index }">
            <template v-if="column.key === 'index'">
                {{ index + 1 }}
            </template>
        </template>
    </s-table>
</template>

<script setup name="invitebid">
import api from '@/api/pm/cost/visa'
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
        width: 80,
        align: "center",
    },
  
    {
        title: '项目编号',
        dataIndex: 'proCode',
        key: 'proCode',
        width: 160,
        align: "center",
    },
    {
        title: '项目名称',
        dataIndex: 'proName',
        key: 'proName',
        width: 160,
        align: "center",
    },
    {
        title: '签证事由',
        dataIndex: 'item',
        key: 'item',
        width: 160,
        align: "center",
    },

    {
        title: '签证内容',
        dataIndex: 'content',
        key: 'content',
        width: 160,
        align: "center",
    },
    {
        title: '操作人',
        dataIndex: 'createUserName',
        key: 'createUserName',
        width: 160,
        align: "center",
    },
    {
        title: '操作时间',
        dataIndex: 'createTime',
        key: 'createTime',
        width: 160,
        align: "center",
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
