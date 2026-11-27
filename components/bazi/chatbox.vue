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
      <div class="w-[756px] h-full">
        <div class="w-full h-[28px] my-[16px] text-[#BFBFBF] font-pingfang text-[20px] leading-none content-center">
          <a-input v-model:value.trim="textInput" placeholder="|今天适合做什么" :bordered="false" @press-enter="submitInput" />
        </div>
      </div>
    </div>
    <div class="flex w-[68px] h-[58px] mr-[16px] my-[11px] justify-center items-center group">
      <!-- Tooltip only shows if isDisabled is true -->
      <a-tooltip v-if="isDisabled" placement="top" class="z-10" :color="'#040000'">
        <template #title>
          <span>消息内容不能为空</span>
        </template>
        <img src="/icons/send.svg" alt="fasong" class="w-[44px] h-[44px] object-cover" :class="{
          'grayscale opacity-50 cursor-not-allowed': isDisabled,
          'cursor-pointer': !isDisabled
        }" />
      </a-tooltip>

      <!-- No tooltip if input is not disabled -->
      <img v-else @mouseover="isHovered = true" @mouseleave="isHovered = false"
        :src="isHovered ? '/icons/send_dark.svg' : '/icons/send.svg'" alt="fasong"
        class="w-[44px] h-[44px] object-cover transition-all"
        @click="submitInput"
        />
    </div>
  </div>
</template>

<script lang="ts" setup>
const isHovered = ref(false)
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
