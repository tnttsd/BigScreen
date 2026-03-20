<template>
  <el-form :inline="true" :model="formInline" class="demo-form-inline">
    <!-- <div style="width: 100%; margin: 0 0 0px 0;">
      <el-button-group class="ml-4">
        <el-button type="primary">显示全部项目</el-button>
        <el-button type="default">显示项目基线</el-button>
        <el-button type="default">隐藏项目基线</el-button>
      </el-button-group>
    </div> -->
    <el-form-item>
      <el-select v-model="formInline.region" placeholder="部门" clearable style="width: 200px">
        <el-option label="Zone one" value="部门" />
        <el-option label="Zone two" value="部门" />
      </el-select>
    </el-form-item>
    <el-form-item>
      <el-select v-model="formInline.region" placeholder="发送途径" clearable style="width: 200px">
        <el-option label="Zone one" value="发送途径" />
        <el-option label="Zone two" value="发送途径" />
      </el-select>
    </el-form-item>
    <el-form-item>
      <el-select v-model="formInline.date" placeholder="发送对象" clearable style="width: 200px">
        <el-option label="Zone one" value="发送对象" />
        <el-option label="Zone two" value="发送对象" />
      </el-select>
    </el-form-item>
    <el-form-item>
      <el-select v-model="formInline.user" placeholder="发送内容" clearable style="width: 200px">
        <el-option label="Zone one" value="发送内容" />
        <el-option label="Zone two" value="发送内容" />
      </el-select>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="onSubmit">查询</el-button>
    </el-form-item>
  </el-form>
  <el-table :data="tableData" style="width: 100%; height: 550px; background: none">
    <el-table-column prop="mock1" label="发生时间" />
    <el-table-column prop="name" label="显示名" />
    <el-table-column prop="date" label="MAC地址" />
    <el-table-column prop="date" label="文件来源" />
    <el-table-column prop="mock3" label="文件名" />
    <el-table-column prop="mock4" label="文件路径" />
    <el-table-column prop="mock5" label="文件大小" />
    <el-table-column prop="mock6" label="通路" />
    <el-table-column prop="mock7" label="接收对象" />
    <el-table-column prop="mock8" label="用户行为" />
    <el-table-column prop="mock9" label="文件类型" />
  </el-table>
  <el-pagination
      v-model:page-size="pageSize"
      :page-sizes="[50, 200, 300, 400]"
      size="default"
      :background="background"
      layout="total, sizes, prev, pager, next, jumper"
      :total="400"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      class="pagination"
    />
</template>
<script lang="ts" setup>
import { ref, reactive, defineExpose, onMounted, onBeforeUnmount } from 'vue'
const tableData = ref<any[]>([])
const formInline = reactive({
  user: '',
  region: '',
  date: ''
})
const pageSize = ref(50)
const background = ref(false)

const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
}
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
}
const init = () => {
  const tableDataValue = [
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已定义',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'Administrator',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-02',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '正在进行',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'chuneng-123',
      mock7: 'KICKOFF',
      mock8: '当前计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已暂停',
      mock4: '延期',
      mock5: '计划',
      mock6: '变频账户',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '计划完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已定义',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'Administrator',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-02',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '正在进行',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'chuneng-123',
      mock7: 'KICKOFF',
      mock8: '当前计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已暂停',
      mock4: '延期',
      mock5: '计划',
      mock6: '变频账户',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '计划完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已定义',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'Administrator',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-02',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '正在进行',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'chuneng-123',
      mock7: 'KICKOFF',
      mock8: '当前计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已暂停',
      mock4: '延期',
      mock5: '计划',
      mock6: '变频账户',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '计划完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已定义',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'Administrator',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-02',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '正在进行',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'chuneng-123',
      mock7: 'KICKOFF',
      mock8: '当前计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已暂停',
      mock4: '延期',
      mock5: '计划',
      mock6: '变频账户',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '计划完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已定义',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'Administrator',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-02',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '正在进行',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'chuneng-123',
      mock7: 'KICKOFF',
      mock8: '当前计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已暂停',
      mock4: '延期',
      mock5: '计划',
      mock6: '变频账户',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '计划完成'
    },
    {
      date: '2016-05-03',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '已定义',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'Administrator',
      mock7: '外部人员',
      mock8: '最新计划',
      mock9: '实际完成'
    },
    {
      date: '2016-05-02',
      name: 'Tom',
      mock1: '2016-05-03',
      mock2: 'No',
      mock3: '正在进行',
      mock4: '未运行',
      mock5: '计划',
      mock6: 'chuneng-123',
      mock7: 'KICKOFF',
      mock8: '当前计划',
      mock9: '实际完成'
    }
  ]
  tableData.value = tableDataValue
}
defineExpose({
  init
})
const onSubmit = () => {
  console.log('submit!')
}
onMounted(() => {
  
})
onBeforeUnmount(() => {})
</script>
<style>
.el-table tr,
.el-table th.el-table__cell {
  background-color: rgba(255, 255, 255, 0.1) !important;
  color: #fff;
}
.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell {
  background-color: rgba(255, 255, 255, 0.1) !important;
  color: #fff;
}
.el-button--primary {
  background: rgba(255, 255, 255, 0.2) !important;
  border-color: rgba(255, 255, 255, 0.2) !important;
}
.pagination {
  float: right;
  margin: 20px 0;
}
.el-pagination__sizes, .el-pagination__total, .el-pagination__jump {
  color: #fff !important;
}
</style>
