<template>
  <div
    class="colorful-component flex justify-between items-center rounded-2xl border-[#000000] border-[1.4px] bg-white w-full h-[80px] mb-[24px]">
    <div class="flex gap-[8px] w-[850px] h-[60px] ml-[24px]">
      <div class="w-[44px] h-[44px] mt-[8px] mb-[8px] ml-0">
        <a-tooltip placement="top" :color="'#040000'" class="z-100">
          <template #title>
            <span>清空聊天记录</span>
          </template>
          <img @click="!isDisabled && clearInput()" src="/icons/clear.svg" alt="saozhou" :class="{
            'grayscale opacity-50 cursor-not-allowed': isDisabled,
            'cursor-pointer': !isDisabled
          }" class="w-full h-full object-contain" />
        </a-tooltip>
      </div>
      <div class="flex w-[670px] h-full justify-start items-center">
        <div class="w-full h-[28px] my-[16px] text-[#BFBFBF] font-pingfang text-[20px] leading-none content-center">
          <a-input v-model:value.trim="textInput" placeholder="|今天适合做什么" :bordered="false" @press-enter="submitInput" />
        </div>
      </div>
    </div>
    <a-tooltip placement="top" class="z-10" :color="'#040000'">
      <template #title v-if="isDisabled">
        <span>消息内容不能为空</span>
      </template>
      <div
        class="flex w-[154.84px] h-[44px] mr-[16px] my-[18px] 
        justify-center items-center bg-[#FF621A] border-transparent 
        rounded-[16px] hover:outline hover:outline-[4px] hover:outline-[#0000001A]"
        :class="{
          'grayscale opacity-50 cursor-not-allowed': isDisabled,
          'cursor-pointer': !isDisabled
        }"
        @click="submitInput">
        <div class="flex items-center">
          <div class="font-pinfang mr-[8px] text-[18px]">
            开始抽牌
          </div>
          <img src="/icons/tarot/send.svg" alt="fasong" class="w-[20.9px] h-[20.9px] object-cover" :class="{
            'grayscale opacity-50 cursor-not-allowed': isDisabled,
            'cursor-pointer': !isDisabled
          }" />
        </div>
      </div>
    </a-tooltip>

  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  loading: boolean
}>()
const loadingRef = computed(() => props.loading)
const textInput = ref<string>('');
const isDisabled = computed(() => {
  return !textInput.value.trim() || loadingRef.value
})

const emit = defineEmits(['updateChatHistory'])

const updateChatHistory = (input: any) => {
  emit('updateChatHistory', input)
}

const submitInput = async () => {
  if (isDisabled.value) return
  const input = {
    role: 'user',
    content: textInput.value,
  }
  clearInput()
  updateChatHistory(input)
}

const clearInput = () => {
  textInput.value = '';
}
</script>

<style scoped>
.colorful-component {
  transition: border 0.3s ease-in-out;
}

.colorful-component:hover {
  border: 4px solid #5B1AFF;
}
</style>
