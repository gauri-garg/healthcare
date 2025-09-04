
export type Question = {
  question: string;
  answers: string[];
  category: 'stress' | 'anxiety' | 'depression';
};

export const quizQuestions: Question[] = [
  // Stress Questions
  {
    question: "How often have you been upset because of something that happened unexpectedly?",
    answers: ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"],
    category: 'stress',
  },
  {
    question: "How often have you felt that you were unable to control the important things in your life?",
    answers: ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"],
    category: 'stress',
  },
  {
    question: "How often have you felt nervous and 'stressed'?",
    answers: ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"],
    category: 'stress',
  },
  // Anxiety Questions
  {
    question: "Feeling nervous, anxious, or on edge?",
    answers: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: 'anxiety',
  },
  {
    question: "Not being able to stop or control worrying?",
    answers: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: 'anxiety',
  },
  {
    question: "Worrying too much about different things?",
    answers: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: 'anxiety',
  },
  // Depression Questions
  {
    question: "Little interest or pleasure in doing things?",
    answers: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: 'depression',
  },
  {
    question: "Feeling down, depressed, or hopeless?",
    answers: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: 'depression',
  },
  {
    question: "Feeling tired or having little energy?",
    answers: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: 'depression',
  },
    {
    question: "Over the last two weeks, how often have you been bothered by trouble falling or staying asleep, or sleeping too much?",
    answers: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    category: 'depression',
  },
];
