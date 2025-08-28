<template>
  <TresCanvas window-size shadows clear-color="ffffff">
    <!-- Luces -->
    <TresAmbientLight :intensity="0.5" color="white" />
    <TresDirectionalLight :position="[20, 30, 20]" cast-shadow />

    <!-- Cámara ortográfica top-down -->
    <TresOrthographicCamera
      visible
      :left="0"
      :right="20"
      :top="0"
      :bottom="20"
      :near="0.1"
      :far="100"
      :zoom="40"
      :position="[10, 10, 10]"
      :look-at="[10, 0, 10]"
    />

    <!-- Piso -->
    <TresMesh :rotation="[-Math.PI / 2, 0, 0]" :position="[10, 0, 10]">
      <TresPlaneGeometry :args="[20, 20]" />
      <TresMeshStandardMaterial color="#D2B48C" />
    </TresMesh>

    <!-- Serpiente -->
    <TresMesh
      v-for="(segment, index) in snake"
      :key="index"
      :position="[segment.x + 0.5, 0.5, segment.z + 0.5]"
    >
      <TresBoxGeometry :args="[1, 1, 1]" />
      <TresMeshStandardMaterial :color="getSnakeColor(index)" />
    </TresMesh>

    <!-- Comida -->
    <TresMesh :position="[food.x + 0.5, 0.5, food.z + 0.5]">
      <TresBoxGeometry :args="[1, 1, 1]" />
      <TresMeshStandardMaterial color="red" />
    </TresMesh>
  </TresCanvas>
</template>

<script lang="ts" setup>
const { snake, food, getSnakeColor, changeDirection } = useSnake();

onMounted(() => {
  window.addEventListener("keydown", changeDirection);
});
</script>

<style></style>
