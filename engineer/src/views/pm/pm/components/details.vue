<template>
    <a-form :model="form" name="basic" :label-col="{ span: 8 }" :wrapper-col="{ span: 16 }" autocomplete="off">
        <edit :disabled="true" :value="form"> </edit>
    </a-form>
</template>
<script setup>
import system from '@/components/Task/system.vue'
import edit from '@/views/flw/customform/pm/pm/components/edit.vue';
defineProps({
    data: {
        type: Object
    }
})
const form = ref({});
const show = (data) => {
    form.value = { ...data }
    console.log("form.value ", data)
}
defineExpose({
    show
});
</script>