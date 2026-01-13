////////////////////////////////////////////////////////////
// Constants

const N = "N";
const BEG = "BEG";
const BEG_INT = "BEG_INT";
const MID_INT = "MID_INT";
const END_INT = "END_INT";
const END = "END";

// WORD-LEVEL FUNCTIONS ////////////////////////////////////
// These shouldn't have to worry about case or punctuation

function injectTypoIntoWord(typoType, word) {
  if (typoType === N) {
    return word;
  } else if (typoType === BEG) {
    return typoBeg(word);
  } else if (typoType === BEG_INT) {
    return typoBegInt(word);
  } else if (typoType === MID_INT) {
    return typoMidInt(word);
  } else if (typoType === END_INT) {
    return typoEndInt(word);
  } else if (typoType === END) {
    return typoEnd(word);
  } else {
    throw `The typoType "${typoType}" has a typo!`;
  }
}

function typoBeg(word) {
  word.split("");
  let ary = [];
  ary[0] = word[1];
  ary[1] = word[0];
  for (let i = 2; i < word.length; i++) {
    ary[i] = word[i];
  }
  if (word[0] === word[0].toUpperCase()) {
    ary[0] = ary[0].toUpperCase();
    ary[1] = ary[1].toLowerCase();
  }
  word = ary;
  word = word.join("");
  return word;
}

function typoBegInt(word) {
  word = word.split("");
  let ary = [];
  ary[0] = word[0];
  ary[1] = word[2];
  ary[2] = word[1];
  for (let i = 3; i < word.length; i++) {
    ary[i] = word[i];
  }
  word = ary;
  word = word.join("");
  return word;
}

function typoMidInt(word) {
  let l = Math.floor(word.length / 2);
  word = word.split("");
  let wordmid = word[l];
  let wordmid2 = word[l - 1];
  word[l] = wordmid2;
  word[l - 1] = wordmid;
  word = word.join("");
  return word;
}

function typoEndInt(word) {
  word = word.split("");
  let ary = [];
  for (let i = 0; i < word.length - 3; i++) {
    ary[i] = word[i];
  }
  ary[word.length - 3] = word[word.length - 2];
  ary[word.length - 2] = word[word.length - 3];
  ary[word.length - 1] = word[word.length - 1];
  word = ary;
  word = word.join("");
  return word;
}

function typoEnd(word) {
  word.split("");
  let ary = [];
  for (let i = 0; i < word.length - 2; i++) {
    ary[i] = word[i];
  }
  ary[word.length - 2] = word[word.length - 1];
  ary[word.length - 1] = word[word.length - 2];
  word = ary;
  word = word.join("");
  return word;
}

// SENTENCE-LEVEL FUNCTIONS ////////////////////////////////

function injectTyposIntoSentence(typoType, sentence) {
  const words = sentence.split(" ");
  let newWords = [];
  
  for (let word of words) {
    const lastCharIsPunctuation = (word[word.length - 1] === "." || word[word.length - 1] === ",");

    if (word.length > 4 && !lastCharIsPunctuation) {
      newWords.push(injectTypoIntoWord(typoType, word));
    } else if (word.length !== 5 && lastCharIsPunctuation) {
      onlyWord = word.slice(0, word.length - 1);
      word = injectTypoIntoWord(typoType, onlyWord) + word[word.length - 1];
      newWords.push(word);
    } else {
      newWords.push(word);
    }
  }
  
  const newSentence = newWords.join(" ");
  return newSentence;
}
