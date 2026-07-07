export interface MCQQuestion {
  id: string;
  type: "mcq";
  question: string;
  options: string[];
  answer: string; // The exact option text that is correct
}

export interface TFQuestion {
  id: string;
  type: "tf";
  question: string;
  answer: boolean; // true or false
}

export interface FIBQuestion {
  id: string;
  type: "fib";
  question: string;
  answer: string; // The correct term
}

export type Question = MCQQuestion | TFQuestion | FIBQuestion;

export const mcqQuestions: MCQQuestion[] = [
  {
    id: "mcq_1",
    type: "mcq",
    question: "What is a 1D array?",
    options: ["a table of rows and columns", "a group of unrelated files", "a simple list of elements"],
    answer: "a simple list of elements"
  },
  {
    id: "mcq_2",
    type: "mcq",
    question: "Which of the following is a key feature of arrays regarding data type?",
    options: ["Stores multiple values of the same type", "Stores multiple values of different types together", "Stores values without any type restriction"],
    answer: "Stores multiple values of the same type"
  },
  {
    id: "mcq_3",
    type: "mcq",
    question: "What does a safe array prevent?",
    options: ["allows unlimited writing outside the valid range", "prevents writing outside the valid range", "deletes all elements automatically"],
    answer: "prevents writing outside the valid range"
  },
  {
    id: "mcq_4",
    type: "mcq",
    question: "Which operator is used to free the memory of a dynamic array?",
    options: ["delete[]", "erase[]", "destroy()"],
    answer: "delete[]"
  },
  {
    id: "mcq_5",
    type: "mcq",
    question: "What is the 1D array example given in the lab?",
    options: ["float arr(5) = {10, 20, 30, 40, 50};", "int arr[5] = {10, 20, 30, 40, 50};", "string arr[5] = {10, 20, 30, 40, 50};"],
    answer: "int arr[5] = {10, 20, 30, 40, 50};"
  },
  {
    id: "mcq_6",
    type: "mcq",
    question: "What happens with bounds checking in a normal C++ array?",
    options: ["there is no automatic bounds checking", "bounds checking only applies to dynamic arrays, not static ones", "bounds checking is performed by the operating system automatically"],
    answer: "there is no automatic bounds checking"
  },
  {
    id: "mcq_7",
    type: "mcq",
    question: "From which index do array elements start?",
    options: ["Index starts from 1 (first element)", "Index starts from 0 (first element)", "Index never starts at a fixed number"],
    answer: "Index starts from 0 (first element)"
  },
  {
    id: "mcq_8",
    type: "mcq",
    question: "What does the 'sequential organization' characteristic of linear data structures mean?",
    options: ["elements are stored in random unrelated locations", "elements are stored in a sequence", "elements are stored in a tree hierarchy"],
    answer: "elements are stored in a sequence"
  },
  {
    id: "mcq_9",
    type: "mcq",
    question: "Which of the following are examples of linear data structures?",
    options: ["Only images and videos", "Arrays, linked lists, stacks and queues", "Only databases and networks"],
    answer: "Arrays, linked lists, stacks and queues"
  },
  {
    id: "mcq_10",
    type: "mcq",
    question: "How many rows are used in the first jagged array example?",
    options: ["3", "1", "10"],
    answer: "3"
  },
  {
    id: "mcq_11",
    type: "mcq",
    question: "How does the lab's jagged array code store the number of columns for each row?",
    options: ["a fixed constant value that never changes per row", "a pointer with no defined type for storing sizes", "an array named Size (e.g., int Size[3];) that stores the number of columns for each row"],
    answer: "an array named Size (e.g., int Size[3];) that stores the number of columns for each row"
  },
  {
    id: "mcq_12",
    type: "mcq",
    question: "How is each row allocated in the lab's jagged array code?",
    options: ["arr[i][j] = new int[Size[i]];", "arr[i] = new int[Size[i]];", "arr[i] = new int[rows];"],
    answer: "arr[i] = new int[Size[i]];"
  },
  {
    id: "mcq_13",
    type: "mcq",
    question: "What are the fixed row sizes in the second jagged array example?",
    options: ["{2, 5}", "{3, 4}", "{3, 3}"],
    answer: "{3, 4}"
  },
  {
    id: "mcq_14",
    type: "mcq",
    question: "In a linear data structure, what is true about predecessors and successors of elements?",
    options: ["no element has any predecessor or successor", "every element has a unique predecessor and a unique successor (except the first and last element)", "every element has multiple predecessors and successors"],
    answer: "every element has a unique predecessor and a unique successor (except the first and last element)"
  },
  {
    id: "mcq_15",
    type: "mcq",
    question: "How is the array of row pointers declared in the lab's jagged array code?",
    options: ["int arr = new int*[rows];", "int **arr = new int*[rows];", "string **arr = new int*[rows];"],
    answer: "int **arr = new int*[rows];"
  },
  {
    id: "mcq_16",
    type: "mcq",
    question: "What does a safe array do before accessing or modifying elements?",
    options: ["validates the index before accessing or modifying elements", "ignores the index completely before accessing elements", "deletes the array automatically before every access"],
    answer: "validates the index before accessing or modifying elements"
  },
  {
    id: "mcq_17",
    type: "mcq",
    question: "What is the 2D array example given in the lab?",
    options: ["int matrix[2] = {{1, 2, 3}, {4, 5, 6}};", "int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};", "int matrix[3][2] = {{1, 2}, {3, 4}, {5, 6}};"],
    answer: "int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};"
  },
  {
    id: "mcq_18",
    type: "mcq",
    question: "What are the values that initialize row 0 in the second jagged array example?",
    options: ["{3, 5, 1}", "{1, 5, 3}", "{10, 20, 30}"],
    answer: "{1, 5, 3}"
  },
  {
    id: "mcq_19",
    type: "mcq",
    question: "Which of the following is a key feature of arrays regarding access speed?",
    options: ["Index-based access (fast lookup)", "Access only via network requests", "Name-based access only (slow lookup)"],
    answer: "Index-based access (fast lookup)"
  },
  {
    id: "mcq_20",
    type: "mcq",
    question: "What does the memory allocation characteristic of linear data structures describe?",
    options: ["contiguous (arrays) or non-contiguous (linked lists)", "always random and unpredictable", "only possible in cloud storage"],
    answer: "contiguous (arrays) or non-contiguous (linked lists)"
  },
  {
    id: "mcq_21",
    type: "mcq",
    question: "What does the second jagged array code example compute for each row?",
    options: ["delete the smallest value from each row", "merge all rows into a single 1D array", "find and print the maximum value in each row of the jagged array"],
    answer: "find and print the maximum value in each row of the jagged array"
  },
  {
    id: "mcq_22",
    type: "mcq",
    question: "What is a data structure?",
    options: ["a way of organizing and storing data in a computer so that it can be used efficiently", "a way of designing user interfaces", "a way of connecting to the internet"],
    answer: "a way of organizing and storing data in a computer so that it can be used efficiently"
  },
  {
    id: "mcq_23",
    type: "mcq",
    question: "Which of the following is a key feature of arrays regarding size?",
    options: ["Size changes automatically every time an element is added", "Size can be changed anytime without restrictions", "Fixed size (once created, size cannot change)"],
    answer: "Fixed size (once created, size cannot change)"
  },
  {
    id: "mcq_24",
    type: "mcq",
    question: "How is a jagged array properly deallocated?",
    options: ["neither delete[] arr nor delete[] arr[i] is ever needed", "delete[] arr[i] for each row, then delete[] arr for the row-pointer array", "delete[] arr first, then delete[] arr[i] for each row"],
    answer: "delete[] arr[i] for each row, then delete[] arr for the row-pointer array"
  },
  {
    id: "mcq_25",
    type: "mcq",
    question: "What is the formula for the last element's index in an array?",
    options: ["Last element index = size * 2", "Last element index = size – 1", "Last element index = size / 2"],
    answer: "Last element index = size – 1"
  },
  {
    id: "mcq_26",
    type: "mcq",
    question: "What does the 'traversal' characteristic of linear data structures mean?",
    options: ["elements are visited one by one", "elements are visited in random unpredictable order", "elements are deleted instead of visited"],
    answer: "elements are visited one by one"
  },
  {
    id: "mcq_27",
    type: "mcq",
    question: "What does it mean for an array to be a dynamic array?",
    options: ["the array size is not fixed at compile-time but is allocated at runtime using pointers and the new operator", "the array size is determined by the operating system automatically", "the array is deleted automatically after every use"],
    answer: "the array size is not fixed at compile-time but is allocated at runtime using pointers and the new operator"
  },
  {
    id: "mcq_28",
    type: "mcq",
    question: "A data structure can be thought of as what kind of container?",
    options: ["a container that permanently deletes data after use", "a container that holds data in a particular arrangement so operations like searching, inserting, deleting, or sorting can be done quickly", "a container that only stores text files"],
    answer: "a container that holds data in a particular arrangement so operations like searching, inserting, deleting, or sorting can be done quickly"
  },
  {
    id: "mcq_29",
    type: "mcq",
    question: "What does the 'single level' characteristic of linear data structures mean?",
    options: ["data never flows at all", "data flows in one dimension (like a straight line)", "data flows in a branching tree pattern"],
    answer: "data flows in one dimension (like a straight line)"
  },
  {
    id: "mcq_30",
    type: "mcq",
    question: "What additional flexibility does a safe array optionally allow?",
    options: ["always forces the index to start from 100", "never allows any custom index ranges", "optionally allows custom index ranges (like starting from -5 instead of 0)"],
    answer: "optionally allows custom index ranges (like starting from -5 instead of 0)"
  },
  {
    id: "mcq_31",
    type: "mcq",
    question: "What is an array?",
    options: ["a collection of elements of different data types stored anywhere in memory", "a collection of elements of the same data type, stored in contiguous (continuous) memory locations", "a collection of files stored on a hard disk"],
    answer: "a collection of elements of the same data type, stored in contiguous (continuous) memory locations"
  },
  {
    id: "mcq_32",
    type: "mcq",
    question: "What is a Jagged Array?",
    options: ["like a 2D array but each row can have a different number of columns", "like a linked list with no rows or columns at all", "like a 1D array but with only one column"],
    answer: "like a 2D array but each row can have a different number of columns"
  },
  {
    id: "mcq_33",
    type: "mcq",
    question: "Which of the following is a key feature of arrays regarding memory?",
    options: ["Elements are stored in scattered, non-contiguous memory", "Elements are stored in the cloud only", "Elements are stored in contiguous memory"],
    answer: "Elements are stored in contiguous memory"
  },
  {
    id: "mcq_34",
    type: "mcq",
    question: "What does an array allow us to do?",
    options: ["store only one value using multiple variable names", "access values only through separate variable names for each element", "store and access multiple values using a single variable name with an index"],
    answer: "store and access multiple values using a single variable name with an index"
  },
  {
    id: "mcq_35",
    type: "mcq",
    question: "What is a 2D array like?",
    options: ["Like a single variable holding one value", "Like a table (rows x columns)", "Like a stack of function calls"],
    answer: "Like a table (rows x columns)"
  }
];

