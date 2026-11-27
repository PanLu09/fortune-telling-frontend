<template>
  <div>
    <div @click="triggerUpload" @mouseover="isHoveredUpload = true" @mouseleave="isHoveredUpload = false"
      class="flex w-full h-[53px] rounded-lg" :class="{
        'bg-[#FFDBCA]': isHoveredUpload,
        'bg-[#F0F0F0]': !isHoveredUpload
      }">
      <div class="w-[32px] h-[32px] ml-[8px] mt-[8px] mr-[8px] mb[13px]">
        <img :src="isHoveredUpload ? '/icons/uploadImage_red.svg' : '/icons/uploadImage.svg'" alt="fasong"
          class="w-full h-full object-contain transition-all" />
      </div>
      <div class="flex flex-col w-[175px] h-[37px] mt-[8px]">
        <div class="w-full h-[20px] font-pingfang text-[14px] text-[#262626] leading-none" :class="{
          'text-[#FF621A]': isHoveredUpload,
          'text-[#262626]': !isHoveredUpload
        }">
          上传图片
        </div>
        <div class="w-full h-[17px] font-pingfang text-[12px] text-[#8C8C8C] leading-none">
          最大4MB，上传png，jpg, jpeg
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const isHoveredUpload = ref(false)
const emits = defineEmits(['uploadImage'])
const triggerUpload = () =>{
  emits('uploadImage')
}
</script>

<style></style>