// ✅ QUESTIONS DATA
const questions = {
  arrays: [
    "Write a program to reverse an array.",
    "Find the maximum and minimum elements in an array.",
    "Rotate an array by k positions.",
    "Find the second largest element in an array.",
    "Check if an array is sorted.",
    "Implement binary search on a sorted array.",
    "Move all zeros to the end of the array.",
  ],

  strings: [
    "Check if a string is a palindrome.",
    "Count vowels and consonants in a string.",
    "Find the first non-repeating character.",
    "Reverse a string without using built-in functions.",
    "Check if two strings are anagrams.",
    "Find all permutations of a string.",
  ],

  loops: [
    "Print numbers from 1 to 100 using a loop.",
    "Find the sum of the first n natural numbers.",
    "Print the multiplication table of a number.",
    "Calculate factorial using a loop.",
    "Display Fibonacci series up to n terms.",
  ],

  recursion: [
    "Find factorial of a number using recursion.",
    "Generate Fibonacci series using recursion.",
    "Solve the Tower of Hanoi problem.",
    "Find the sum of digits of a number using recursion.",
    "Print numbers from 1 to n using recursion.",
  ],

  sorting: [
    "Implement Bubble Sort algorithm.",
    "Implement Insertion Sort algorithm.",
    "Implement Selection Sort algorithm.",
    "Implement Merge Sort algorithm.",
    "Implement Quick Sort algorithm.",
    "Implement Binary Search on sorted array.",
  ],

  dp: [
    "Solve the 0/1 Knapsack problem using DP.",
    "Find the longest common subsequence (LCS).",
    "Find the longest increasing subsequence (LIS).",
    "Solve the coin change problem using DP.",
    "Find minimum number of steps to reach nth stair.",
  ],

  ds: [
    "Implement a Stack using an array.",
    "Implement a Queue using a linked list.",
    "Implement a Circular Queue.",
    "Find the height of a binary tree.",
    "Implement Depth First Search (DFS) on a graph.",
    "Implement Breadth First Search (BFS) on a graph.",
  ],
};

// ✅ TOPICS DATA with URLs
const topicsData = {
  arrays: {
    description: `📖 Arrays are a collection of elements stored in contiguous memory locations. 
They allow storing multiple items of the same type together.

👉 Key Points:
1. Arrays have a fixed size once declared.
2. Elements are accessed using an index (starting at 0).
3. Arrays can store primitive data types or objects.
4. Common operations: Traversal, Insertion, Deletion, Searching, Sorting.
5. Time complexity:
   - Access by index: O(1)
   - Search: O(n) for linear, O(log n) for binary (on sorted arrays)
   - Insert/Delete: O(n) due to shifting`,
    url: "https://www.geeksforgeeks.org/arrays-in-java/",
  },

  strings: {
    description: `📖 Strings are sequences of characters used to represent text. 
In Java, Strings are immutable (cannot be changed once created). 
For mutable strings, we use StringBuilder or StringBuffer.

👉 Key Points:
1. Strings are stored in the String Pool (for memory efficiency).
2. Common operations: concatenation, substring, comparison, search.
3. Use StringBuilder for efficient modifications.
4. Time complexity:
   - Access character: O(1)
   - Concatenation (immutable): O(n)
   - Concatenation (mutable - StringBuilder): O(1) amortized`,
    url: "https://www.geeksforgeeks.org/strings-in-java/",
  },

  loops: {
    description: `📖 Loops are control structures used to repeat code until a condition is met. 
They reduce redundancy and make code concise.

👉 Types:
1. for loop – known number of iterations.
2. while loop – repeats while condition is true.
3. do-while loop – executes at least once, then checks condition.
4. Enhanced for loop – used for arrays/collections.

👉 Common Use:
- Iterating arrays
- Repeating tasks
- Mathematical calculations`,
    url: "https://www.programiz.com/java-programming/loops",
  },

  recursion: {
    description: `📖 Recursion is a programming technique where a function calls itself 
to solve smaller instances of a problem.

👉 Key Points:
1. Every recursive call should move towards a base case.
2. Common in divide-and-conquer algorithms.
3. Uses the call stack (extra memory usage).
4. Can often be replaced by iteration but sometimes makes code cleaner.

👉 Examples:
- Factorial
- Fibonacci sequence
- Tower of Hanoi
- Backtracking problems`,
    url: "https://www.geeksforgeeks.org/recursion/",
  },

  sorting: {
    description: `📖 Sorting is arranging elements in ascending or descending order. 
Searching helps to quickly find elements.

👉 Sorting Algorithms:
1. Bubble Sort – Simple but inefficient, O(n²).
2. Selection Sort – Selects min element each time, O(n²).
3. Insertion Sort – Builds sorted list one element at a time, O(n²).
4. Merge Sort – Divide & conquer, O(n log n).
5. Quick Sort – Partition-based, average O(n log n).
6. Binary Search – Works only on sorted arrays, O(log n).

Sorting is often the foundation for many other algorithms.`,
    url: "https://www.geeksforgeeks.org/sorting-algorithms/",
  },

  dp: {
    description: `📖 Dynamic Programming (DP) is an optimization technique where 
we break problems into overlapping subproblems and store results to avoid recomputation.

👉 Key Concepts:
1. Overlapping Subproblems – subproblems repeat.
2. Optimal Substructure – optimal solution built from subproblems.
3. Memoization – Top-down (recursion + cache).
4. Tabulation – Bottom-up (iterative).
5. Applications: shortest paths, knapsack, sequences.

DP is often applied to complex optimization problems.`,
    url: "https://www.geeksforgeeks.org/dynamic-programming/",
  },

  ds: {
    description: `📖 Data Structures are ways to organize and store data efficiently.

👉 Types:
1. Linear – Arrays, Linked List, Stack, Queue.
2. Non-Linear – Trees, Graphs, Heaps.
3. Hashing – Fast access using key-value pairs.
4. Advanced – Tries, Segment Trees, Disjoint Sets.

Choosing the right DS improves efficiency drastically.`,
    url: "https://www.geeksforgeeks.org/data-structures/",
  },
};

// ✅ EXPORT BOTH
export { questions, topicsData };
