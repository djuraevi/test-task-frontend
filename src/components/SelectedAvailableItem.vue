<script setup lang="ts">
import {Item} from "@/types";

defineProps<{
  item: Item | null
}>()

</script>

<template>
  <div class="border">
    <p v-if="item">{{ item.name }}</p>
    <p v-else>Nothing selected</p>
  </div>
</template>