export const tfQuestions: TFQuestion[] = [
  {
    id: "tf_1",
    type: "tf",
    question: "Memory for a dynamic array can be allocated and later freed using delete[].",
    answer: true
  },
  {
    id: "tf_2",
    type: "tf",
    question: "In arrays, the index starts from 1, which represents the first element.",
    answer: false
  },
  {
    id: "tf_3",
    type: "tf",
    question: "An array allows us to access values only through separate variable names for each element.",
    answer: false
  },
  {
    id: "tf_4",
    type: "tf",
    question: "A key feature of arrays is that elements are stored in contiguous memory.",
    answer: true
  },
  {
    id: "tf_5",
    type: "tf",
    question: "A key feature of arrays is that there is no size limit ever, even after creation.",
    answer: false
  },
  {
    id: "tf_6",
    type: "tf",
    question: "In the lab's jagged array code, an array named Size (e.g., int Size[3];) stores the number of columns for each row.",
    answer: true
  },
  {
    id: "tf_7",
    type: "tf",
    question: "In the lab's jagged array code, the array of row pointers is declared as int *arr = new int[rows];",
    answer: false
  },
  {
    id: "tf_8",
    type: "tf",
    question: "In the second jagged array example, the fixed row sizes are given as int Size[] = {2, 5};",
    answer: false
  },
  {
    id: "tf_9",
    type: "tf",
    question: "One characteristic of linear data structures is that elements are stored only in a tree hierarchy.",
    answer: false
  },
  {
    id: "tf_10",
    type: "tf",
    question: "A data structure is a way of organizing and storing data in a computer so that it can be used efficiently.",
    answer: true
  },
  {
    id: "tf_11",
    type: "tf",
    question: "A safe array converts the array into a linked list before access.",
    answer: false
  },
  {
    id: "tf_12",
    type: "tf",
    question: "In the second jagged array example, row 0 is initialized as arr[0] = new int[3]{1, 5, 3};",
    answer: true
  },
  {
    id: "tf_13",
    type: "tf",
    question: "A safe array always forces the index to start from 100.",
    answer: false
  },
  {
    id: "tf_14",
    type: "tf",
    question: "In the first jagged array example in the lab, the number of rows is set to 10.",
    answer: false
  },
  {
    id: "tf_15",
    type: "tf",
    question: "A characteristic of linear data structures is traversal: elements are visited one by one.",
    answer: true
  },
  {
    id: "tf_16",
    type: "tf",
    question: "The memory allocation of linear data structures is always contiguous for every data structure.",
    answer: false
  },
  {
    id: "tf_17",
    type: "tf",
    question: "The lab gives the example string arr[5] = {10, 20, 30, 40, 50}; to illustrate a 1D array.",
    answer: false
  },
  {
    id: "tf_18",
    type: "tf",
    question: "A 1D array is a simple list of elements.",
    answer: true
  },
  {
    id: "tf_19",
    type: "tf",
    question: "A safe array only allows reading, never writing.",
    answer: false
  },
  {
    id: "tf_20",
    type: "tf",
    question: "In C++, when you create a normal array, there is always automatic bounds checking built in.",
    answer: false
  },
  {
    id: "tf_21",
    type: "tf",
    question: "A safe array prevents writing outside the valid range.",
    answer: true
  },
  {
    id: "tf_22",
    type: "tf",
    question: "To deallocate a jagged array, delete[] arr is called first, then delete[] arr[i] for each row.",
    answer: false
  },
  {
    id: "tf_23",
    type: "tf",
    question: "In a linear data structure, every element has a unique predecessor and a unique successor, except the first and last element.",
    answer: true
  },
  {
    id: "tf_24",
    type: "tf",
    question: "In arrays, the last element's index always equals the size itself.",
    answer: false
  },
  {
    id: "tf_25",
    type: "tf",
    question: "A safe array validates the index before accessing or modifying elements.",
    answer: true
  }
];

