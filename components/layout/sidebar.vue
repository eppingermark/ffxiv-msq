<template>
  <aside
    class="
      absolute
      top-0
      h-screen
      -left-full
      w-72
      md:w-64
      z-30
      bg-stone-800
      md:bg-transparent
      shadow-xl
      md:shadow-none
      md:z-0
      md:left-0
      overflow-x-hidden
      text-neutral-50
      p-4
      flex
      flex-col
      gap-8
      overflow-y-auto
      custom-sidebar
      transition-all
    "
    :style="sidebarStyle"
  >
    <div class="w-full text-3xl md:text-4xl justify-between font-bold select-none flex whitespace-nowrap">
      FFXIV-MSQ

      <Icon name="ph:x" class="md:hidden" @click="dataStore.setSidebarExpanded(false)" />
    </div>

    <div class="flex flex-col gap-4">
      <span class="text-xl select-none">
        Filter by Search
      </span>

      <input class="bg-stone-800 outline-none border border-stone-600 p-2 rounded-md focus:border-purple-600 transition-colors" v-model="search">
    </div>

    <div class="flex flex-col gap-4">
      <span class="text-xl select-none">
        Filter By Expansion
      </span>

      <div
        v-for="(category, id) in categories"
        class="p-2 rounded-lg transition-colors hover:bg-stone-700"
        :class="{'bg-stone-700': expandedExpansion == id}"
      >
        <span class="text-lg flex justify-between">
          <span
            :class="{'text-purple-600': currentSearchCategory == id}"
            class="cursor-pointer hover:underline"
            @click="filterCategory(id)"
          >
            {{ category.title }}
          </span>

          <Icon
            class="cursor-pointer transition-transform"
            :class="{
              'rotate-180': expandedExpansion == id
            }"
            name="ph:caret-down"
            @click="expandCategory(id)"
          />
        </span>

        <div class="pl-4 overflow-hidden transition-all" :style="{'max-height': expandedExpansion == id ? '200px' : '0'}">
          <div
            v-for="(subcat, subcatId) in category.sub"
            :class="{'text-purple-600': currentSearchCategory == id + ':' + subcatId}"
            class="cursor-pointer flex flex-row gap-2 custom-subcat"
            @click="filterCategory(id + ':' + subcatId)"
          >
            <div>
              ╰
            </div>

            <div>
              {{ subcat }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-4">
      <span class="text-xl select-none">
        Filter By Status
      </span>

      <div class="flex flex-col gap-4">
        <button
          :class="{
            'bg-stone-600 hover:bg-stone-700': statusFilter != 'complete',
            'bg-purple-600 hover:bg-purple-900': statusFilter == 'complete'
          }"
          class="rounded-lg p-2 transition-colors"
          @click="setStatusComplete"
        >
          Filter Complete
        </button>

        <button
          :class="{
            'bg-stone-600 hover:bg-stone-700': statusFilter != 'incomplete',
            'bg-purple-600 hover:bg-purple-900': statusFilter == 'incomplete'
          }"
          class="rounded-lg p-2 transition-colors"
          @click="setStatusIncomplete"
        >
          Filter Incomplete
        </button>
      </div>
    </div>

    <button class="rounded-lg p-2 transition-colors border-2 border-red-500 hover:bg-red-500" @click="dataStore.resetFilters">
      Reset Filters
    </button>

    <div class="flex flex-col gap-2">
      <button class="mt-auto border-2 border-stone-800 p-2 rounded-lg transition-colors hover:border-stone-600">
        Settings
      </button>

      <button class="mt-auto border-2 border-stone-800 p-2 rounded-lg transition-colors hover:border-stone-600" @click="openAbout">
        About

        <ModalAlert v-model="aboutState" :show-yes-button="false">
          <template #title>
            About
          </template>

          <template #body>
            Website made by Chloe (Surgedevs on various platforms)

            <div class="flex flex-col my-4 whitespace-normal">
              Contact:
              <span class="whitespace-nowrap">
                surgedevs<Icon name="ph:at" class="relative -bottom-px left-px" title="icon due to email scrapers"/>pm.me
              </span> or <span class="whitespace-nowrap">
                me<Icon name="ph:at" class="relative -bottom-px left-px" title="icon due to email scrapers" />surgedevs.com
              </span>

              Discord: @surgedevs
            </div>

            This wouldnt have been possible without the work of the amazing people over at <a href="https://ffxiv.consolegameswiki.com" class="text-purple-400">https://ffxiv.consolegameswiki.com</a>!
            <br>Furthermore thanks to <a href="https://ffxiv-progress.com" class="text-purple-400">https://ffxiv-progress.com</a> for the inspiration!
            <br>Thanks to Square Enix and the entire Final Fantasy XIV team!
            <br>And lastly, thank you for checking out this site!
          </template>

          <template #footer-cancel>
            Close
          </template>
        </ModalAlert>
      </button>
    </div>
  </aside>
</template>

<script lang="ts" setup>
import { useDataStore } from '~/store/data';

const dataStore = useDataStore()
const { category: currentSearchCategory, statusFilter, searchTerm, sidebarExpanded } = storeToRefs(dataStore)
const categories: Record<string, Category> = dataStore.getCategories()
const search = ref('')
const sidebarStyle = reactive({left: ''})

watch(
  sidebarExpanded,
  (newValue) => {
    if (!newValue) {
      sidebarStyle.left = ""

      return
    }

    sidebarStyle.left = "0"
  }
)

watch(
  search,
  (newTerm) => {
    dataStore.setSearchTerm(newTerm)
  }
)

watch(
  searchTerm,
  newTerm => {
    if (newTerm == '') {
      search.value = ''
    }
  }
)

const expandedExpansion = ref("arr")

const expandCategory = (newCat: string) => {
  expandedExpansion.value = newCat
}

const aboutState = ref(false)

const openAbout = () => {
  aboutState.value = true
}

const filterCategory = (category: string) => {
  dataStore.setCategory(category)
}

const setStatusComplete = () => {
  if (statusFilter.value == 'complete') {
    dataStore.setStatus('')
  } else {
    dataStore.setStatus('complete')
  }
}

const setStatusIncomplete = () => {
  if (statusFilter.value == 'incomplete') {
    dataStore.setStatus('')
  } else {
    dataStore.setStatus('incomplete')
  }
}
</script>

<style>
.custom-sidebar {
  direction: rtl;
}

.custom-sidebar > * {
  direction: ltr;
}

.custom-subcat:hover > :last-child {
  text-decoration: underline;
}
</style>
