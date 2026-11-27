<template>
  <div>
    <div
      @click="refresh"
      class="flex w-[52px] h-[52px] rounded-[16px] justify-center items-center transition-all duration-600 ease-in-out hover:bg-[#FF621A33] group z-10 ">
      <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="group-hover:fill-[#FF621A]!">
        <path
          d="M11.9231 3.26752V0.901613C11.9231 0.121787 11.3333 -0.19543 10.9103 0.121788L4.58976 4.65535C4.5025 4.7158 4.431 4.79745 4.38157 4.89311C4.33213 4.98876 4.30627 5.09549 4.30627 5.20387C4.30627 5.31226 4.33213 5.41898 4.38157 5.51463C4.431 5.61029 4.5025 5.69194 4.58976 5.75239L10.9103 10.2992C11.0083 10.3656 11.1218 10.4036 11.239 10.4092C11.3562 10.4148 11.4726 10.3878 11.5762 10.331C11.6798 10.2742 11.7666 10.1898 11.8277 10.0865C11.8887 9.98325 11.9216 9.86496 11.9231 9.74404V8.18439C11.9228 8.09297 11.9409 8.00248 11.9763 7.91865C12.0117 7.83482 12.0635 7.75946 12.1286 7.69735C12.1936 7.63524 12.2705 7.58772 12.3543 7.5578C12.4381 7.52788 12.527 7.51621 12.6154 7.52352C14.3269 7.69093 15.9435 8.41093 17.235 9.58094C18.5264 10.751 19.4267 12.3113 19.8077 14.0397C19.937 13.4498 20.0015 12.8469 20 12.2421C19.9878 10.1426 19.2141 8.12369 17.8308 6.58268C16.4476 5.04168 14.5551 4.09011 12.5256 3.91518C12.3635 3.90835 12.2102 3.83711 12.0979 3.71639C11.9856 3.59566 11.9229 3.43481 11.9231 3.26752ZM8.07693 20.7013V23.3447C8.07791 23.4642 8.1103 23.5812 8.17066 23.6832C8.23101 23.7853 8.31707 23.8685 8.41967 23.9241C8.52228 23.9797 8.63758 24.0056 8.75332 23.999C8.86906 23.9924 8.98089 23.9536 9.07693 23.8866L15.4231 19.3266C15.5051 19.2654 15.572 19.1849 15.6181 19.0919C15.6641 18.9988 15.6882 18.8958 15.6882 18.7913C15.6882 18.6869 15.6641 18.5839 15.6181 18.4908C15.572 18.3978 15.5051 18.3173 15.4231 18.256L9.07693 13.696C8.98288 13.6248 8.87147 13.5821 8.75516 13.5725C8.63885 13.5629 8.52226 13.5869 8.41844 13.6418C8.31462 13.6967 8.22768 13.7803 8.16736 13.8832C8.10704 13.9862 8.07573 14.1045 8.07693 14.2247V15.8108C8.07902 15.9016 8.06257 15.9918 8.02864 16.0757C7.99471 16.1595 7.94407 16.235 7.87999 16.2973C7.81591 16.3596 7.73984 16.4074 7.6567 16.4374C7.57357 16.4674 7.48524 16.4791 7.39744 16.4717C5.68363 16.3069 4.06412 15.5881 2.77017 14.4179C1.47623 13.2477 0.574003 11.6859 0.192332 9.95552C0.0630445 10.5454 -0.00146337 11.1484 2.51825e-05 11.7531C0.0254166 13.8407 0.805766 15.8433 2.18827 17.3689C3.57077 18.8944 5.45585 19.833 7.47437 20.0007C7.64326 20.0143 7.80047 20.0949 7.91287 20.2255C8.02526 20.3562 8.08408 20.5268 8.07693 20.7013Z"
          fill="black" />
      </svg>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { clearFortuneConversationIds } from '~/utils/fortuneApi'

const refresh = () => {
  const savedChatHistory = localStorage.getItem('chatHistory');
  const savedChatHistoryShouXiang = localStorage.getItem('chatHistoryShouXiang');
  const shouXiangImage = localStorage.getItem('shouxiangImage')
  const shouXiangFinished = localStorage.getItem('shouxiangFinished')
  const chatHistoryBook = localStorage.getItem('chatHistoryBook');
  const chatHistoryZhiJiao = localStorage.getItem('chatHistoryZhijiao');
  const chatHistoryTarot = localStorage.getItem('chatHistoryTarot');
  const tarotCardsChosen = localStorage.getItem('tarotCardsChosen');
  const tarotResult = localStorage.getItem('tarotResult');
  if (tarotResult) {
    localStorage.removeItem('tarotResult');
  }
  if (tarotCardsChosen) {
    localStorage.removeItem('tarotCardsChosen');
  }
  if (chatHistoryTarot) {
    localStorage.removeItem('chatHistoryTarot');
  }
  if (chatHistoryZhiJiao) {
    localStorage.removeItem('chatHistoryZhijiao');
  }
  if (chatHistoryBook) {
    localStorage.removeItem('chatHistoryBook');
  }
  if (shouXiangImage) {
    localStorage.removeItem('shouxiangImage');
  }
  if (shouXiangFinished) {
    localStorage.removeItem('shouxiangFinished');
  }
  if (savedChatHistory) {
    localStorage.removeItem('chatHistory');
  } 
  if (savedChatHistoryShouXiang) {
    localStorage.removeItem('chatHistoryShouXiang');
  }
  clearFortuneConversationIds();
  window.location.reload();
};
</script>

<style scoped>
.group:hover svg path {
  fill: #FF621A;
}
</style>
