<template>
  <div class="w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-8 mb-8">
    <PanelQuest v-for="quest in visibleQuests" :key="quest.id" :data="quest" />
  </div>
</template>

<script lang="ts" setup>
import { useDataStore } from '~/store/data';
import { useProgressStore } from '~/store/progress';

const dataStore = useDataStore()
const progressStore = useProgressStore()
const { currentQuests, statusFilter } = storeToRefs(dataStore)

const visibleQuests = ref(currentQuests.value as Quest[])

function applyStatusFilter() {
  if (statusFilter.value == 'complete') {
    visibleQuests.value = currentQuests.value.filter(quest => {
      return progressStore.isQuestComplete(quest.id || '')
    })
  } else if (statusFilter.value == 'incomplete') {
    visibleQuests.value = currentQuests.value.filter(quest => {
      return !progressStore.isQuestComplete(quest.id || '')
    })
  } else {
    visibleQuests.value = currentQuests.value
  }
}

watch(statusFilter, () => applyStatusFilter())
watch(currentQuests, () => applyStatusFilter())

useHead({
  script: [
    { src: 'https://lds-img.finalfantasyxiv.com/pc/global/js/eorzeadb/loader.js?v3' }
  ]
})
</script>

<style>
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #292524;
}

::-webkit-scrollbar-thumb {
  background: #44403c;
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: #363430;
}
</style>
