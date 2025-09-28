<template>
    <a-card title="总交付文档" :bordered="false">
        <a-row :gutter="16">
            <a-col :span="16" class="h-20   ">
                <p>总交付文档：21 篇</p>
                <p>总预期文档：99 篇</p>
            </a-col>
            <a-col :span="8">
                <a-progress :width="80" type="circle" :percent="50" class="mr-5" />
            </a-col>
        </a-row>
    </a-card>
</template>

<script setup name="steps">
const props = defineProps({
    proId: {
        type: Number,
    },
})
const { proId } = toRefs(props)
const getStep = (pId) => {
    console.log("fatch proId", pId)
}
watch(proId, () => {
    getStep(proId.value);
});
</script>
<style scoped></style>
