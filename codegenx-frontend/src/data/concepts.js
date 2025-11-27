export const concepts = {
  Python: {
    Variables: {
      title: "Variables",
      definition: "Containers to store data without explicit type declaration.",
      example: `x = 10\nname = "Alice"`,
      tip: "No need to declare a type; use descriptive names."
    },
    "Data Types": {
      title: "Data Types",
      definition: "Types such as int, float, str, list.",
      example: `a = 5\nb = 3.14\ns = "hello"`,
      tip: "Use appropriate type for operations."
    },
    Operators: {
      title: "Operators",
      definition: "Symbols to perform math or logic.",
      example: `sum = a + b\nis_even = (a % 2 == 0)`,
      tip: "Remember operator precedence."
    },
    Loops: {
      title: "Loops",
      definition: "Repeat work: for, while.",
      example: `for i in range(5):\n  print(i)`,
      tip: "Avoid infinite loops; know the base case."
    },
    Functions: {
      title: "Functions",
      definition: "Reusable blocks defined with def.",
      example: `def greet(name):\n  return f"Hello {name}"`,
      tip: "Write small, single-purpose functions."
    },
    OOP: {
      title: "OOP",
      definition: "Organize code into classes and objects.",
      example: `class Person:\n  def __init__(self,name):\n    self.name = name`,
      tip: "Use encapsulation and methods."
    },
    Recursion: {
      title: "Recursion",
      definition: "Function that calls itself; needs base case.",
      example: `def fact(n):\n  return 1 if n==0 else n*fact(n-1)`,
      tip: "Beware deep recursion limits."
    },
    "Exception Handling": {
      title: "Exception Handling",
      definition: "Handle runtime errors with try/except.",
      example: `try:\n  x = 1/0\nexcept ZeroDivisionError:\n  print("Oops")`,
      tip: "Catch specific exceptions and handle gracefully."
    }
  },

  "C++": {
    Variables: { title: "Variables", definition: "Strongly-typed containers.", example: `int x = 10;`, tip: "Remember semicolons." },
    "Data Types": { title: "Data Types", definition: "int, double, char, string", example: `int a = 5; double b = 2.0;`, tip: "Choose memory-friendly types." },
    Operators: { title: "Operators", definition: "Arithmetic and logical operators", example: `int s = a + b;`, tip: "Operator precedence matters." },
    Loops: { title: "Loops", definition: "for/while loops", example: `for(int i=0;i<5;i++) {}`, tip: "Use braces." },
    Functions: { title: "Functions", definition: "Declared with return types", example: `int add(int a,int b){return a+b;}`, tip: "Declare prototypes." },
    OOP: { title: "OOP", definition: "Classes, objects, inheritance", example: `class Person { public: string name; };`, tip: "Use access modifiers." },
    Recursion: { title: "Recursion", definition: "Function calling itself", example: `int fact(int n){ return n<=1?1:n*fact(n-1);}`, tip: "Ensure base case." },
    "Exception Handling": { title: "Exception Handling", definition: "try-catch blocks", example: `try{ } catch(std::exception &e){}`, tip: "Use with care." }
  },

  Java: {
    Variables: { title: "Variables", definition: "Must declare type; primitives vs objects", example: `int x = 10; String s = "Hi";`, tip: "Mind case-sensitivity." },
    "Data Types": { title: "Data Types", definition: "int, double, char, String", example: `int a=5; double b=2.0;`, tip: "Use wrapper types when needed." },
    Operators: { title: "Operators", definition: "Arithmetic and logical operators", example: `int s = a + b; boolean ok = a > b;`, tip: "Short-circuit logical ops." },
    Loops: { title: "Loops", definition: "for/while/do-while", example: `for(int i=0;i<5;i++){}`, tip: "Check bounds." },
    Functions: { title: "Functions", definition: "Methods are inside classes", example: `int add(int a,int b){return a+b;}`, tip: "Use static where appropriate." },
    OOP: { title: "OOP", definition: "Classes, objects, interfaces", example: `class Person { String name; }`, tip: "Encapsulate fields." },
    Recursion: { title: "Recursion", definition: "Method calling itself", example: `int f(int n){ return n<=1?1:n*f(n-1);}`, tip: "Use loops if stack is concern." },
    "Exception Handling": { title: "Exception Handling", definition: "try-catch-finally", example: `try{ } catch(Exception e){}`, tip: "Prefer specific exceptions." }
  }
};
