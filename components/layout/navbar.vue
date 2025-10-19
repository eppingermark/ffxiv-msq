<template>
  <div class="h-24 md:h-16 md:ml-64 text-neutral-50 text-xl justify-center items-center flex flex-row py-4 px-8 md:px-8 gap-4">
    <Icon name="ph:list" class="h-full aspect-square md:hidden" size="32" @click="dataStore.setSidebarExpanded(true)" />

    <div class="flex flex-col md:flex-row gap-2 xl:gap-8 w-full items-center">
      <span class="md:hidden text-right xl:whitespace-nowrap">
        Overall Progress
      </span>

      <div class="flex w-full h-full relative bg-stone-700 justify-center rounded-full overflow-hidden">
        <span class="absolute h-full left-0 bg-purple-700 transition-all" :style="innerProgressStyle" />

        <span class="z-10">
          {{ Math.round(progress * 10000) / 100 }}%
        </span>
      </div>
    
      <span class="hidden md:flex text-right xl:whitespace-nowrap">
        Overall Progress
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useDataStore } from '~/store/data';
import { useProgressStore } from '~/store/progress';

const progressStore = useProgressStore()
const { completedQuests } = storeToRefs(progressStore)
const dataStore = useDataStore()
const innerProgressStyle = reactive({
  width: "0%"
})
const totalRef = ref(0)

Object.entries(completedQuests.value).forEach(([id, value]) => {
  if (value) {
    totalRef.value += 1
  }
})

watch(
  completedQuests,
  (newValue) => {
    let total = 0

    Object.entries(newValue).forEach(([id, value]) => {
      if (value) {
        total += 1
      }
    })

    totalRef.value = total
  },
  { deep: true }
)

const progress = computed(() => totalRef.value / dataStore.getQuests().length)

innerProgressStyle.width = `${Math.round(progress.value * 100)}%`

watch(
  progress,
  () => {
    innerProgressStyle.width = `${Math.round(progress.value * 100)}%`
  },
)
</script>
