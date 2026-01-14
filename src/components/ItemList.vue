<script setup lang="ts">

import {Item} from "@/types";

defineProps<{
  items: Item[]
  isActive: (item: Item) => boolean
}>()

const emit = defineEmits<{
  (e: 'select', item: Item): void
}>()

</script>

<template>
  <div class="border">
    <ul>
      <li
          v-for="item in items"
          :key="item.id"
          @click="emit('select', item)"
          :class="{
              active: isActive(item)
            }"
      >
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>