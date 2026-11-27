<script setup>
</script>

<template>
    <main>
        <!-- Title Section -->
        <div
            class="fixed w-screen top-[calc(108/768*100vh)] h-[37px] xl-and-tall:h-[53px] xl-and-tall:top-[129px] left-0 text-center">
            <h1 class="font-douyin text-[32px] xl-and-tall:text-[44px] leading-none">
                开启你的神秘旅程，尽在全能玄学指南
            </h1>
        </div>

        <!-- Main Content Container with 122px side padding -->
        <div
            class="fixed w-screen px-[61px] top-[calc(169/768*100vh)] xl-and-tall:top-[202px] left-0 overflow-x-hidden">
            <div class="flex flex-col items-center w-full gap-[20px]">
                <!-- First Row -->
                <div
                    class="flex gap-[20px] w-full max-w-[964px] h-[calc(180/768*100vh)] xl-and-tall:max-w-[1372px] xl-and-tall:h-[257px]">
                    <!-- Bazi Card (2/3 width) -->
                    <NuxtLink to="/bazi" class="w-[66%]">
                        <div class="colorful-component relative w-full h-full rounded-[32px] bg-[#FF621A]">
                            <div
                                class="absolute top-[9.11px] left-[29.37px] xl-and-tall:top-[16px] xl-and-tall:left-[28px]">
                                <div
                                    class="font-quan text-[#FFFFFF3D] text-[40px] xl-and-tall:text-[60px] leading-none">
                                    ZHONG XUANXUE
                                </div>
                            </div>
                            <div
                                class="absolute top-[39px] left-[28.81px] xl-and-tall:top-[54px] xl-and-tall:left-[28px]">
                                <div
                                    class="font-douyin text-[#262626] text-[32px] xl-and-tall:text-[60px] leading-none">
                                    中式正统玄学
                                </div>
                            </div>
                            <div
                                class="absolute top-[76px] left-[28.81px] xl-and-tall:top-[125px] xl-and-tall:left-[28px]">
                                <div
                                    class="font-pingfang text-[#FFFFFF] text-[14px] xl-and-tall:text-[24px] leading-none">
                                    专业黄历查询 凶吉预测
                                </div>
                            </div>
                            <div class="absolute right-0 top-0 w-[40%] h-full">
                                <img src="/icons/bazi.svg" alt="Bazi" class="w-full h-full object-contain" />
                            </div>
                        </div>
                    </NuxtLink>

                    <!-- Shouxiang Card (1/3 width) -->
                    <NuxtLink to="/shouxiang" class="w-[32%]">
                        <div class="colorful-component relative w-full h-full rounded-[32px] bg-[#FFE60F]">
                            <div
                                class="absolute top-[9.11px] left-[29.37px] xl-and-tall:top-[16px] xl-and-tall:left-[28px]">
                                <div
                                    class="font-quan text-[#FFFFFF3D] text-[40px] xl-and-tall:text-[60px] leading-none">
                                    SHOUXIANG
                                </div>
                            </div>
                            <div
                                class="absolute top-[39px] left-[28.81px] xl-and-tall:top-[54px] xl-and-tall:left-[28px]">
                                <div
                                    class="font-douyin text-[#262626] text-[32px] xl-and-tall:text-[60px] leading-none">
                                    看手相
                                </div>
                            </div>
                            <div
                                class="absolute top-[76px] left-[28.81px] xl-and-tall:top-[125px] xl-and-tall:left-[28px]">
                                <div
                                    class="font-pingfang text-[#8C8C8C] text-[14px] xl-and-tall:text-[24px] leading-none">
                                    命运写在掌中
                                </div>
                            </div>
                            <div class="absolute right-0 bottom-0 w-[60%] h-[50%]">
                                <img src="/icons/shouxiang.svg" alt="ShouXiang" class="w-full h-full object-contain" />
                            </div>
                        </div>
                    </NuxtLink>
                </div>

                <!-- Second Row -->
                <div
                    class="flex gap-[20px] w-full max-w-[964px] h-[calc(180/768*100vh)] xl-and-tall:max-w-[1372px] xl-and-tall:h-[257px]">
                    <!-- Zhijiao Card -->
                    <NuxtLink to="/zhijiao" class="w-[32%]">
                        <div class="colorful-component relative w-full h-full rounded-[32px] bg-[#85EFFF]">
                            <div
                                class="absolute top-[9.11px] left-[29.37px] xl-and-tall:top-[16px] xl-and-tall:left-[28px]">
                                <div
                                    class="font-quan text-[#FFFFFF3D] text-[40px] xl-and-tall:text-[60px] leading-none">
                                    ZHIJIAO
                                </div>
                            </div>
                            <div
                                class="absolute top-[39px] left-[28.81px] xl-and-tall:top-[54px] xl-and-tall:left-[28px]">
                                <span
                                    class="font-douyin text-[#262626] text-[32px] xl-and-tall:text-[60px] leading-none">
                                    掷茭
                                </span>
                            </div>
                            <div
                                class="absolute top-[76px] left-[28.81px] xl-and-tall:top-[125px] xl-and-tall:left-[28px]">
                                <ol
                                    class="list-none font-pingfang text-[#8C8C8C] text-[14px] xl-and-tall:text-[24px] space-y-1">
                                    <li>筊杯落地</li>
                                    <li>神意显现</li>
                                </ol>
                            </div>
                            <div class="absolute right-0 bottom-0 w-[50%] h-[70%]">
                                <img src="/icons/jiaozi.svg" alt="Jiaozi" class="w-full h-full object-contain" />
                            </div>
                        </div>
                    </NuxtLink>

                    <!-- Book Card -->
                    <NuxtLink to="/book" class="w-[32%]">
                        <div class="colorful-component relative w-full h-full rounded-[32px] bg-[#86FB9E]">
                            <div
                                class="absolute top-[9.11px] left-[29.37px] xl-and-tall:top-[16px] xl-and-tall:left-[28px]">
                                <span
                                    class="font-quan text-[#FFFFFF3D] text-[40px] xl-and-tall:text-[60px] leading-none">
                                    DAAN SHU
                                </span>
                            </div>
                            <div
                                class="absolute top-[39px] left-[28.81px] xl-and-tall:top-[54px] xl-and-tall:left-[28px]">
                                <span
                                    class="font-douyin text-[#262626] text-[32px] xl-and-tall:text-[60px] leading-none">
                                    答案之书
                                </span>
                            </div>
                            <div
                                class="absolute top-[76px] left-[28.81px] xl-and-tall:top-[125px] xl-and-tall:left-[28px]">
                                <ol
                                    class="list-none font-pingfang text-[#8C8C8C] text-[14px] xl-and-tall:text-[24px] space-y-1">
                                    <li>翻开一页，</li>
                                    <li>宇宙便低语你的答案</li>
                                </ol>
                            </div>
                            <div class="absolute right-0 bottom-0 w-[45%] h-[70%]">
                                <img src="/icons/book.svg" alt="Book" class="w-full h-full object-contain" />
                            </div>
                        </div>
                    </NuxtLink>

                    <!-- Taro Card -->
                    <NuxtLink to="/taro-cards" class="w-[32%]">
                        <div class="colorful-component relative w-full h-full rounded-[32px] bg-[#FFC0E5]">
                            <div
                                class="absolute top-[9.11px] left-[29.37px] xl-and-tall:top-[16px] xl-and-tall:left-[28px]">
                                <span
                                    class="font-quan text-[#FFFFFF3D] text-[40px] xl-and-tall:text-[60px] leading-none">
                                    TALUOPAI
                                </span>
                            </div>
                            <div
                                class="absolute top-[39px] left-[28.81px] xl-and-tall:top-[54px] xl-and-tall:left-[28px]">
                                <span
                                    class="font-douyin text-[#262626] text-[32px] xl-and-tall:text-[60px] leading-none">
                                    塔罗牌
                                </span>
                            </div>
                            <div
                                class="absolute top-[76px] left-[28.81px] xl-and-tall:top-[125px] xl-and-tall:left-[28px]">
                                <ol
                                    class="list-none font-pingfang text-[#8C8C8C] text-[14px] xl-and-tall:text-[24px] space-y-1">
                                    <li>每一张牌，</li>
                                    <li>都是命运对你的低声细语</li>
                                </ol>
                            </div>
                            <div class="absolute right-0 bottom-0 w-[40%] h-[70%]">
                                <img src="/icons/taro-card.svg" alt="taro-card" class="w-full h-full object-contain" />
                            </div>
                        </div>
                    </NuxtLink>
                </div>

                <!-- Instructions Section -->
                <div
                    class="relative w-full max-w-[964px] h-[calc(180/768*100vh)] xl-and-tall:max-w-[1372px] xl-and-tall:h-[193px] rounded-[32px] bg-[#F5F7F9]">
                    <div class="absolute top-[19px] left-[28.81px] xl-and-tall:top-[16px] xl-and-tall:left-[29px]">
                        <span class="font-douyin text-[#262626] text-[32px] xl-and-tall:text-[24px] leading-none">
                            如何使用
                        </span>
                    </div>
                    <div class="absolute top-[59px] left-[42.81px] xl-and-tall:top-[56px] xl-and-tall:left-[56.2px]">
                        <ol
                            class="list-decimal font-pingfang text-[#8C8C8C] text-[14px] xl-and-tall:text-[24px] space-y-1">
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