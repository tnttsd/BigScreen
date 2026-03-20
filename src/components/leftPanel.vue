<!-- 左侧数据面板 -->
<template>
  <div class="left-panel">
    <!-- 项目状态 -->
    <rankingOfScenicSpots />
    <!-- 游客年龄分布 -->
    <ageDistribution />
    <!-- 年度接待游客比 -->
    <!-- <receptionOfTourists /> -->
  </div>
</template>

<script setup lang="ts">
import rankingOfScenicSpots from './leftPanel/rankingOfScenicSpots.vue'
import ageDistribution from './leftPanel/ageDistribution.vue'
</script>

<style lang="scss" scoped>
.left-panel {
  position: absolute;
  width: 600px;
  height: 100%;
  left: 0;
  top: 0;
  display: grid;
  gap: 24px;
  padding: 111px 0 34px 16px;
  box-sizing: border-box;
  grid-template-columns: 1fr;
  grid-template-rows: repeat(2, 1fr);
}
</style>
