import { defineStore } from 'pinia'
import type { Reactive } from 'vue'

export const useProgressStore = defineStore({
  id: 'ProgressStore',
  state: () => ({ completedQuests: reactive({} as Record<string, boolean>) }),
  persist: { storage: piniaPluginPersistedstate.localStorage() },
  actions: {
    setQuestCompleted(id: string, complete: boolean = true) {
      this.$patch(state => {
        state.completedQuests = {...state.completedQuests, [id]: complete }
      })
    },

    isQuestComplete(id: string) {
      return this.completedQuests[id]
    }
  },
  getters: {
    getQuestCompleteRef: (state) => {
      return (id: string) => {
        if (!state.completedQuests[id]) {
          state.completedQuests[id] = false
        }

        return state.completedQuests[id]
      }
    }
  }
})
