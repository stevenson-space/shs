<template>
  <div v-if="minimal" class="minimal">
    <div class="time" :class="{ long: !live }">{{ live ? countdown : range || scheduleType }}</div>
    <div v-if="live || range" class="detail">{{ live ? (inSchool ? period : nextDay) : scheduleType }}</div>
  </div>

  <div v-else class="timer" :class="{ 'full-screen': fullScreenMode }">
    <div class="day">
      <button type="button" class="arrow" aria-label="Previous day" @click="$emit('previous')">
        <font-awesome-icon :icon="faChevronLeft" fixed-width />
      </button>
      <div class="date">{{ date }}</div>
      <button type="button" class="arrow" aria-label="Next day" @click="$emit('next')">
        <font-awesome-icon :icon="faChevronRight" fixed-width />
      </button>
    </div>

    <div class="body">
      <template v-if="live">
        <div class="time">{{ countdown }}</div>

        <template v-if="inSchool">
          <div class="detail">{{ period }}</div>
          <div class="schedule">{{ scheduleType }}</div>
        </template>

        <template v-else>
          <div class="detail">{{ nextDay }}</div>
          <div v-if="range" class="day-range">{{ range }}</div>
          <div class="schedule">{{ scheduleType }}</div>
        </template>
      </template>

      <template v-else>
        <template v-if="range">
          <div class="time range">{{ range }}</div>
          <div class="detail">{{ scheduleType }}</div>
        </template>
        <div v-else class="name">{{ scheduleType }}</div>
        <router-link to="/" class="live-link">Back to today</router-link>
      </template>
    </div>

    <div v-if="live && inSchool" class="period-progress">
      <span>{{ periodTimes[0] }}</span>
      <div
        class="track"
        role="progressbar"
        aria-label="Period progress"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuenow="Math.round(progress * 100)"
      >
        <div class="fill-clip">
          <div class="fill" :style="{ transform: `translateX(${progress * 100}%)` }" />
        </div>
        <div class="logo-slider" :style="{ transform: `translateX(${progress * 100}%)` }">
          <img :src="patriot" class="logo" alt="">
        </div>
      </div>
      <span>{{ periodTimes[1] }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import patriot from '@/assets/patriots/patriot.png';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

const {
  date, live, inSchool, countdown, range, period, progress, nextDay, scheduleType, fullScreenMode = false, minimal = false,
} = defineProps<{
  date: string;
  live: boolean;
  inSchool: boolean;
  countdown: string;
  range: string;
  period: string;
  progress: number;
  nextDay: string | null;
  scheduleType: string;
  fullScreenMode?: boolean;
  minimal?: boolean;
}>();

defineEmits<{ previous: []; next: [] }>();

const periodTimes = computed(() => range.split(' – '));
</script>

<style lang="sass" scoped>
@import '@/styles/style.sass'

.minimal
  color: var(--header-accent)
  text-align: center

  .time
    font-size: min(38vh, 22vw)
    font-weight: 700
    line-height: 1.3
    letter-spacing: -.02em
    font-variant-numeric: tabular-nums
    &.long
      font-size: min(20vh, 10vw)

  .detail
    font-size: min(7vh, 6vw)
    font-weight: 600
    text-wrap: balance

.timer
  font-size: 16px
  box-sizing: border-box
  width: min(30em, 100%)
  min-height: 18em
  padding: 1.25em 1.75em 1.75em
  border-radius: 1.5em
  background-color: var(--background)
  color: var(--secondary)
  display: flex
  flex-direction: column
  align-items: center
  text-align: center

  .day
    display: flex
    align-items: center
    justify-content: space-between
    width: 100%
    +mobile-small
      min-height: 3.25em

  .body
    flex-grow: 1
    display: flex
    flex-direction: column
    align-items: center
    justify-content: center
    width: 100%

  .date
    font-size: 1.15em
    font-weight: 600

  .arrow
    width: 44px
    height: 44px
    padding: 0
    border: none
    border-radius: 50%
    background: none
    color: inherit
    font-size: 1em
    cursor: pointer
    transition: background-color .15s
    +can-hover
      &:hover
        background-color: rgba(127, 127, 127, .3)
    &:focus-visible
      outline: 2px solid currentColor

  .time
    font-size: 5.5em
    font-weight: 700
    line-height: 1.3
    letter-spacing: -.02em
    white-space: nowrap
    font-variant-numeric: tabular-nums
    +mobile-small
      font-size: min(4.5em, 18vw)
    &.range
      font-size: 4em
      +mobile-small
        font-size: 2.75em

  .name
    max-width: 100%
    margin: .3em 0
    font-size: 2.5em
    font-weight: 700
    line-height: 1.2
    overflow-wrap: anywhere
    text-wrap: balance
    +mobile-small
      font-size: 2em

  .detail
    font-size: 1.15em
    text-wrap: balance
    +mobile-small
      font-size: 1em

  .period-progress
    display: flex
    align-items: center
    gap: 1.1em
    width: 100%
    margin-top: .5em
    font-weight: 600
    font-variant-numeric: tabular-nums

  .track
    position: relative
    flex-grow: 1
    height: .5em
    border-radius: 100px
    &::before
      content: ''
      position: absolute
      inset: 0
      border-radius: inherit
      background-color: var(--accent)
      opacity: .2

  .fill-clip
    position: absolute
    inset: 0
    border-radius: inherit
    overflow: hidden

  .fill, .logo-slider
    position: absolute
    top: 0
    right: 100%
    width: 100%
    height: 100%
    transition: transform 1s linear
    will-change: transform

  .fill
    background-color: var(--accent)

  .logo
    position: absolute
    top: 50%
    left: 100%
    height: 2.1em
    max-width: none
    transform: translate(-50%, -50%)

  .day-range
    margin-top: .25em
    font-variant-numeric: tabular-nums

  .schedule
    font-size: .95em

  .live-link
    margin-top: 1em
    padding: .5em 1.1em
    border: 1.5px solid currentColor
    border-radius: 100px
    color: var(--accent)
    font-weight: 600
    text-decoration: none
    +can-hover
      &:hover
        background-color: rgba(127, 127, 127, .3)
    &:focus-visible
      outline: 2px solid currentColor
      outline-offset: 2px

  &.full-screen
    font-size: 3vh
    min-height: 21.5em
    .time
      font-size: min(7.5em, 20vw)
      &.range
        font-size: min(4em, 11vw)
</style>
