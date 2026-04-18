const smallestCommons = (arr) => {
  arr.sort((a, b) => a - b)

  const min = arr[0]
  const max = arr[1]

  let lcm = max

  for (let i = max - 1; i >= min; i--) {
    let multi = lcm

    while (multi % i !== 0) {
      multi += lcm
    }

    lcm = multi
  } 
  return lcm
}

console.log(smallestCommons([1, 5]))
