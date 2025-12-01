/*
  Write your functions here!

  Each function should:
  - Be exported so tests can use it
  - Follow the exact specifications
  - Pass all test cases
  - Use descriptive variable names
  - Have no linting errors
*/

// ============================================
// Question 1: petJudger
// ============================================

const petJudger = (petBreed, petName) => {
  if (typeof petBreed !== 'string' || typeof petName !== 'string') {
    console.log('Missing information. Please provide a valid pet.')
  } else if (petBreed === 'dog') {
    console.log(`I love dogs! ${petName} is so cute!`)
  } else if (petBreed === 'cat') {
    console.log(`I love cats! ${petName} is so cute!`)
  } else if (petBreed === 'turtle') {
    console.log(`Who doesn't love a good turtle? ${petName} is the tops.`)
  } else if (petBreed === 'snake') {
    console.log(`Not a fan, please take ${petName} and leave.`)
  } else {
    console.log(`What an...interesting pet.`)
  }
};

// ============================================
// Question 2: loopFromOneUpToAnother
// ============================================

const loopFromOneUpToAnother = (firstNum, secondNum) => {
  for (let i = firstNum; i < secondNum; i++) {
    if (i < secondNum) {
      console.log(i)
    }
  }
};

// ============================================
// Question 3: shoutEveryLetterForLoop
// ============================================

const shoutEveryLetterForLoop = (str) => {
  const array = str.split('')
  let upper
  for (let i = 0; i < array.length; i++) { // Made it so there no space being log
    if (!(str.charAt(i) === str.charAt(i).toLowerCase() && str.charAt(i) === str.charAt(i).toUpperCase())) {
      upper = array[i].toUpperCase()
      console.log(`${upper}!`)
    }
  }
};

// ============================================
// Question 4: letterCaseCounts
// ============================================

const letterCaseCounts = (str) => {
  const tally = { lowercase: 0, uppercase: 0, neither: 0 };
  for (let i = 0; i < str.length; i++) { //rearrange if statement
    if (str.charAt(i) === str.charAt(i).toLowerCase() && str.charAt(i) === str.charAt(i).toUpperCase()) {
      tally.neither++
    } else if (str.charAt(i) === str.charAt(i).toUpperCase()) {
      tally.uppercase++
    } else if (str.charAt(i) === str.charAt(i).toLowerCase()) {
      tally.lowercase++
    }
  }
  return tally
};

// ============================================
// Question 5: getNamesOfGreedyGnomes
// ============================================

const getNamesOfGreedyGnomes = (gnomes) => {
  const greedy = []
  for (let i = 0; i < gnomes.length; i++) {
    const number = gnomes[i].stolenDecorations
    if (number.length > 1) {
      greedy.push(gnomes[i].name)
    }
  }
  return greedy
};

// ============================================
// Exports
// ============================================

module.exports = {
  petJudger,
  loopFromOneUpToAnother,
  shoutEveryLetterForLoop,
  letterCaseCounts,
  getNamesOfGreedyGnomes,
};
