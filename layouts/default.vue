<template>
  <div class="flex w-full bg-white">
    <div class="flex flex-col w-[120px] h-screen p-[32px] lg: -z-1 xl: z-auto">
      <LayoutsSidebar />
    </div>
    <div class="w-[calc(100%_-_120px)] min-h-[100vh]">
      <slot />
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

<style>

</style>