<script setup lang="ts">
import { userItems, availableItems } from '@/data'
import ItemList from '@/components/ItemList.vue'
import SelectedUserItems from '@/components/SelectedUserItems.vue'
import SelectedAvailableItem from '@/components/SelectedAvailableItem.vue'

import { useItemSelection } from '@/composables/useItemSelection'

const {
  selectedUserItems,
  selectedAvailableItem,
  toggleUserItem,
  selectAvailableItem,
  isUserItemSelected,
  isAvailableItemSelected
} = useItemSelection(6)


</script>

<template>
  <main>
    <section class="top">
      <SelectedUserItems
          :items="selectedUserItems"
          :max="6"
      />

      <SelectedAvailableItem
          :item="selectedAvailableItem"
      />
    </section>

    <section class="bottom">
      <ItemList
          :items="userItems"
          :is-active="isUserItemSelected"
          @select="toggleUserItem"
      />

      <ItemList
          :items="availableItems"
          :is-active="isAvailableItemSelected"
          @select="selectAvailableItem"
      />
    </section>
  </main>
</template>
