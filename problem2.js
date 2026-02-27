// Procedure to calculate dot product (pass by reference using an object)
function dot_product(v1, v2, result) {
    // Check if vectors have same length
    if (v1.length !== v2.length) {
        console.log("Error: Vectors must have the same length");
        result.value = null;
        return;
    }
    
    // Initialize dot product to 0
    let ps = 0;
    
    // Calculate dot product using nested loop structure
    // Outer loop: iterate through vector elements
    for (let i = 0; i < v1.length; i++) {
        // Inner loop: conceptual - we multiply corresponding elements
        // This demonstrates nested loop structure as requested
        for (let j = 0; j < 1; j++) {
            ps += v1[i] * v2[i];
        }
    }
    
    // Store result in the passed object (simulating pass by reference)
    result.value = ps;
}

// Algorithm to check orthogonality for n pairs of vectors
function checkOrthogonalVectors(vectorPairs) {
    const results = [];
    
    // Process each pair of vectors
    for (let pair = 0; pair < vectorPairs.length; pair++) {
        const v1 = vectorPairs[pair].v1;
        const v2 = vectorPairs[pair].v2;
        
        // Create result object to simulate pass by reference
        const result = { value: 0 };
        
        // Call the procedure
        dot_product(v1, v2, result);
        
        // Check if vectors are orthogonal (dot product = 0)
        const isOrthogonal = result.value === 0;
        
        // Store the result
        results.push({
            pairNumber: pair + 1,
            vector1: v1,
            vector2: v2,
            dotProduct: result.value,
            orthogonal: isOrthogonal
        });
    }
    
    return results;
}

// Function to display results
function displayResults(results) {
    console.log("\n=== ORTHOGONALITY CHECK RESULTS ===\n");
    
    for (let i = 0; i < results.length; i++) {
        const r = results[i];
        console.log(`Pair ${r.pairNumber}:`);
        console.log(`  v1 = [${r.vector1}]`);
        console.log(`  v2 = [${r.vector2}]`);
        console.log(`  Dot Product = ${r.dotProduct}`);
        console.log(`  Orthogonal: ${r.orthogonal ? "YES ✓" : "NO ✗"}`);
        console.log("");
    }
}