<template>
  <card v-if="show" class="card">
    <div class="title">Libraries</div>
    <div class="libraries">
      <div v-for="{ name, status, detail } in libraries" :key="name">
        <div class="name">{{ name }}</div>
        <div class="status">{{ status }}</div>
        <div class="detail">{{ detail }}</div>
      </div>
    </div>
    <a class="link" href="https://docs.google.com/forms/d/e/1FAIpQLSfuUtBcvAd9fV4N3hMXQ3jjVmvL54EA5eBg_jCKa205IcCwEA/viewform" target="_blank" rel="noopener noreferrer">Reserve an ILC study room</a>
  </card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import useClockStore from '@/stores/clock';
import Card from '@/components/Card.vue';
import { isSummerBreak, libraryStatus } from '@/utils/library-hours';

const clockStore = useClockStore();

const show = computed(() =>
  clockStore.clockMode === 'current'
  && clockStore.bell.isSchoolDay
  && clockStore.bell.type !== 'Summer'
  && !isSummerBreak(clockStore.bell.date));

const libraries = computed(() => [
  { name: 'ILC', closes: '18:30' },
  { name: 'ELC', closes: '16:00' },
].map(({ name, closes }) => ({
  name,
  ...(libraryStatus(clockStore.bell, closes) ?? { status: 'Hours vary', detail: 'today' }),
})));
</script>

<style lang="sass" scoped>
.card
  text-align: center

.title
  font-size: 1.5em
  margin: 15px 0

.libraries
  display: grid
  grid-template-columns: 1fr 1fr
  margin: 0 8px
  padding: 10px 0
  border-top: var(--accent) 1px solid

.name
  color: var(--accent)
  font-weight: bold
  font-size: .85em

.status
  margin: 5px 0
  font-size: 1.25em
  font-variant-numeric: tabular-nums

.detail
  font-size: .85em
  text-wrap: balance

.link
  display: block
  padding: 5px 8px 15px
  color: var(--accent)
  font-size: .9em
</style>
