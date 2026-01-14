<script setup lang="ts">
import {Item} from "@/types";

defineProps<{
  items: Item[]
  max: number
}>()
</script>

<template>
  <div class="border">
    <p>selected: {{ items.length }} / {{ max }}</p>

    <ul>
      <li
          v-for="item in items"
          :key="item.id"
      >
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>
