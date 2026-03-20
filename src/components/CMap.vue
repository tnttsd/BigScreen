<script setup lang="ts">
import { onMounted } from 'vue'
import { flyLine } from '@/assets/flyLine.ts'
import earthFlyLine from 'earth-flyline'
import geojson from '@/assets/world.json'

earthFlyLine.registerMap('world', geojson as any)
const flyLineData = flyLine
onMounted(() => {
  const dom = document.getElementById('container') as HTMLElement
  const chart = earthFlyLine.init({
    dom,
    map: 'world',
    rotateSpeed: 0.006,
    config: {
      R: 110,
      stopRotateByHover: false,
      earth: {
        color: '#2e3564',
        dragConfig: {
          rotationSpeed: 1, //和鼠标的交互速度
          inertiaFactor: 0.95, //惯性系数 0-1之间 0 为无惯性
          disableX: true, //是否禁用x轴旋转
          disableY: true //是否禁用y轴旋转
        }
      },
      bgStyle: {
        color: '#13162c',
        opacity: 0
      },
      mapStyle: {
        areaColor: '#596adb',
        lineColor: '#797eff'
      },
      spriteStyle: {
        color: '#797eff',
        show: true //是否展示光圈
      },
      pathStyle: {
        color: '#cd79ff'
      },
      flyLineStyle: {
        color: '#cd79ff'
      },
      scatterStyle: {
        color: '#cd79ff'
      },
      hoverRegionStyle: {
        areaColor: '#cd79ff'
      },
      regions: {
        China: {
          areaColor: '#9ea9ef'
        }
      }
    }
  })
  chart.addData('flyLine', flyLineData)
})
</script>

<template>
  <div id="container">
    <div class="float-footer"></div>
  </div>
</template>

<style scoped lang="scss">
.read-the-docs {
  color: #888;
}
#container {
  width: 100%;
  height: 100%;
  margin: 0 auto;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中（可选） */
}
</style>
