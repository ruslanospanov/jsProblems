const sumPrimes = (selectedNum) => {
  let nums = []
  for (let i = 1; i <= selectedNum; i++){
    nums.push(i)
  }
  
  const isPrime = (num) => {
    if (num < 2) return false
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false
    }
    return true
  }

  return nums.filter(isPrime).reduce((acc, quo) => acc + quo, 0)
}

console.log(sumPrimes(10))
