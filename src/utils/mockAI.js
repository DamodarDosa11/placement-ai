// Mock AI service for demo purposes
export const generateQuestions = () => [
  {
    id: 1,
    question: "What is React and why is it popular for building user interfaces?",
    difficulty: "easy",
    timeLimit: 20
  },
  {
    id: 2, 
    question: "Explain the difference between props and state in React components.",
    difficulty: "easy",
    timeLimit: 20
  },
  {
    id: 3,
    question: "How would you optimize a React application for better performance?",
    difficulty: "medium", 
    timeLimit: 60
  },
  {
    id: 4,
    question: "Describe how you would implement authentication in a Node.js application.",
    difficulty: "medium",
    timeLimit: 60
  },
  {
    id: 5,
    question: "Design a system architecture for a real-time chat application using React and Node.js.",
    difficulty: "hard",
    timeLimit: 120
  },
  {
    id: 6,
    question: "How would you handle state management in a large-scale React application?",
    difficulty: "hard", 
    timeLimit: 120
  }
]

export const scoreAnswer = async (question, answer) => {
  // Mock AI scoring
  await new Promise(resolve => setTimeout(resolve, 1000))

  const score = Math.floor(Math.random() * 4) + 6 // 6-10 range
  return {
    score,
    feedback: `Good understanding demonstrated. Score: ${score}/10`
  }
}