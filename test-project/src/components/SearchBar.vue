<script setup lang="ts">

import { ref } from "vue";

const emit = defineEmits(['update', 'reset']);
const query = ref('');
const select = ref('');

function handleInput(e: string) {
  query.value = e;
}

function handleFilters(val: string) {
  select.value = val;
}

function submitSearch() {
  emit('update', { query: query.value, type: select.value });
}
function reset() {
  select.value = '';
  query.value = '';
  emit('reset')
}
</script>

<template>
  <div class="mt-4">
    <el-input
      v-model="query"
      placeholder="Please input"
      class="input-with-select"
      @change="handleInput"
    >
      <template #prepend>
        <el-select v-model="select" placeholder="Select" style="width: 115px" @change="handleFilters">
          <el-option label="Basketball" value="Basketball" />
          <el-option label="Soccer" value="Soccer" />
          <el-option label="Motorsport" value="Motorsport" />
        </el-select>
      </template>
      <template #append>
        <el-button style="width: 115px" @click="submitSearch" :disabled="!select && !query">Apply</el-button>
        <el-button style="width: 115px" @click="reset">Reset</el-button>
      </template>
    </el-input>
  </div>
</template>

<style scoped lang="scss">



</style>
