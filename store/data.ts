import { defineStore } from 'pinia'

import data from "assets/data.json"
import Quest from '~/components/panel/quest.vue'

export const useDataStore = defineStore('dataStore', () => {
  let cache = [] as Quest[]
  const searchTerm = ref('')
  const category = ref('')
  const isFiltering = ref(false)
  const sidebarExpanded = ref(false)
  const statusFilter = ref('') // this filter isnt handled here as this has no access to the progress store, though this is still storing the filter. see index.vue
  // ^ why keep data and progress store separate? because dataStore is just a global store, which progress store actually gets saved to local storage
  // ^ why not save data store too then? too much data to store.... data.json is giant.

  data.quests.forEach(
    quest => {
      cache.push({...quest, id: quest.pos + "_" + quest.name.replace(/[^a-zA-Z ]/g, "").toLowerCase() + "_" + quest.category})
    }
  )

  cache = cache.sort((a, b) => {
    if (a.pos < b.pos) {
      return -1
    } else if (a.pos > b.pos) {
      return 1
    }

    return 0
  })

  const currentQuests = ref([...cache] as Quest[])

  function getData() {
    return data
  }

  function getCategories() {
    return data.categories
  }

  function getQuests() {
    return cache
  }

  function setSidebarExpanded(value: boolean) {
    sidebarExpanded.value = value
  }

  function setSearchTerm(term: string) {
    searchTerm.value = term
    applySearch()
  }

  function setCategory(categoryId: string) {
    category.value = categoryId
    applySearch()
  }

  function setStatus(status: string) {
    statusFilter.value = status
  }

  function filterBySearch(array: Quest[]) {
    return array.filter(
      quest => {
        return quest.name.toLowerCase().includes(searchTerm.value.toLowerCase())
      }
    )
  }

  function filterByCategory(array: Quest[]) {
    return array.filter(
      quest => {
        return quest.category.startsWith(category.value)
      }
    )
  }

  function applySearch() {
    let questArray = cache

    if (searchTerm.value) {
      questArray = filterBySearch(questArray)
      isFiltering.value = true
    }

    if (category.value) {
      questArray = filterByCategory(questArray)
      isFiltering.value = true
    }

    if (!searchTerm.value && !category.value) {
      isFiltering.value = false
    }

    currentQuests.value = questArray.sort((a, b) => {
      if (a.pos < b.pos) {
        return -1
      } else if (a.pos > b.pos) {
        return 1
      }

      return 0
    })
  }

  function resetFilters() {
    searchTerm.value = ''
    category.value = ''
    statusFilter.value = ''
    applySearch()
  }

  return {
    currentQuests,
    category,
    searchTerm,
    statusFilter,
    sidebarExpanded,
    setStatus,
    setSidebarExpanded,
    getData,
    getCategories,
    getQuests,
    setSearchTerm,
    setCategory,
    resetFilters
  }
})
