<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as Cesium from 'cesium'

const cesiumContainer = ref(null)
let viewer = null

onMounted(() => {
  // 初始化Cesium Viewer
  viewer = new Cesium.Viewer(cesiumContainer.value, {
    animation: true,
    timeline: true,
    baseLayerPicker: true,
    geocoder: true,
    homeButton: true,
    sceneModePicker: true,
    navigationHelpButton: true,
    fullscreenButton: true,
    shadows: true
  })
  
  // 设置初始视角
  viewer.camera.setView({
    destination: Cesium.Cartesian3.fromDegrees(116.404, 39.915, 10000)
  })
})

onUnmounted(() => {
  // 清理Cesium资源
  if (viewer) {
    viewer.destroy()
    viewer = null
  }
})
</script>

<template>
  <div class="cesium-container" ref="cesiumContainer"></div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.cesium-container {
  width: 100%;
  height: 100vh;
}
</style>
