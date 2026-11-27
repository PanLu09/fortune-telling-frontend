<template>
  <div class="relative w-full h-full">
    <!-- 卡牌 -->
    <div v-for="(card, index) in cards" :key="card.id" class="card" :class="{
      flipped: card.isFinalReveal,
      faded: isFinalStage && !card.selected,
    }" :style="card.style" @click="selectCard(index)">
      <div class="card-inner">
        <img class="card-front" :src="card.frontImg" alt="front" />
        <img class="card-back" :src="cardBackImg" alt="back" />
      </div>
    </div>

    <!-- 提示：抽三张卡牌 -->
    <div class="draw-prompt font-douyin" :class="{
      show: showDrawPrompt
    }">
      抽三张卡牌
    </div>
  </div>
</template>

<script setup>
const showDrawPrompt = ref(false)
const cardBackImg = '/icons/tarot/cards/bg.jpg'
const selectedCards = ref([])
const isFinalStage = ref(false)
const preventSelecting = ref(false)

const emits = defineEmits(['updateTarotResult'])

const props = defineProps({
  startShuffle: {
    type: Boolean,
    default: false
  }
})

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

onMounted(() => {
  if (localStorage.getItem('tarotCardsChosen')) {
    const chosenCards = JSON.parse(localStorage.getItem('tarotCardsChosen'))
    cards.value = chosenCards
    isFinalStage.value = true
    return
  }
  resetCards()
  showArc()
  preventSelecting.value = true
})

watch(() => props.startShuffle, (newVal) => {
  if (newVal) {
    console.log('开始洗牌')
    startShuffleAnimation()
  }
})

const cards = ref(
  Array.from({ length: 22 }, (_, i) => ({
    id: i,
    style: {},
    selected: false,
    isFinalReveal: false,
    isReversed: false,
    frontImg: `/icons/tarot/cards/${i}.jpg`,
  }))
)

const startShuffleAnimation = async () => {
  preventSelecting.value = true
  await sleep(500)
  await toRow()
  await sleep(500)
  await stackTogether()
  await sleep(400)
  await toRow()
  await sleep(500)
  await stackTogether()
  await sleep(400)
  await showArc()
  preventSelecting.value = false
  showDrawPrompt.value = true
}

const showArc = () => {
  return new Promise(resolve => {
    const centerIndex = (cards.value.length - 1) / 2
    cards.value.forEach((card, index) => {
      const offset = index - centerIndex
      const angle = offset * 1.5
      const arcDepth = Math.pow(offset, 2) * 0.5 - 40
      card.style = {
        transform: `translateX(${offset * 30}px) translateY(${arcDepth}px) rotate(${angle}deg)`,
        transition: 'all 0.8s ease',
        zIndex: index
      }
    })
    setTimeout(resolve, 800)
  })
}

const toRow = () => {
  return new Promise(resolve => {
    cards.value.forEach((card, index) => {
      card.style = {
        transform: `translateX(${(index - 11) * 30}px) translateY(0px) rotate(${Math.random() * 25 - 5}deg)`,
        transition: 'all 0.8s ease',
        zIndex: index
      }
    })
    setTimeout(resolve, 800)
  })
}

const stackTogether = () => {
  return new Promise(resolve => {
    cards.value.forEach((card, index) => {
      card.style = {
        transform: `rotate(${Math.random() * 20 - 5}deg)`,
        transition: 'all 0.6s ease',
        zIndex: index
      }
    })
    setTimeout(resolve, 600)
  })
}

const selectCard = (index) => {
  const card = cards.value[index]
  if (preventSelecting.value || card.isFinalReveal) return

  if (selectedCards.value.includes(index)) {
    card.selected = false
    selectedCards.value = selectedCards.value.filter(i => i !== index)
    card.style.transform = card.style.transform.replace(/translateY\(-50px\)/, '')
  } else {
    if (selectedCards.value.length >= 3 || card.selected) return
    card.selected = true
    card.style.transform += ' translateY(-50px)'
    selectedCards.value.push(index)
  }

  if (selectedCards.value.length === 3) {
    showDrawPrompt.value = false
    setTimeout(showFinalCards, 600)
  }
}

const showFinalCards = () => {
  isFinalStage.value = true
  const gap = 160

  selectedCards.value.forEach((i, idx) => {
    const card = cards.value[i]

    // 设置是否反转
    card.isReversed = Math.random() < 0.5
    console.log('card.isReversed', card.isReversed)

    card.style = {
      transform: `translateX(${(idx - 1) * gap}px) translateY(0px) rotate(${card.isReversed ? 180 : 0}deg)`,
      transition: 'transform 1.2s ease, opacity 0.6s ease',
      zIndex: 1000 + idx
    }
    setTimeout(() => {
      card.isFinalReveal = true
      localStorage.setItem('tarotCardsChosen', JSON.stringify(cards.value))
    }, 400)
  })

  // 发送结果
  let finalCards = selectedCards.value.map(i => ({
    no: cards.value[i].id,
    isReversed: cards.value[i].isReversed
  }))

  emits('updateTarotResult', {
    finalCards
  })
}

const resetCards = () => {
  cards.value.forEach(card => {
    card.style = {}
    card.selected = false
    card.isFinalReveal = false
    card.isReversed = false
  })
  selectedCards.value = []
  showDrawPrompt.value = false
  isFinalStage.value = false
}
</script>

<style scoped>
.card {
  width: 117px;
  height: 202px;
  border-radius: 6px;
  cursor: pointer;
  position: absolute;
  left: 43.5%;
  transform: translateX(-50%);
  top: 30%;
  perspective: 800px;
}

.card-inner {
  width: 100%;
  height: 100%;
  border-radius: 6px;
  transform-style: preserve-3d;
  position: relative;
  transition: transform 0.8s ease;
}

.card-front,
.card-back {
  width: 100%;
  height: 100%;
  position: absolute;
  backface-visibility: hidden;
  border-radius: 6px;
  object-fit: cover;
}

.card-back {
  transform: rotateY(0deg);
}

.card-front {
  transform: rotateY(180deg);
}

.flipped .card-inner {
  transform: rotateY(180deg);
}

.final-card {
  pointer-events: none;
}

.faded {
  opacity: 0;
  transition: opacity 1s ease;
  pointer-events: none;
}

.draw-prompt {
  position: absolute;
  top: 85%;
  left: 50%;
  transform: translateX(-50%);
  background: #FFE60F;
  color: #585858;
  padding: 8px 20px;
  border-radius: 16px;
  font-size: 24px;
  transition: opacity 1s ease, visibility 1s ease;
  opacity: 0;
  visibility: hidden;
}

.draw-prompt.show {
  opacity: 1;
  visibility: visible;
}
</style>