<script setup lang="ts">
import CElementTable from './common/CElementTable.vue'
import { ref, defineExpose, nextTick } from 'vue'
const dialogVisible = ref(false)
const CElementTableRef = ref<any>(null)

const initData = () => {
  dialogVisible.value = true
  nextTick(() => {
    CElementTableRef.value.init()
  })
  //CElementTableRef.value.init()
}
defineExpose({
  initData
})
</script>
<template>
  <el-dialog title="风险详情" v-model="dialogVisible" class="CDialog" :lock-scroll="false" width="80%">
    <CElementTable ref="CElementTableRef" />
  </el-dialog>
  
</template>

<style lang="scss">
.CDialog {
  background: #001a4c !important;
  color: #fff;
  overflow: hidden !important;
}
.el-dialog__title {
  color: #fff !important;
}
.el-dialog__headerbtn .el-dialog__close {
  color: #fff !important;
}
</style>
