<!-- 景点人流排名 -->
<template>
  <CPanel>
    <template #header>发送对象</template>
    <template #content>
      <CEcharts :option="option" />
    </template>
  </CPanel>
</template>

<script setup lang="ts">
import CEcharts from '@/components/common/CEcharts.vue'
import CPanel from '@/components/common/CPanel.vue'
import { onMounted, ref } from 'vue'
const option = ref<any>({})
const createEchartLine = () => {
  const data = [
  {
    name: '内部系统',
    value: 70,
    color: 'rgb(92, 203, 255)'
  },
  {
    name: '内部人员',
    value: 68,
    color: 'rgb(255, 168, 50)'
  },
  {
    name: '外部系统',
    value: 48,
    color: 'rgb(106, 231, 145)'
  },
  {
    name: '外部人员',
    value: 40,
    color: 'rgb(151, 95, 255)'
  }
];
  return {
    series: [
    {
      type: 'pie',
      itemStyle: {
        color: function(params: any) {
          return params.data.color;
        },
        borderRadius: 10,
        borderColor: 'none',
        borderWidth: 6
      },
      radius: ['45%', '70%'],
      center: ['50%', '50%'],
      data: data,
      label: {
        formatter: (params: any) => `${params.name}：${params.value}`,
        position: 'outer',
        alignTo: 'none',
        bleedMargin: 5,
        textStyle: {
          fontSize: 15, // 设置字体大小
          color: '#fff' // 新增文字颜色配置
        },
      },
      left: 0,
      right: '0%',
      top: 0,
      bottom: 0
    }
  ]
}
}
onMounted(() => {
  option.value = createEchartLine()
})
</script>
<style lang="scss" scoped>
.list {
  max-height: 200px;
  outline: none;
  overflow: hidden;
  &__item {
    position: relative;
    width: 100%;
    height: 40px;
    display: flex;
    align-items: center;
    gap: 28px;
    padding: 0 12px 0 24px;
    box-sizing: border-box;
    font-size: 14px;
    &:nth-of-type(even) {
      background: linear-gradient(90deg, rgba(92, 109, 152, 0.8), rgba(92, 109, 152, 0));
    }
    .item__index {
      width: 30px;
      color: rgba(244, 168, 65, 1);
    }
    .item__label {
      width: 100px;
      height: 100%;
      line-height: 40px;
      overflow: hidden;
      color: rgba(201, 211, 234, 1);
    }
    .progress {
      position: relative;
      width: 156px;
      height: 5px;
      background: rgba(100, 110, 132, 1);
      overflow: hidden;
      .progress__conent {
        position: absolute;
        left: -100%;
        height: 100%;
        width: 100%;
        background: linear-gradient(90deg, #ffa832, #f8c47d);
      }
    }
  }
}
.warp {
  height: 270px;
  width: 360px;
  margin: 0 auto;
  overflow: hidden;
}
</style>
