import { ref } from 'vue'

import {Item} from "@/types";

export function useItemSelection(maxUserItems = 6) {
    const selectedUserItems = ref<Item[]>([])
    const selectedAvailableItem = ref<Item | null>(null)

    function toggleUserItem(item: Item): void {
        const index = selectedUserItems.value.findIndex(
            i => i.id === item.id
        )

        if (index !== -1) {
            selectedUserItems.value.splice(index, 1)
            return
        }

        if (selectedUserItems.value.length < maxUserItems) {
            selectedUserItems.value.push(item)
        }
    }

    function selectAvailableItem(item: Item): void {
        selectedAvailableItem.value = item
    }

    function isUserItemSelected(item: Item): boolean {
        return selectedUserItems.value.some(
            i => i.id === item.id
        )
    }

    function isAvailableItemSelected(item: Item): boolean {
        return selectedAvailableItem.value?.id === item.id
    }

    return {
        selectedUserItems,
        selectedAvailableItem,
        toggleUserItem,
        selectAvailableItem,
        isUserItemSelected,
        isAvailableItemSelected
    }
}
