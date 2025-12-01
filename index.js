function reverseString(str) {
    return str.split("").reverse().join("");
}


function countCharacters(str) {
    return str.length;
}


function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}



function findMax(arr) {
    if (arr.length === 0) throw new Error("Array is empty");
    return Math.max(...arr);
}


function findMin(arr) {
    if (arr.length === 0) throw new Error("Array is empty");
    return Math.min(...arr);
}


function sumArray(arr) {
    return arr.reduce((acc, val) => acc + val, 0);
}


function filterArray(arr, condition) {
    return arr.filter(condition);
}




function factorial(n) {
    if (n < 0) throw new Error("n must be non-negative");
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}


function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}


function fibonacciSequence(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    const seq = [0, 1];
    while (seq.length < terms) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
}



console.log(reverseString("hello"));              
console.log(countCharacters("hello world"));    
console.log(capitalizeWords("hello world! this is test")); 

const nums = [3, 1, 4, 1, 5, 9, 2];
console.log(findMax(nums));                      
console.log(findMin(nums));                      
console.log(sumArray(nums));                      
console.log(filterArray(nums, x => x % 2 === 0)); 
console.log(factorial(5));                       
console.log(isPrime(17));                        
console.log(isPrime(18));                         
console.log(fibonacciSequence(10));