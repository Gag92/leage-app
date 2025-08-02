<script setup lang="ts">

import { ref, watch } from 'vue'

import { type Params, type League, getAll } from "@/queries";
import Leagues from "@/components/Leagues.vue";
import SearchBar from "@/components/SearchBar.vue";
import { useQuery } from "@tanstack/vue-query";

const {
  data: list,
} = useQuery({
  queryKey: ['leagues'],
  queryFn: getAll,
  staleTime: 500,
});

const updatedList = ref<League[]>([]);

function handleUpdate(val: Params) {
  updatedList.value = (list.value as League[])?.filter(
    item => item.strSport === val.type
  ).filter(item => item.strLeague.toLocaleLowerCase().includes(val.query.toLocaleLowerCase()))
}

function handleReset() {
  updatedList.value = list.value as League[];
}

watch(list, (val) => {
  if (val) {
    updatedList.value = val;
  }
});
</script>

<template>
  <div class="wrapper">
    <SearchBar @update="handleUpdate" @reset="handleReset"/>

    <Leagues :list="updatedList"/>
  </div>
</template>

<style scoped>


@media (min-width: 1024px) {

}
</style>