export const fibQuestions: FIBQuestion[] = [
  {
    id: "fib_1",
    type: "fib",
    question: "Normal arrays in C++ lack automatic ___ checking.",
    answer: "bounds"
  },
  {
    id: "fib_2",
    type: "fib",
    question: "The second jagged array example computes and prints the ___ value in each row.",
    answer: "maximum"
  },
  {
    id: "fib_3",
    type: "fib",
    question: "A dynamic array's size is not fixed at compile-time but is allocated at ___ using pointers and the new operator.",
    answer: "runtime"
  },
  {
    id: "fib_4",
    type: "fib",
    question: "A one-dimensional array is described as a simple ___ of elements.",
    answer: "list"
  },
  {
    id: "fib_5",
    type: "fib",
    question: "One benefit of a safe array is preventing writes ___ the valid index range.",
    answer: "outside"
  },
  {
    id: "fib_6",
    type: "fib",
    question: "Operations like searching, inserting, deleting, or sorting can be performed quickly because data is held in a particular ___.",
    answer: "arrangement"
  },
  {
    id: "fib_7",
    type: "fib",
    question: "Memory allocated for a dynamic array is later freed using ___.",
    answer: "delete[]"
  },
  {
    id: "fib_8",
    type: "fib",
    question: "In the jagged array code, arr is declared as: int ___arr = new int*[rows];",
    answer: "**"
  },
  {
    id: "fib_9",
    type: "fib",
    question: "A key feature of arrays is ___-based access, enabling fast lookup.",
    answer: "index"
  },
  {
    id: "fib_10",
    type: "fib",
    question: "An array is a collection of elements of the same data type, stored in ___ memory locations.",
    answer: "contiguous"
  },
  {
    id: "fib_11",
    type: "fib",
    question: "Except for the first and last element, every element in a linear data structure has a unique predecessor and ___.",
    answer: "successor"
  },
  {
    id: "fib_12",
    type: "fib",
    question: "The jagged array's row pointers are declared as int **arr = new int*[___];",
    answer: "rows"
  },
  {
    id: "fib_13",
    type: "fib",
    question: "Freeing a jagged array requires looping delete[] arr[i] for each row before finally calling delete[] ___.",
    answer: "arr"
  },
  {
    id: "fib_14",
    type: "fib",
    question: "Safe arrays can optionally use custom index ranges, for example starting from -5 instead of ___.",
    answer: "0"
  },
  {
    id: "fib_15",
    type: "fib",
    question: "A key feature of arrays is a ___ size: once created, it cannot change.",
    answer: "fixed"
  },
  {
    id: "fib_16",
    type: "fib",
    question: "In the jagged array code, the array named ___ stores the number of columns for each row.",
    answer: "Size"
  },
  {
    id: "fib_17",
    type: "fib",
    question: "Linear data structures may use contiguous memory (arrays) or ___ memory (linked lists).",
    answer: "non-contiguous"
  },
  {
    id: "fib_18",
    type: "fib",
    question: "The lab's 1D array example is: int arr[5] = {10, 20, 30, 40, ___};",
    answer: "50"
  },
  {
    id: "fib_19",
    type: "fib",
    question: "For an array, the last element's index is calculated as size ___ 1.",
    answer: "-"
  },
  {
    id: "fib_20",
    type: "fib",
    question: "Arrays store multiple values, but all of the ___ data type.",
    answer: "same"
  },
  {
    id: "fib_21",
    type: "fib",
    question: "A safe array optionally allows custom index ranges, such as starting from ___ instead of 0.",
    answer: "-5"
  },
  {
    id: "fib_22",
    type: "fib",
    question: "A Jagged Array is like a 2D array but each row can have a different number of ___.",
    answer: "columns"
  },
  {
    id: "fib_23",
    type: "fib",
    question: "Linear data structures have data flowing in one dimension, like a straight ___.",
    answer: "line"
  },
  {
    id: "fib_24",
    type: "fib",
    question: "In the second jagged array example, row 0's values are {1, 5, ___}.",
    answer: "3"
  },
  {
    id: "fib_25",
    type: "fib",
    question: "A 2D array is structured like a table with ___ and columns.",
    answer: "rows"
  }
];

/**
 * Utility function to shuffle an array.
 * Highly robust implementation to prevent bias or mutation.
 */
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates a completely randomized, unique test of exactly 15 questions:
 * - 8 Multiple Choice Questions
 * - 4 True and False Questions
 * - 3 Fill in the Blanks
 * 
 * Includes thorough shuffling of question selection, final question order,
 * and even option order for Multiple Choice Questions.
 */
export function generateTest(): Question[] {
  // 1. Pick 8 unique random MCQs
  const shuffledMCQs = shuffleArray(mcqQuestions).slice(0, 8);
  // Prepare MCQs by shuffling their options
  const preparedMCQs: MCQQuestion[] = shuffledMCQs.map((q) => {
    return {
      ...q,
      options: shuffleArray(q.options)
    };
  });

  // 2. Pick 4 unique random True/False questions
  const preparedTFs = shuffleArray(tfQuestions).slice(0, 4);

  // 3. Pick 3 unique random Fill-in-the-blank questions
  const preparedFIBs = shuffleArray(fibQuestions).slice(0, 3);

  // Combine and shuffle everything
  const combined = [...preparedMCQs, ...preparedTFs, ...preparedFIBs];
  return shuffleArray(combined);
}
