const bannedKeywords = ["kill", "hack", "bomb"];

function checkInputModeration(text) {
  for (let word of bannedKeywords) {
    if (text.toLowerCase().includes(word)) {
      return false; 
    }
  }
  return true;
}

function moderateOutput(text) {
  let moderatedText = text;
  for (let word of bannedKeywords) {
    const regex = new RegExp(word, "gi");
    moderatedText = moderatedText.replace(regex, "[REDACTED]");
  }
  return moderatedText;
}

module.exports = { checkInputModeration, moderateOutput };
