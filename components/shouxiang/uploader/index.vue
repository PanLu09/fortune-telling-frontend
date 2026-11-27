<template>
  <div
    class="w-full h-[403px] border-[4px] rounded-2xl border-black overflow-hidden flex justify-center items-center bg-[#D9D9D9]">
    <template v-if="!isTakingPhoto">
      <template v-if="imageUrl">
        <template v-if="isLoading">
          <div class="w-[36px] h-[36px]">
            <img src="/icons/loading.svg" alt="loading" class="w-full h-full object-contain animate-spin" />
          </div>
        </template>
        <template v-else>
          <div class="relative w-full h-full overflow-hidden flex justify-center items-center bg-[#D9D9D9]/50">
            <!-- Scanning Effect -->
            <template v-if="isAnalyzing">
              <div class="absolute w-[95.5%] h-[91.8%]">
                <!-- Top Left -->
                <div
                  class="absolute top-0 left-0 w-[9.77%] h-[17.3%] border-t-[4px] border-l-[4px] border-black rounded-tl-2xl">
                </div>
                <!-- Top Right -->
                <div
                  class="absolute top-0 right-0 w-[9.77%] h-[17.3%] border-t-[4px] border-r-[4px] border-black rounded-tr-2xl">
                </div>
                <!-- Bottom Left -->
                <div
                  class="absolute bottom-0 left-0 w-[9.77%] h-[17.3%] border-b-[4px] border-l-[4px] border-black rounded-bl-2xl">
                </div>
                <!-- Bottom Right -->
                <div
                  class="absolute bottom-0 right-0 w-[9.77%] h-[17.3%] border-b-[4px] border-r-[4px] border-black rounded-br-2xl">
                </div>
                <!-- Scanning Effect -->
                <div
                  class="scanner absolute bg-gradient-to-b from-cyan-300 to-transparent scale-x-[-1] w-full h-1/2 bottom-0 pointer-events-none">
                </div>

              </div>
            </template>
            <template v-else>
              <!-- Blurry background -->
              <img :src="imageUrl" class="absolute w-full h-full object-cover blur-[20px] scale-130" />
              <!-- Overlay with backdrop blur -->
              <div class="absolute w-full h-full bg-[#D9D9D94D] backdrop-blur-sm z-0"></div>
              <!-- Main image -->
              <img :src="imageUrl" class="z-10 w-auto h-full cursor-pointer"
                :class="isVertical ? 'object-contain' : 'object-fill'" @load="checkOrientation"
                @click="toggleFullImage" />
            </template>
          </div>
        </template>
        <!-- Bordered container (prevents blur from covering the border) -->
      </template>

      <template v-else>
        <div class="flex flex-col w-[240px] h-[122px] gap-[16px] justify-center items-center">
          <ShouxiangUploaderUploadImage @uploadImage="triggerUpload" />
          <ShouxiangUploaderTakeImage @takeImage="triggerCamera" />
        </div>
      </template>
    </template>
    <template v-else>
      <!-- Show video stream when isTakingPhoto is true -->
      <video v-if="isTakingPhoto" ref="video" autoplay playsinline class="block w-full h-auto" />
    </template>
  </div>

  <!-- Take Photo Button -->
  <div v-if="isTakingPhoto"
    class="w-full h-[44px] rounded-2xl mt-[8px] flex justify-center items-center bg-[#FF621A] cursor-pointer"
    @click="takePhoto">
    <div class="text-center text-white text-[20px]">点击拍照</div>
  </div>
  <!-- Analyzing Button -->
  <div v-else-if="isAnalyzing"
    class="w-full h-[44px] rounded-2xl mt-[8px] flex justify-center items-center cursor-not-allowed bg-[#85EFFF]">
    <div class="text-center text-white text-[20px]">分析中</div>
  </div>
  <!-- Analysis Finished Button-->
  <div v-else-if="stopStream"
    class="w-full h-[44px] rounded-2xl mt-[8px] flex justify-center items-center cursor-not-allowed bg-[#86FB9E]">
    <img src="/icons/checkMark.svg" alt="finished" class="w-[20px] h-[20px]" />
  </div>
  <!-- Start Analysis Button -->
  <div v-else class="w-full h-[44px] rounded-2xl mt-[8px] flex justify-center items-center" :class="{
    'bg-[#8C8C8C] cursor-not-allowed': !hasImageURL,
    'bg-[#FF621A] cursor-pointer': hasImageURL
  }" @click="startAnalysis">
    <div class="text-center text-white text-[20px]">开始分析</div>
  </div>


  <!-- Hidden Inputs -->
  <input ref="uploadInput" type="file" accept="image/png, image/jpeg, image/jpg" style="display: none"
    @change="handleFileUpload" />

  <!-- Fullscreen Image Modal -->
  <template v-if="showFullImage && imageUrl">
    <div class="fixed inset-0 bg-white bg-opacity-95 z-50 flex justify-center items-center" @click="toggleFullImage">
      <img :src="imageUrl" class="max-h-[90%] max-w-[90%] scale-120 object-contain" />
    </div>
  </template>
  <a-alert 
    style="position: fixed; top: 20px; left: 50%; transform: translateX(-50%); z-index: 9999;"
    v-if="showAlert" message="Warning" description="图片大小不能超过4MB。" type="warning" show-icon closable @close="()=>{showAlert=false}" />
