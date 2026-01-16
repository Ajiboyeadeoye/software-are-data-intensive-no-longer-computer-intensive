const aiCache = {};

function aiPrediction(prompt) {
  if (aiCache[prompt]) {
    console.log("AI response from cache");
    return aiCache[prompt];
  }

  console.log("Calling AI model...");
  const start = Date.now();
  while (Date.now() - start < 4000) {}

  const response = `AI response for: ${prompt}`;
  aiCache[prompt] = response;
  return response;
}

console.log(aiPrediction("What is machine learning?"));
console.log(aiPrediction("What is machine learning?"));
