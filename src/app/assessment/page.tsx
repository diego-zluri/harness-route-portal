"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ASSESSMENT_QUESTIONS,
  type AssessmentAnswers,
  type AssessmentQuestion,
  getOtherAnswerKey,
  isQuestionAnswered,
} from "./questions";

function QuestionScreen({
  question,
  step,
  totalSteps,
  answers,
  onSelect,
  onOtherChange,
}: {
  question: AssessmentQuestion;
  step: number;
  totalSteps: number;
  answers: AssessmentAnswers;
  onSelect: (option: string) => void;
  onOtherChange: (value: string) => void;
}) {
  const selectedAnswer = answers[question.id];
  const otherText = answers[getOtherAnswerKey(question.id)] ?? "";

  return (
    <div className="w-full max-w-xl">
      <p className="text-sm font-medium text-neutral-500">{question.group}</p>
      <p className="mt-2 text-sm text-neutral-400">
        Question {step + 1} of {totalSteps}
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        {question.title}
      </h1>

      <ul className="mt-10 space-y-3">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option;

          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => onSelect(option)}
                className={`w-full rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors ${
                  isSelected
                    ? "border-neutral-900 bg-neutral-50 text-neutral-900"
                    : "border-neutral-200 text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50"
                }`}
              >
                {option}
              </button>

              {option === "Other" && question.allowOther && isSelected && (
                <label className="mt-3 block">
                  <span className="sr-only">{question.otherPlaceholder}</span>
                  <input
                    type="text"
                    value={otherText}
                    onChange={(event) => onOtherChange(event.target.value)}
                    placeholder={question.otherPlaceholder}
                    className="w-full rounded-md border border-neutral-200 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-neutral-900 focus:outline-none"
                    autoFocus
                  />
                </label>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CompletionScreen() {
  return (
    <div className="w-full max-w-xl text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
        Assessment Complete
      </h1>
      <p className="mt-4 text-base leading-relaxed text-neutral-600">
        Thank you for sharing how your delivery operation works.
      </p>

      <div className="mt-12 rounded-md border border-dashed border-neutral-200 px-8 py-16">
        <p className="text-sm font-medium text-neutral-500">
          Recommendations
        </p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
          Personalized route insights will appear here.
        </p>
      </div>
    </div>
  );
}

export default function AssessmentPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [answers, setAnswers] = useState<AssessmentAnswers>({});

  const totalSteps = ASSESSMENT_QUESTIONS.length;
  const question = ASSESSMENT_QUESTIONS[step];
  const progress = isComplete ? 100 : ((step + 1) / totalSteps) * 100;
  const canGoNext = question ? isQuestionAnswered(question, answers) : false;

  function handleSelect(option: string) {
    if (!question) {
      return;
    }

    setAnswers((previous) => ({
      ...previous,
      [question.id]: option,
      [getOtherAnswerKey(question.id)]:
        option === "Other" ? (previous[getOtherAnswerKey(question.id)] ?? "") : undefined,
    }));
  }

  function handleOtherChange(value: string) {
    if (!question) {
      return;
    }

    setAnswers((previous) => ({
      ...previous,
      [question.id]: "Other",
      [getOtherAnswerKey(question.id)]: value,
    }));
  }

  function handleBack() {
    if (isComplete) {
      setIsComplete(false);
      return;
    }

    if (step === 0) {
      router.push("/");
      return;
    }

    setStep((previous) => previous - 1);
  }

  function handleNext() {
    if (isComplete) {
      return;
    }

    if (!canGoNext) {
      return;
    }

    if (step === totalSteps - 1) {
      setIsComplete(true);
      return;
    }

    setStep((previous) => previous + 1);
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-white">
      <div className="w-full border-b border-neutral-100">
        <div className="h-1 w-full bg-neutral-100">
          <div
            className="h-1 bg-neutral-900 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
        {isComplete ? (
          <CompletionScreen />
        ) : (
          <QuestionScreen
            question={question}
            step={step}
            totalSteps={totalSteps}
            answers={answers}
            onSelect={handleSelect}
            onOtherChange={handleOtherChange}
          />
        )}
      </main>

      <footer className="border-t border-neutral-100 px-6 py-6">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            className="rounded-md border border-neutral-200 px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
          >
            Back
          </button>
          {!isComplete && (
            <button
              type="button"
              onClick={handleNext}
              disabled={!canGoNext}
              className="rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300"
            >
              {step === totalSteps - 1 ? "Finish" : "Next"}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
