<template>
  <div class="flex w-full h-full bg-white">
    <div class="flex flex-col w-[120px] h-full items-center">
      <a-tooltip placement="right" :color="'#040000'" class="z-100">
        <template #title>
          <span>回到首页</span>
        </template>
      <div class="mt-[32px] lg: -z-1 xl-and-tall: z-auto">
        <LayoutsHome />
      </div>
    </a-tooltip>
    </div>
    <div class="w-[calc(100%_-_240px)] min-h-[100vh]">
      <slot />
    </div>

    <div class="flex flex-col w-[120px] h-full items-center">
      <a-tooltip placement="left" :color="'#040000'" class="z-100">
        <template #title>
          <span>刷新</span>
        </template>
        <div class="mt-[32px] z-10">
          <LayoutsRefresh />
        </div>
      </a-tooltip>
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

<style></style>