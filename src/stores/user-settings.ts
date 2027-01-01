import { defineStore } from "pinia";
import { ref } from "vue";

export const timerStyles = ['card', 'circle'] as const;
export type TimerStyle = typeof timerStyles[number];

export default defineStore("grades", () => {
  const grade = ref('None');
  const showPWCSchedule = ref(true);
  const timerStyle = ref<TimerStyle>('card');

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

  return {
    grade,
    showPWCSchedule,
    timerStyle,
    initializeGrade,
    initializeShowPWCSchedule,
    initializeTimerStyle,
    setGrade,
    setShowPWCSchedule,
    setTimerStyle,
  };
});
