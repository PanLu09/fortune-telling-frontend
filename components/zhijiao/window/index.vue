<template>
  <div class="w-full h-full flex flex-col items-center">
    <div class="w-full h-[403px] border-[4px] rounded-2xl border-black flex justify-center items-center bg-[#D9D9D9]">
      <div class="flex w-[73.59%] h-[66.93%] gap-[8px]">
        <!-- Left gap: yin and yang stacked in same position -->
        <div class="relative w-1/2 h-full flipper" :class="{
          spinning,
          flipped: flipped1
        }">
          <img src="/icons/yin.svg" alt="yin" class="absolute inset-0 w-full h-full object-cover front" />
          <img src="/icons/yang.svg" alt="yang" class="absolute inset-0 w-full h-full object-cover back" />
        </div>

        <!-- Right gap: yin and yang also stacked for flipping -->
        <div class="relative w-1/2 h-full flipper" :class="{
          spinning,
          flipped: flipped2
        }">
          <img src="/icons/yang.svg" alt="yang" class="absolute inset-0 w-full h-full object-cover front" />
          <img src="/icons/yin.svg" alt="yin" class="absolute inset-0 w-full h-full object-cover back" />
        </div>
      </div>
    </div>

    <!-- Take Photo Button -->
    <div class="w-[73.59%] h-[44px] rounded-2xl mt-[8px] flex justify-start items-center bg-[#CF0104]">
      <input class="w-[75.4%] h-[91.67%] rounded-2xl bg-[#F0F0F0] my-[1%] ml-[.4%] focus:outline-none px-2" type="text"
        v-model.trim="textInput" placeholder="在此输入您的问题" @keydown.enter="randomize" />
      <div class="w-[37.46%] h-[91.67%] flex text-center text-white text-[20px] justify-center items-center" :class="{
        'cursor-not-allowed': !textInput,
        'cursor-pointer': textInput
      }" @click="randomize">
        <div>
          掷茭问神
        </div>
      </div>
    </div>
  </div>
  <a-alert style="position: fixed; top: 20px; left: 50%; transform: translateX(-50%); z-index: 9999;" v-if="showAlert"
  message="Informational Notes" description="笑筊: 表示神明一笑、不解，或者考虑中，行事状况不明，可以重新再掷筊请示神明。" type="info" show-icon closable @close="() => { showAlert = false }" />
  <a-alert style="position: fixed; top: 20px; left: 50%; transform: translateX(-50%); z-index: 9999;" v-if="showAlert2"
    message="Warning" description="请刷新后重新提问。" type="warning" show-icon closable @close="() => { showAlert2 = false }" />
</template>

<script lang="ts" setup>
const textInput = ref<string>('');
const user_message = ref<string>('');
const spinning = ref(false)
const flipped1 = ref(false)
const flipped2 = ref(false)
const isDisabled = ref(false)
const emits = defineEmits(['updateZhijiaoResult'])
const showAlert = ref(false)
const showAlert2 = ref(false)

const yinCount = computed(() => {
  return (flipped1.value ? 0 : 1) + (flipped2.value ? 1 : 0)
})

const zhijiaoResult = computed(() => {
  return (yinCount.value === 2 ? '哭茭' : yinCount.value === 1 ? '笑茭' : '圣茭')
})

const checkResult = () => {
  if (zhijiaoResult.value === '笑茭') {
    textInput.value = user_message.value
    isDisabled.value = false
    showAlert.value = true
    // Automatically close the alert after 2 seconds
    setTimeout(() => {
      showAlert.value = false
    }, 3000)
  }
}

// Function to trigger spinning animation and apply new random flip state
const randomize = () => {
  if (isDisabled.value) {
    showAlert2.value = true
    // Automatically close the alert after 2 seconds
    setTimeout(() => {
      showAlert2.value = false
    }, 3000)
  }
  if (textInput.value.trim() && !isDisabled.value) {
    user_message.value = textInput.value; // set the user message
    textInput.value = ''; // clear the input field
    spinning.value = true; // Start spinning animation

    setTimeout(() => {
      // Apply new random states AFTER spin effect
      flipped1.value = Math.random() > 0.5;
      flipped2.value = Math.random() > 0.5;
      spinning.value = false; // Stop spinning
      isDisabled.value = true; // Disable further input
      checkResult(); // Check the result
      emits('updateZhijiaoResult', {
        zhijiaoResult: zhijiaoResult.value,
        user_message: user_message.value
      }); // Emit the result
    }, 1000); // Spin for 1s before showing new result
  }
};
</script>

<style scoped>
.flipper {
  transform-style: preserve-3d;
  transition: transform 0.3s;
}

.flipper.flipped {
  transform: rotateY(180deg);
}

.spinning {
  animation: spin 1s linear;
}

@keyframes spin {
  0% {
    transform: rotateY(0deg);
  }

  100% {
    transform: rotateY(720deg);
  }
}

.front,
.back {
  backface-visibility: hidden;
}

.back {
  transform: rotateY(180deg);
}
</style>