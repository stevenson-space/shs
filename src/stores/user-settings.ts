import { defineStore } from "pinia";
import { ref } from "vue";

export const timerStyles = ['card', 'circle'] as const;
export type TimerStyle = typeof timerStyles[number];

export const fullScreenStyles = ['standard', 'minimal'] as const;
export type FullScreenStyle = typeof fullScreenStyles[number];

export default defineStore("grades", () => {
  const grade = ref('None');
  const showPWCSchedule = ref(true);
  const timerStyle = ref<TimerStyle>('card');
  const fullScreenStyle = ref<FullScreenStyle>('standard');

  function initializeGrade(): void {
    if (localStorage.grade) {
      setGrade(localStorage.grade);
    }
  }

  function initializeShowPWCSchedule(): void {
    if (localStorage.showPWCSchedule) {
      setShowPWCSchedule(localStorage.showPWCSchedule === 'true');
    }
  }

  function initializeTimerStyle(): void {
    if (timerStyles.includes(localStorage.timerStyle)) {
      setTimerStyle(localStorage.timerStyle);
    }
  }

  function initializeFullScreenStyle(): void {
    if (fullScreenStyles.includes(localStorage.fullScreenStyle)) {
      setFullScreenStyle(localStorage.fullScreenStyle);
    }
  }

  function setGrade(value: string): void {
    grade.value = value;
    localStorage.grade = value;
  }

  function setShowPWCSchedule(value: boolean): void {
    showPWCSchedule.value = value;
    localStorage.showPWCSchedule = value;
  }

  function setTimerStyle(value: TimerStyle): void {
    timerStyle.value = value;
    localStorage.timerStyle = value;
  }

  function setFullScreenStyle(value: FullScreenStyle): void {
    fullScreenStyle.value = value;
    localStorage.fullScreenStyle = value;
  }

  return {
    grade,
    showPWCSchedule,
    timerStyle,
    fullScreenStyle,
    initializeGrade,
    initializeShowPWCSchedule,
    initializeTimerStyle,
    initializeFullScreenStyle,
    setGrade,
    setShowPWCSchedule,
    setTimerStyle,
    setFullScreenStyle,
  };
});
