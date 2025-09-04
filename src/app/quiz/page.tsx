'use client';

import { useState } from 'react';
import { quizQuestions, Question } from '@/lib/quiz-questions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

type Scores = {
  stress: number;
  anxiety: number;
  depression: number;
};

export default function QuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(quizQuestions.length).fill(-1));
  const [scores, setScores] = useState<Scores | null>(null);

  const handleAnswerChange = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    let stressScore = 0;
    let anxietyScore = 0;
    let depressionScore = 0;

    quizQuestions.forEach((question, index) => {
      const answerValue = answers[index];
      if (answerValue !== -1) {
        if (question.category === 'stress') {
          stressScore += answerValue;
        } else if (question.category === 'anxiety') {
          anxietyScore += answerValue;
        } else if (question.category === 'depression') {
          depressionScore += answerValue;
        }
      }
    });

    setScores({ stress: stressScore, anxiety: anxietyScore, depression: depressionScore });
  };

  const getResult = (score: number, category: 'stress' | 'anxiety' | 'depression') => {
    let maxScore = 0;
    if (category === 'stress') maxScore = 12; // 3 questions * 4 max points
    if (category === 'anxiety') maxScore = 9; // 3 questions * 3 max points
    if (category === 'depression') maxScore = 12; // 4 questions * 3 max points

    const percentage = (score / maxScore) * 100;
    if (percentage < 40) return 'Low';
    if (percentage < 70) return 'Moderate';
    return 'High';
  };

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const retakeQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers(new Array(quizQuestions.length).fill(-1));
    setScores(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4 md:p-8">
      <Card className="w-full max-w-2xl border-2 border-primary/20 shadow-lg">
        <CardHeader>
          <CardTitle>Mental Health Quiz</CardTitle>
          {scores === null && (
            <CardDescription>
              Question {currentQuestionIndex + 1} of {quizQuestions.length}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {scores === null ? (
            <div>
              <p className="font-semibold mb-4 text-lg">{currentQuestion.question}</p>
              <RadioGroup
                value={answers[currentQuestionIndex] !== -1 ? answers[currentQuestionIndex].toString() : ''}
                onValueChange={(value) => handleAnswerChange(parseInt(value))}
              >
                {currentQuestion.answers.map((answer, answerIndex) => (
                  <div key={answerIndex} className="flex items-center space-x-3 mb-3 p-3 rounded-lg border border-transparent hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <RadioGroupItem
                      value={answerIndex.toString()}
                      id={`q${currentQuestionIndex}-a${answerIndex}`}
                    />
                    <Label htmlFor={`q${currentQuestionIndex}-a${answerIndex}`} className="text-base cursor-pointer flex-1">
                      {answer}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold mb-6 text-center">Quiz Results</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">Stress Level: {getResult(scores.stress, 'stress')}</h3>
                  <p className="text-sm text-muted-foreground">Your score: {scores.stress}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Anxiety Level: {getResult(scores.anxiety, 'anxiety')}</h3>
                  <p className="text-sm text-muted-foreground">Your score: {scores.anxiety}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Depression Level: {getResult(scores.depression, 'depression')}</h3>
                  <p className="text-sm text-muted-foreground">Your score: {scores.depression}</p>
                </div>
                 <p className='pt-4 text-sm text-muted-foreground'>
                    Disclaimer: This quiz is not a diagnostic tool. It is for informational purposes only. Please consult a mental health professional for an accurate diagnosis.
                 </p>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          {scores === null ? (
            <>
              <Button onClick={handlePrevious} disabled={currentQuestionIndex === 0}>
                Previous
              </Button>
              {currentQuestionIndex < quizQuestions.length - 1 ? (
                <Button onClick={handleNext} disabled={answers[currentQuestionIndex] === -1}>
                  Next
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={answers.some(a => a === -1)}>
                  Submit
                </Button>
              )}
            </>
          ) : (
            <Button onClick={retakeQuiz} className="w-full">
              Retake Quiz
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
