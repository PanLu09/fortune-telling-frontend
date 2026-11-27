<template>
  <div>
    <div @click="triggerCamera" @mouseover="isHoveredTake = true" @mouseleave="isHoveredTake = false"
      class="flex w-full h-[53px] rounded-lg" :class="{
        'bg-[#FFDBCA]': isHoveredTake,
        'bg-[#F0F0F0]': !isHoveredTake
      }">
      <div class="w-[32px] h-[32px] ml-[8px] mt-[8px] mr-[8px] mb[13px] ">
        <img :src="isHoveredTake ? '/icons/takeImage_red.svg' : '/icons/takeImage.svg'" alt="loading"
          class="w-full h-full object-contain" />
      </div>
      <div class="flex flex-col w-[175px] h-[37px] mt-[8px]">
        <div class="w-full h-[20px] font-pingfang text-[14px] leading-none" :class="{
          'text-[#FF621A]': isHoveredTake,
          'text-[#262626]': !isHoveredTake
        }">
          拍摄照片
        </div>
        <div class="w-full h-[17px] font-pingfang text-[12px] text-[#8C8C8C] leading-none">
          使用到电脑内置摄像头
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const isHoveredTake = ref(false)
const emits = defineEmits(['takeImage'])
const triggerCamera = () => {
  emits('takeImage')
}
</script>

<style></style>