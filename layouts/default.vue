<template>
  <div class="relative h-screen">
    <LayoutNavbar />
    <LayoutSidebar />

    <div class="md:ml-64 custom-main overflow-auto bg-stone-900 rounded-t-xl md:rounded-tr-none p-8 relative shadow-inner">
      <slot />
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

<style>
.custom-main {
  height: calc(100% - 4rem);
}

.custom-main::before {
  content: '';
  position: fixed;
  pointer-events: none;
  border-top-left-radius: 0.75rem;
  border-top-right-radius: 0.75rem;
  bottom: 0;
  left: 0;
  width: 100%;
  height: calc(100% - 6rem);
  z-index: 20;
  box-shadow: inset 0 2px 10px 0 rgb(29, 26, 25);
}

@media (min-width: 768px) {
  .custom-main::before {
    left: initial;
    right: 0;
    height: calc(100% - 4rem);
    width: calc(100% - 16rem);
    border-top-right-radius: 0;
  }
}
</style>
