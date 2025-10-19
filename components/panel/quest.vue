<template>
  <div class="p-4 bg-stone-800 text-stone-50 rounded-md flex flex-col gap-4">
    <a
      class="text-xl font-bold text-center flex flex-row gap-4 whitespace-break-spaces items-center transition-colors hover:text-purple-600 eorzeadb_link"
      :href="props.data.eorzeadb"
    >
      <img src="assets/img/msq.png">

      {{ props.data.name }} ({{ props.data.level }})
    </a>

    <span class="text-stone-400">
      {{ category.title }} / {{ subcategory }}
    </span>

    <div class="flex flex-col gap-4">
      <h2 class="text-lg">Location</h2>

      <div class="flex flex-col pl-4">
        {{ props.data.giver }}

        <div class="text-stone-400">
          {{ props.data.location }}
        </div>
      </div>
    </div>

    <div v-if="props.data.unlocks.length >= 1" class="flex flex-col gap-4">
      <h2 class="text-lg">Unlocks</h2>

      <div class="flex flex-row flex-wrap gap-4 pl-4">
        <img
          v-for="item in props.data.unlocks"
          :src="item.img"
          :href="item.eorzeadb"
          :alt="item.name"
          class="w-12 eorzeadb_link"
        >
      </div>
    </div>

    <div v-if="props.data.rewards.length >= 1" class="flex flex-col gap-4">
      <h2 class="text-lg">Rewards</h2>

      <div v-if="nonOptionals.length >= 1" class="flex flex-row flex-wrap gap-4 pl-4">
        <img
          v-for="item in nonOptionals"
          :src="item.img"
          :href="'https://na.finalfantasyxiv.com/lodestone/playguide/db/item/' + item.eorzeadb",
          :alt="item.name"
          class="w-12 eorzeadb_link"
        >
      </div>

      <h3 v-if="optionals.length >= 1" class="pl-4">Pick one</h3>

      <div v-if="optionals.length >= 1" class="flex flex-row flex-wrap gap-4 pl-4">
        <img
          v-for="item in optionals"
          :src="item.img"
          :href="'https://na.finalfantasyxiv.com/lodestone/playguide/db/item/' + item.eorzeadb"
          :alt="item.name"
          class="w-12 eorzeadb_link"
        >
      </div>
    </div>

    <div class="mt-auto flex flex-row gap-4">
      <button
        class="rounded-lg p-2 transition-colors"
        :class="{
          'bg-stone-600 hover:bg-stone-700': getQuestCompleteRef(props.data.id || ''),
          'bg-purple-600 hover:bg-purple-900': !getQuestCompleteRef(props.data.id || '')
        }"
        style="flex: 1"
        @click="toggleRef"
      >{{ getQuestCompleteRef(props.data.id || '') ? 'Mark as Incomplete' : 'Mark as Complete' }}</button>

      <button
        v-if="!getQuestCompleteRef(props.data.id || '')"
        class="rounded-lg p-2 transition-colors flex justify-center items-center"
        :class="{
          'bg-stone-600 hover:bg-stone-700': getQuestCompleteRef(props.data.id || ''),
          'bg-purple-600 hover:bg-purple-900': !getQuestCompleteRef(props.data.id || '')
        }"
        style="flex: 0.15"
        @click="openFFModal"
      >
        <Icon name="ph:fast-forward" size="20" />
        <ModalAlert v-model="ffModal" @yes="onClickFF">
          <template #title>
            Are you sure?
          </template>

          <template #body>
            Are you sure you want to mark all quest up until "{{ props.data.name }}" as complete?
          </template>

          <template #footer-cancel>
            Cancel
          </template>

          <template #footer-yes>
            Mark as Complete
          </template>
        </ModalAlert>
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useDataStore } from '~/store/data';
import { useProgressStore } from '~/store/progress';

const props = defineProps<{
  data: Quest
}>()

const progressStore = useProgressStore()
const { getQuestCompleteRef } = storeToRefs(progressStore)
const dataStore = useDataStore()

const nonOptionals = ref(props.data.rewards.filter(item => !item.option))
const optionals = ref(props.data.rewards.filter(item => item.option))

const categories: Record<string, Category> = dataStore.getCategories()
const category = categories[props.data.category.split(':')[0]]
const subcategory = category.sub[props.data.category.split(':')[1]]

const toggleRef = () => {
  progressStore.setQuestCompleted(props.data.id || '', !getQuestCompleteRef.value(props.data.id || ''))
}

const ffModal = ref(false)

const openFFModal = () => {
  ffModal.value = true
}

const onClickFF = () => {
  ffModal.value = false

  const quests = dataStore.getQuests()
  const questsToComplete = [props.data.id] as string[]

  quests.forEach(quest => {
    if (quest.pos < props.data.pos) {
      questsToComplete.push(quest.id || '')
    }
  })

  questsToComplete.forEach(quest => {
    progressStore.setQuestCompleted(quest, true)
  })
}
</script>
