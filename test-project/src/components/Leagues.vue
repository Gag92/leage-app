<script setup lang="ts">
import { computed, ref } from "vue";
import {
  getBadgeById,
  type League,
  type Season,
} from "@/queries";
import { useQuery } from "@tanstack/vue-query";

defineProps<{
  list: League[]
}>()

const selectedId = ref<string | null>(null);
const lastFetchedId = ref<string | null>(null);

const {
  data: seasons,
  isFetching,
  isError,
  refetch,
} = useQuery({
  queryKey: ['seasons', selectedId.value],
  queryFn: () => getBadgeById(selectedId.value!),
  enabled: false,
  staleTime: 5 * 60 * 1000,
});

const badge = computed<Season | undefined>(() => {
  return seasons.value?.[0];
});

function checkBadge(id: string) {
  if (id !== lastFetchedId.value) {
    selectedId.value = id;
    lastFetchedId.value = id;
    refetch();
  }
}
</script>

<template>
  <div class="league-wrapper">
    <div v-for="item of list" :key="item.idLeague" @click="checkBadge(item.idLeague)">
      <div class="league-item">
        <div>{{ item.strLeague }}</div>
        <div>{{ item.strSport }}</div>
        <div>{{ item.strLeagueAlternate }}</div>

        <div v-if="selectedId === item.idLeague">
          <div v-if="isFetching">Loading...</div>
          <div v-else-if="isError">Error</div>
          <div v-else-if="badge && badge.strBadge">
            <img class="image" :src="badge.strBadge" :alt="badge.strSeason"/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

.league-wrapper {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px;
}

.league-item {
  width: 200px;
  height: 300px;
  background-color: #ebffe5;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  text-align: center;
  cursor: pointer;
  padding: 20px;

  &:hover {
    background-color: #defcd5;
  }

  .image {
    width: 100px;
  }
}

</style>
