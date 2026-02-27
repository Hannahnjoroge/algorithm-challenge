function sumOfDistinctElements(set1, set2) {
    let sum = 0;
    
    // Compare each element of set1 with set2
    for (let i = 0; i < set1.length; i++) {
        let found = false;
        
        // Check if element exists in set2
        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                found = true;
                break;
            }
        }
        
        // If element not found in set2, add to sum
        if (!found) {
            sum += set1[i];
            console.log(`Added ${set1[i]} from set1`);
        }
    }
    
    // Compare each element of set2 with set1
    for (let i = 0; i < set2.length; i++) {
        let found = false;
        
        // Check if element exists in set1
        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                found = true;
                break;
            }
        }
        
        // If element not found in set1, add to sum
        if (!found) {
            sum += set2[i];
            console.log(`Added ${set2[i]} from set2`);
        }
    }
    
    return sum;
}

// Test the solution
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];

console.log("Set 1:", set1);
console.log("Set 2:", set2);
console.log("=================================");
const result = sumOfDistinctElements(set1, set2);
console.log("=================================");
console.log("Sum of distinct elements:", result); // 13

// Additional test cases
console.log("\n--- Additional Test Cases ---");
console.log("Test 2:", sumOfDistinctElements([1, 2, 3], [4, 5, 6])); // 21
console.log("Test 3:", sumOfDistinctElements([1, 1, 2], [1, 3, 3])); // 5
console.log("Test 4:", sumOfDistinctElements([], [1, 2, 3])); // 6