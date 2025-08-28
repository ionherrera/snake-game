<template>
  <TresMesh :position="[food.x + 0.5, 0.5, food.z + 0.5]" cast-shadow>
    <TresBoxGeometry :args="[1, 1, 1]" />
    <TresMeshStandardMaterial transparent :map="foodTexture.map" />
  </TresMesh>
</template>

<script lang="ts" setup>
import foodTextureImage from "~/assets/textures/food-1.png";
const { food } = useSnake();
const foodTexture = await useTexture({
  map: foodTextureImage,
});
</script>

<style></style>
