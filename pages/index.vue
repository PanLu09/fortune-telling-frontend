<script setup>
</script>

<template>
    <main>
        <div class="fixed w-screen top-[calc(108/768*100vh)] h-[37px] xl:h-[53px] xl:top-[129px] left-0 text-center">
            <h1 class="font-douyin text-[32px] xl:text-[44px] leading-none">
                开启你的神秘旅程，尽在全能玄学指南
            </h1>
        </div>
        <div
            class="fixed flex flex-col place-items-center h-auto w-screen top-[calc(169/768*100vh)] xl:top-[202px] left-0 gap-[20px]">
            <div class="flex gap-[20px] w-[calc(964/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[1372px] xl:h-[257px] ">
                <NuxtLink to="/bazi">
                    <div
                        class="colorful-component relative w-[calc(635/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[908px] xl:h-[257px] rounded-[32px] bg-[#FF621A]">
                        <div class="absolute top-[9.11px] left-[29.37px] xl:top-[16px] xl:left-[28px]">
                            <div
                                class="font-quan text-[#FFFFFF3D] text-[40px] xl:text-[60px] leading-none tracking-normal">
                                ZHONG XUANXUE
                            </div>
                        </div>
                        <div class="absolute top-[39px] left-[28.81px] xl:top-[54px] xl:left-[28px]">
                            <div
                                class="font-douyin text-[#262626] text-[32px] xl:text-[60px] leading-none tracking-normal">
                                中式正统玄学
                            </div>
                        </div>
                        <div class="absolute top-[76px] left-[28.81px] xl:top-[125px] xl:left-[28px]">
                            <div
                                class="font-pingfang text-[#FFFFFF] text-[14px] xl:text-[24px] leading-none tracking-normal">
                                专业黄历查询 凶吉预测
                            </div>
                        </div>
                        <div
                            class="absolute left-[calc(426/1024*100vw)] xl:left-[580px] top-[calc(14/768*100vh)] w-[calc(182.14/1024*100vw)] h-[calc(151/768*100vh)] xl:top-0 xl:w-[310px] xl:h-[257px]">
                            <img src="../assets/icons/bazi.svg" alt="Bazi" class="w-full h-full object-contain" />
                        </div>
                    </div>
                </NuxtLink>
                <NuxtLink to="/shouxiang">
                    <div
                        class="colorful-component relative w-[calc(309/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[444px] xl:h-[257px] rounded-[32px] bg-[#FFE60F]">
                        <div class="absolute top-[9.11px] left-[29.37px] xl:top-[16px] xl:left-[28px]">
                            <div
                                class=" font-quan text-[#FFFFFF3D] text-[40px] xl:text-[60px] leading-none tracking-normal">
                                SHOUXIANG
                            </div>
                        </div>
                        <div class="absolute top-[39px] left-[28.81px] xl:top-[54px] xl:left-[28px]">
                            <div
                                class=" font-douyin text-[#262626] text-[32px] xl:text-[60px] leading-none tracking-normal">
                                看手相
                            </div>
                        </div>
                        <div class="absolute top-[76px] left-[28.81px] xl:top-[125px] xl:left-[28px]">
                            <div
                                class="font-pingfang text-[#8C8C8C] text-[14px] xl:text-[24px] leading-none tracking-normal">
                                命运写在掌中
                            </div>
                        </div>
                        <div
                            class="absolute left-[calc(153.33/1024*100vw)] top-[calc(83/768*100vh)] w-[calc(122.67/1024*100vw)] h-[calc(69/768*100vh)] xl:left-[217px] xl:top-[116px] xl:w-[202px] xl:h-[113px]">
                            <img src="../assets/icons/shouxiang.svg" alt="ShouXiang"
                                class="w-full h-full object-contain" />
                        </div>
                    </div>
                </NuxtLink>

            </div>
            <div class="flex gap-[20px] w-[calc(964/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[1372px] xl:h-[257px] ">
                <NuxtLink to="/zhijiao">
                    <div
                        class="colorful-component relative w-[calc(309/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[444px] xl:h-[257px] rounded-[32px] bg-[#85EFFF]">
                        <div class="absolute top-[9.11px] left-[29.37px] xl:top-[16px] xl:left-[28px]">
                            <div
                                class="font-quan text-[#FFFFFF3D] text-[40px] xl:text-[60px] leading-none tracking-normal">
                                ZHIJIAO
                            </div>
                        </div>
                        <div class="absolute top-[39px] left-[28.81px] xl:top-[54px] xl:left-[28px]">
                            <span
                                class="font-douyin text-[#262626] text-[32px] xl:text-[60px] leading-none tracking-normal">
                                掷茭
                            </span>
                        </div>
                        <div class="absolute top-[76px] left-[28.81px] xl:top-[125px] xl:left-[28px]">
                            <ol class="list-none font-pingfang text-[#8C8C8C] text-[14px] xl:text-[24px] space-y-1">
                                <li>筊杯落地</li>
                                <li>神意显现</li>
                            </ol>
                        </div>
                        <div
                            class="absolute left-[calc(180.02/1024*100vw)] top-[calc(68/768*100vh)] w-[calc(103.98/1024*100vw)] h-[calc(98/768*100vh)] xl:left-[246px] xl:top-[76px] xl:w-[161.28px] xl:h-[152px]">
                            <img src="../assets/icons/jiaozi.png" alt="Jiaozi" class="w-full h-full object-contain" />
                        </div>
                    </div>
                </NuxtLink>

                <NuxtLink to="book">
                    <div
                        class="colorful-component relative w-[calc(309/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[444px] xl:h-[257px] rounded-[32px] bg-[#86FB9E]">
                        <div class="absolute top-[9.11px] left-[29.37px] xl:top-[16px] xl:left-[28px]">
                            <span
                                class=" font-quan text-[#FFFFFF3D] text-[40px] xl:text-[60px] leading-none tracking-normal">
                                DAAN SHU
                            </span>
                        </div>
                        <div class="absolute top-[39px] left-[28.81px] xl:top-[54px] xl:left-[28px]">
                            <span
                                class=" font-douyin text-[#262626] text-[32px] xl:text-[60px] leading-none tracking-normal">
                                答案之书
                            </span>
                        </div>
                        <div class="absolute top-[76px] left-[28.81px] xl:top-[125px] xl:left-[28px]">
                            <ol class="list-none font-pingfang text-[#8C8C8C] text-[14px] xl:text-[24px] space-y-1">
                                <li>翻开一页，</li>
                                <li>宇宙便低语你的答案</li>
                            </ol>
                        </div>
                        <div
                            class="absolute left-[calc(180.02/1024*100vw)] top-[calc(68/768*100vh)] w-[calc(86.65/1024*100vw)] h-[calc(93/768*100vh)] xl:left-[262px] xl:top-[62px] xl:w-[148.14px] xl:h-[159px]">
                            <img src="../assets/icons/book.svg" alt="Book" class="w-full h-full object-contain" />
                        </div>
                    </div>
                </NuxtLink>
                <NuxtLink to="/taro-cards">
                    <div
                        class="colorful-component relative w-[calc(309/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[444px] xl:h-[257px] rounded-[32px] bg-[#FFC0E5]">
                        <div class="absolute top-[9.11px] left-[29.37px] xl:top-[16px] xl:left-[28px]">
                            <span
                                class=" font-quan text-[#FFFFFF3D] text-[40px] xl:text-[60px] leading-none tracking-normal">
                                TALUOPAI
                            </span>
                        </div>
                        <div class="absolute top-[39px] left-[28.81px] xl:top-[54px] xl:left-[28px]">
                            <span
                                class=" font-douyin text-[#262626] text-[32px] xl:text-[60px] leading-none tracking-normal">
                                塔罗牌
                            </span>
                        </div>
                        <div class="absolute top-[76px] left-[28.81px] xl:top-[125px] xl:left-[28px]">
                            <ol class="list-none font-pingfang text-[#8C8C8C] text-[14px] xl:text-[24px] space-y-1">
                                <li>每一张牌，</li>
                                <li>都是命运对你的低声细语</li>
                            </ol>
                        </div>
                        <div
                            class="absolute left-[calc(180.02/1024*100vw)] top-[calc(68/768*100vh)] w-[calc(86.65/1024*100vw)] h-[calc(93/768*100vh)] xl:left-[311px] xl:top-[71px] xl:w-[86.62px] xl:h-[154px]">
                            <img src="../assets/icons/taro-card.svg" alt="taro-card"
                                class="w-full h-full object-contain" />
                        </div>
                    </div>
                </NuxtLink>

            </div>
            <div
                class="relative flex gap-[20px] w-[calc(964/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[1372px] xl:h-[257px] ">
                <div
                    class="w-[calc(964/1024*100vw)] h-[calc(180/768*100vh)] xl:w-[1372px] xl:h-[163px] rounded-[32px] bg-[#F5F7F9]">
                    <div class="relative top-[19px] left-[28.81px] xl:top-[16px] xl:left-[28px]">
                        <span
                            class="absolute font-douyin text-[#262626] text-[32px] xl:text-[24px] leading-none tracking-normal">
                            如何使用
                        </span>
                    </div>
                    <div class="absolute top-[59px] left-[42.81px] xl:top-[56px] xl:left-[44.2px]">
                        <ol class="list-decimal font-pingfang text-[#8C8C8C] text-[14px] space-y-1">
                            <li>每个助手都有独立的对话历史和功能</li>
                            <li>您可以随时切换不同的助手</li>
                            <li>每个助手都会保存您的对话记录直到您手动清除</li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>

<style scoped>
.colorful-component {
    transition: border 0.3s ease-in-out;
}

.colorful-component:hover {
    border: 2px solid #5B1AFF;
}
</style>