</template>

<script lang="ts" setup>
import { marked } from 'marked';
import { postFortuneStream } from '~/utils/fortuneApi'

const uploadInput = ref<HTMLInputElement | null>(null);
const imageUrl = ref<string | null>(null);
const isVertical = ref(false);
const showFullImage = ref(false);
const isLoading = ref(false);
const emit = defineEmits(['streamResponse', 'stopSteam', 'createAssistantMsg']); // Emit event for streaming response
const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB in bytes
const isTakingPhoto = ref(false); // State to track if the user is in "taking photo" mode
const video = ref<HTMLVideoElement | null>(null);
let mediaStream: MediaStream | null = null;
let imageCapture: any;
const isAnalyzing = ref(false); // State to track if analysis is in progress
const stopStream = ref(false)
const showAlert = ref(false); // State to track if the alert should be shown

// load image from localStorage
onMounted(() => {
  const storedImage = localStorage.getItem('shouxiangImage');
  const finished = localStorage.getItem('shouxiangFinished');
  if (finished) {
    stopStream.value = finished === 'true';
  }
  if (storedImage) {
    imageUrl.value = storedImage;
  }
});


// State to track if an image URL is present
const hasImageURL = computed(() => !!imageUrl.value);

const triggerCamera = async () => {
  isTakingPhoto.value = true;
  try {
    // Wait for the next tick to ensure the video element is in the DOM
    await nextTick();

    mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (video.value) {
      video.value.srcObject = mediaStream;
    }
    const track = mediaStream.getVideoTracks()[0];
    imageCapture = new (window as any).ImageCapture(track);
  } catch (err) {
    isTakingPhoto.value = false; // Reset if there's an error
  }
};

const takePhoto = async () => {
  if (!imageCapture) return;

  try {
    const blob = await imageCapture.takePhoto();
    const reader = new FileReader();
    reader.onload = () => {
      imageUrl.value = reader.result as string;
      isTakingPhoto.value = false;
      stopCamera();
    };
    reader.readAsDataURL(blob);
  } catch (err) {
    console.error("Take photo error:", err);
  }
};

const stopCamera = () => {
  mediaStream?.getTracks().forEach(track => track.stop());
  mediaStream = null;
  imageCapture = null;
};

const checkOrientation = (event: Event) => {
  const img = event.target as HTMLImageElement;
  const tempImg = new Image();

  tempImg.onload = () => {
    isVertical.value = tempImg.height > tempImg.width;
  };

  tempImg.src = img.src;
};

const triggerUpload = () => {
  uploadInput.value?.click();
};


const handleFileUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  target.value = ""; // Safe to clear after accessing the file

  if (file.size > MAX_FILE_SIZE) {
    showAlert.value = true
    setTimeout(() => {
      showAlert.value = false
    }, 3000)
    isLoading.value = false; // Reset loading state on error
    imageUrl.value = null; // Clear image URL on error
    return;
  }

  isLoading.value = true;
  const reader = new FileReader();
  reader.onload = () => {
    imageUrl.value = reader.result as string;
    isLoading.value = false;
  };
  reader.readAsDataURL(file);
};

const toggleFullImage = () => {
  showFullImage.value = !showFullImage.value;
};

const streamTextLines = async (payload: Record<string, unknown>) => {
  let fullResponse = "";
  let renderedOutput = "";

  emit('createAssistantMsg');

  await postFortuneStream(
    '/palm-line/query',
    payload,
    {
      onOutImage: (imageBase64) => {
        imageUrl.value = `data:image/jpeg;base64,${imageBase64}`;
        localStorage.setItem('shouxiangImage', imageUrl.value);
        isAnalyzing.value = false;
        stopStream.value = true
        localStorage.setItem('shouxiangFinished', stopStream.value.toString());
      },
      onResponse: async (word) => {
        fullResponse += word;
        renderedOutput = await marked(fullResponse);
        const streamResponse = {
          content: fullResponse,
          renderedContent: renderedOutput
        };
        emit('streamResponse', streamResponse);
      },
    },
    'palm_line',
  );

  emit('stopSteam');
};


function removeBase64Metadata(url: string): string {
  const commaIndex = url.indexOf(',');
  return commaIndex !== -1 ? url.slice(commaIndex + 1) : url;
}

const startAnalysis = async () => {
  if (!imageUrl.value) {
    return;
  }

  isAnalyzing.value = true;

  try {
    const cleaned = removeBase64Metadata(imageUrl.value);
    const payload = {
      img: cleaned,
      stream: true
    };

    await streamTextLines(payload);
  } catch (error) {
    console.error('error', error);
    isAnalyzing.value = false;
    emit('stopSteam');
  }
};

onUnmounted(() => {
  stopCamera();
});
</script>

<style scoped>
@keyframes scanAnimation {
  0% {
    height: 10%;
    bottom: 0%;
  }

  25% {
    height: 50%;
    bottom: 0%;
  }

  50% {
    height: 50%;
    bottom: 50%;
  }

  75% {
    height: 50%;
    bottom: 0%;
  }

  100% {
    height: 10%;
    bottom: 0%;
  }
}

.scanner {
  animation: scanAnimation 1.9s linear infinite;
}
</style>
