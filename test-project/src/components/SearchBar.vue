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
  emit('update', {query: query.value, type: select.value});
}

function reset() {
  select.value = '';
  query.value = '';
  emit('reset')
}
</script>

<template>
  <div class="search-bar">
    <el-input
      v-model="query"
      placeholder="Please input"
      class="input-with-select"
      @change="handleInput"
    >
      <template #prepend>
        <el-select v-model="select"
                   class="select-filter"
                   placeholder="Select"
                   style="width: 115px"
                   @change="handleFilters">
          <el-option label="Basketball" value="Basketball"/>
          <el-option label="Soccer" value="Soccer"/>
          <el-option label="Motorsport" value="Motorsport"/>
        </el-select>
      </template>
      <template #append>
        <div class="append-buttons">
          <el-button
            @click="submitSearch"
            :disabled="!select && !query"
          >
            Apply
          </el-button>
          <el-button @click="reset">Reset</el-button>
        </div>
      </template>
    </el-input>
  </div>
</template>

<style lang="scss" scoped>
.search-bar {
  margin-bottom: 16px;

  .input-with-select {
    width: 100%;

    .select-filter {
      min-width: 115px;
    }

    .append-buttons {
      display: flex;
      gap: 0.5rem;

      > .el-button {
        width: 120px;
      }
    }
  }

  @media (max-width: 600px) {
    .input-with-select {
      flex-direction: column;

      .append-buttons {
        flex-direction: column;
        width: 100%;

        .el-button {
          width: 100%;
        }
      }

      .select-filter {
        width: 100%;
      }
    }
    .el-input__inner {
      width: 100%;
    }
  }
} </style>
