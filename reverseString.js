function reverseString(str) {
    // Base case: if string length is 0 or 1, return the string itself
    if (str.length <= 1) {
        return str;
    }

    // Recursive case: last char + reverse of the remaining string
    return str[str.length - 1] + reverseString(str.slice(0, -1));
}

// Test cases
console.log(reverseString("hello"));     // "olleh"
console.log(reverseString("recursion")); // "noisrucer"
console.log(reverseString("a"));         // "a"
console.log(reverseString(""));          // ""
