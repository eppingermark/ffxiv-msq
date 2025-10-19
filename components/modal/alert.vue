<template>
  <Teleport to="body">
    <div v-if="actualVisibility" class="fixed h-screen w-screen top-0 left-0 z-30 bg-black bg-opacity-30 flex items-center justify-center transition-opacity" :style="modalStyle">
      <div class="p-4 bg-stone-700 rounded-t-xl md:rounded-xl flex flex-col gap-8 md:gap-4 w-full md:w-fit max-w-xl absolute md:relative bottom-0 pb-16 md:pb-4">

        <div class="text-white text-3xl font-bold">
          <slot name="title">//Modal Title//</slot>
        </div>

        <div class="text-white">
          <slot name="body">//Modal Body// hey idiot the // should prob tell u to change this</slot>
        </div>

        <div
          class="text-white grid grid-cols-2 gap-8 md:ml-16"
        >
          <slot name="footer">
            <div v-if="!props.showYesButton"><!--Spacer for grid--></div>

            <button class="rounded-lg p-2 transition-colors border-2 border-red-500 hover:bg-red-500" @click="onClickCancel">
              <slot name="footer-cancel">
                // footer cancel button //
              </slot>
            </button>

            <button v-if="props.showYesButton" class="rounded-lg p-2 transition-colors bg-purple-600 hover:bg-purple-900" @click="emit('yes')">
              <slot name="footer-yes">
                // footer yes button //
              </slot>
            </button>
          </slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
const actualVisibility = ref(false)
const emit = defineEmits(['yes', 'cancel'])
const props = withDefaults(defineProps<{showYesButton?: boolean}>(), {showYesButton: true})
const model = defineModel<boolean>({ default: false })
const modalStyle = reactive({'opacity': 0})

watch(model, (newValue) => {
  if (newValue) {
    actualVisibility.value = true
    setTimeout(() => modalStyle.opacity = 1, 100)
  } else {
    modalStyle.opacity = 0
    emit('cancel')

    setTimeout(() => {
      actualVisibility.value = false
    }, 150)
  }
})

const onClickCancel = () => {
  model.value = false
}
</script>
