// 1. Quiz questions array (objects with question + answer)
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is 5 x 7?", answer: "35" },
  { question: "Who is the President of Russia?", answer: "vladimir putin" },
  { question: "Which language is used for web development?", answer: "javascript" }
];

// 2. Function to run the quiz
function runQuiz() {
  // 3. Score initialization
  let score = 0;

  // 4. Loop through questions
  for (let i = 0; i < quizQuestions.length; i++) {

    // 5. Prompt for user input
    let userAnswer = prompt(quizQuestions[i].question);

    // Handle Cancel button (prompt returns null)
    if (userAnswer === null) {
      alert("Quiz cancelled.");
      return;
    }

    // 6. Normalize input
    userAnswer = userAnswer.toLowerCase().trim();

    // 7. Check the answer
    if (userAnswer === quizQuestions[i].answer.toLowerCase()) {
      score++;
      // 8. Immediate feedback (correct)
      alert("Correct!");
    } else {
      // 8. Immediate feedback (wrong)
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // 9. Display final score
  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();
