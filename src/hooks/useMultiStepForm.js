import { useState } from 'react';

export function useMultiStepForm(totalSteps, initialData) {
  const [stepIndex, setStepIndex] = useState(0);
  const [data, setData] = useState(initialData);

  function updateData(fields) {
    setData((prev) => ({ ...prev, ...fields }));
  }

  function next() {
    setStepIndex((i) => Math.min(i + 1, totalSteps - 1));
  }

  function back() {
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  function reset() {
    setStepIndex(0);
    setData(initialData);
  }

  return {
    stepIndex,
    isFirstStep: stepIndex === 0,
    isLastStep: stepIndex === totalSteps - 1,
    data,
    updateData,
    next,
    back,
    reset,
  };
}
