'use client';

import { useState, useEffect } from 'react';

export default function IntentProcessing({ steps, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  useEffect(() => {
    if (!steps || steps.length === 0) return;

    const processSteps = async () => {
      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 2000)); // 2 second delay
        setCompletedSteps(prev => [...prev, i]);
        setCurrentStep(i + 1);
      }

      // Call onComplete after all steps are done
      setTimeout(() => {
        onComplete?.();
      }, 500);
    };

    processSteps();
  }, [steps, onComplete]);

  if (!steps || steps.length === 0) return null;

  return (
    <div className="my-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-blue-200 dark:border-gray-600">
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${
              completedSteps.includes(index) 
                ? 'bg-green-500 text-white scale-110' 
                : currentStep === index 
                ? 'bg-blue-500 animate-pulse' 
                : 'bg-gray-200 dark:bg-gray-600'
            }`}>
              {completedSteps.includes(index) ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              ) : (
                <div className="w-2 h-2 bg-current rounded-full" />
              )}
            </div>
            <span className={`text-sm font-medium transition-colors duration-300 ${
              completedSteps.includes(index) 
                ? 'text-green-700 dark:text-green-300' 
                : currentStep === index 
                ? 'text-blue-700 dark:text-blue-300' 
                : 'text-gray-500 dark:text-gray-400'
            }`}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
