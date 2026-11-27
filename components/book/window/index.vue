<template>
  <div class="w-full h-full flex flex-col items-center">
    <div class="relative w-full h-[403px] flex justify-center items-center">
      <img v-if="!randomAnswer.en" class="w-[226.3px] h-[322.2px] object-contain" src="/icons/bookVertical.svg"
        alt="book" />
      <template v-else>
        <img class="w-4/6 h-4/6 object-contain" src="/icons/openedBook.svg" alt="openedBook" />
        <div
          class="absolute max-w-[48%] max-h-[69%] overflow-auto p-2 text-[20px] text-center flex flex-col justify-center items-center gap-2">
          <div class="text-[#FAC27F] font-quan break-words">
            {{ randomAnswer.en }}
          </div>
          <div class="text-[#000000] font-douyin break-words">
            {{ randomAnswer.zh }}
          </div>
        </div>

      </template>
    </div>

    <!-- Take Photo Button -->
    <div class="w-[73.59%] h-[44px] rounded-2xl mt-[8px] flex justify-start items-center bg-[#383838]">
      <input class="w-[75.4%] h-[91.67%] rounded-2xl bg-[#F0F0F0] my-[1%] ml-[.4%] focus:outline-none px-2" type="text"
        v-model.trim="textInput" placeholder="在此输入您的问题" @keydown.enter="submitInput" />
      <div class="w-[37.46%] h-[91.67%] flex text-center text-white text-[20px] justify-center items-center" :class="{
        'cursor-not-allowed': !textInput,
        'cursor-pointer': textInput
      }" @click="submitInput">
        <div>
          获取答案
        </div>
      </div>
    </div>
  </div>
  <a-alert style="position: fixed; top: 20px; left: 50%; transform: translateX(-50%); z-index: 9999;" v-if="showAlert"
    message="Warning" description="请刷新后重新提问。" type="warning" show-icon closable @close="() => { showAlert = false }" />
</template>

<script lang="ts" setup>
import { getFortuneJson } from '~/utils/fortuneApi'

const textInput = ref<string>('');
const user_message = ref<string>('');
const randomAnswer = ref({
  en: '',
  zh: ''
})
const isDisabled = ref(false)
const emits = defineEmits(['updateBookAnswer'])
const showAlert = ref(false)

// fetch book answer
const fetchBook = async () => {
  try {
    const data = await getFortuneJson<{ en: string; zh: string }>('/answer-book/get-answer')
    randomAnswer.value = {
      en: data.en,
      zh: data.zh
    }
    emits('updateBookAnswer', {
      user_message: user_message.value,
      random_answer: randomAnswer.value
    })
  }
  catch (error) {
    console.error('Error fetching book:', error);
  }
}

// define a function to handle the form submission
const submitInput = async () => {
  if (isDisabled.value) {
    showAlert.value = true
    setTimeout(() => {
      showAlert.value = false
    }, 3000)
  }
  if (textInput.value.trim() && !isDisabled.value) {
    user_message.value = textInput.value;
    textInput.value = '';
    await fetchBook();
    // disable the button
    isDisabled.value = true;
  }
};
</script>

<style scoped></style>
