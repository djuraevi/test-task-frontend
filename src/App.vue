<script setup lang="ts">
import { ref } from 'vue'
import type { Item } from '@/types'
import { userItems, availableItems } from '@/data'

const selectedUserItems = ref<Item[]>([])
const selectedAvailableItem = ref<Item | null>(null)


function toggleUserItem(item: Item): void {
  const index = selectedUserItems.value.findIndex(
      (i: Item) => i.id === item.id
  )

  if (index !== -1) {
    selectedUserItems.value.splice(index, 1)
    return
  }

  if (selectedUserItems.value.length < 6) {
    selectedUserItems.value.push(item)
  }
}

function selectAvailableItem(item: Item): void {
  selectedAvailableItem.value = item
}

function isUserItemSelected(item: Item): boolean {
  return selectedUserItems.value.some(
      (i: Item) => i.id === item.id
  )
}

function isAvailableItemSelected(item: Item): boolean {
  return selectedAvailableItem.value?.id === item.id
}
</script>


<template>
  <main>

    <section class="top">

      <div class="border">
        <p>selected: {{ selectedUserItems.length }} / 6</p>

        <ul>
          <li
              v-for="item in selectedUserItems"
              :key="item.id"
          >
            {{ item.name }}
          </li>
        </ul>
      </div>

      <div class="border">
        <p v-if="selectedAvailableItem">{{ selectedAvailableItem.name }}</p>
        <p v-else>Nothing selected</p>
      </div>

    </section>

    <section class="bottom">

      <div class="border">
        <ul>
          <li
              v-for="item in userItems"
              :key="item.id"
              @click="toggleUserItem(item)"
              :class="{
              active: isUserItemSelected(item)
            }"
          >
            {{ item.name }}
          </li>
        </ul>
      </div>

      <div class="border">
        <ul>
          <li
              v-for="item in availableItems"
              :key="item.id"
              @click="selectAvailableItem(item)"
              :class="{
              active: isAvailableItemSelected(item)
            }"
          >
            {{ item.name }}
          </li>
        </ul>
      </div>

    </section>

  </main>
</template>