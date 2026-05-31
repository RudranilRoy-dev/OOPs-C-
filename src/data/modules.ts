import type { ModuleData } from './types';

export const modules: ModuleData[] = [
  // ═══════════════════════════════════════════
  // MODULE 1: OOP FUNDAMENTALS
  // ═══════════════════════════════════════════
  {
    id: 'module-1',
    number: 1,
    title: 'OOP Fundamentals',
    subtitle: 'Objects, Classes & Programming Paradigm',
    icon: '🏗️',
    color: 'blue',
    sections: [
      {
        title: 'What is Object-Oriented Programming?',
        blocks: [
          { type: 'text', content: 'Object-Oriented Programming (OOP) is a programming paradigm that organizes software design around objects rather than functions and logic. An object is a self-contained entity that contains both data (attributes) and the procedures (methods) that operate on that data.' },
          { type: 'note', variant: 'exam', content: 'For exams, always mention the four pillars of OOP: Encapsulation, Abstraction, Inheritance, and Polymorphism. This is a very frequently asked 2-mark question.' },
          { type: 'heading', content: 'Need for OOP' },
          { type: 'list', items: [
            'To manage increasing software complexity',
            'To model real-world problems naturally using objects',
            'To promote code reusability through inheritance',
            'To improve maintainability through modularity',
            'To provide data security through encapsulation',
          ]},
          { type: 'heading', content: 'OOP vs Procedural Programming' },
          { type: 'comparison', title: 'Procedural vs Object-Oriented Programming', headers: ['Feature', 'Procedural Programming', 'OOP'], rows: [
            ['Focus', 'Functions and procedures', 'Objects and classes'],
            ['Data', 'Global, shared across functions', 'Encapsulated within objects'],
            ['Approach', 'Top-down design', 'Bottom-up design'],
            ['Reusability', 'Limited (copy-paste)', 'High (inheritance, polymorphism)'],
            ['Security', 'No data hiding', 'Data hiding via access specifiers'],
            ['Maintenance', 'Difficult at scale', 'Easier due to modularity'],
            ['Real-world modeling', 'Unnatural', 'Natural and intuitive'],
            ['Examples', 'C, Pascal, Fortran', 'C++, Java, Python'],
          ]},
          { type: 'heading', content: 'Applications of OOP' },
          { type: 'list', items: [
            'GUI-based applications (Windows, menus, buttons)',
            'Simulation and modeling (weather, physics)',
            'Database management systems',
            'AI and expert systems',
            'CAD/CAM systems',
            'Office automation systems',
            'Real-time systems and gaming',
          ]},
        ]
      },
      {
        title: 'Objects — The Building Blocks',
        blocks: [
          { type: 'text', content: 'An object is an instance of a class. It is a runtime entity that represents a real-world entity. Every object has three key characteristics:' },
          { type: 'list', items: [
            'State — represented by attributes/data members (e.g., color, speed)',
            'Behavior — represented by methods/member functions (e.g., accelerate, brake)',
            'Identity — a unique reference that distinguishes it from other objects',
          ], variant: 'key-points' },
          { type: 'note', variant: 'tip', content: 'Real-life analogy: Think of a Car object. Its state includes color="Red", speed=60kmph, fuel=80%. Its behavior includes accelerate(), brake(), turnLeft(). Its identity is its unique registration number.' },
          { type: 'heading', content: 'Memory Representation of Objects' },
          { type: 'text', content: 'When an object is created, memory is allocated for its data members. All objects of the same class share the same member function code but maintain separate copies of data members.' },
          { type: 'note', variant: 'info', content: 'Key point: Member functions are stored only once in memory (shared). Data members are stored separately for each object. This is why objects of the same class can have different data values.' },
        ]
      },
      {
        title: 'Classes — The Blueprint',
        blocks: [
          { type: 'text', content: 'A class is a user-defined data type that serves as a blueprint for creating objects. It defines the structure (data members) and behavior (member functions) that its objects will have. A class does not occupy memory until objects are created.' },
          { type: 'code', title: 'Class and Object — Student Example', code: `#include <iostream>
#include <string>
using namespace std;

class Student {
  private:
    int rollNo;
    string name;
    float marks;
  public:
    void setData(int r, string n, float m) {
      rollNo = r;
      name = n;
      marks = m;
    }
    void display() {
      cout << "Roll No: " << rollNo << endl;
      cout << "Name: " << name << endl;
      cout << "Marks: " << marks << endl;
    }
};

int main() {
  Student s1, s2;
  s1.setData(101, "Rahul", 89.5);
  s2.setData(102, "Priya", 92.3);
  s1.display();
  cout << "---" << endl;
  s2.display();
  return 0;
}`, output: `Roll No: 101
Name: Rahul
Marks: 89.5
---
Roll No: 102
Name: Priya
Marks: 92.3` },
          { type: 'diagram', description: 'Class → Object Relationship: A class is a template/blueprint, and objects are instances created from it. Think of a class as a cookie cutter and objects as the cookies.', diagramType: 'class-object' },
          { type: 'note', variant: 'exam', content: 'Viva tip: "Class is a blueprint, Object is an instance." Always remember this one-liner. Also note that a class definition ends with a semicolon — this is a common source of compilation errors.' },
        ]
      },
    ],
    keyPoints: [
      'OOP organizes code around objects that combine data and behavior',
      'Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism',
      'Class = Blueprint/Template, Object = Instance of a class',
      'Objects have State (data), Behavior (methods), Identity (unique ref)',
      'Memory is allocated for data members per object; member functions are shared',
      'OOP provides better modularity, reusability, and security than procedural programming',
    ],
    vivaQuestions: [
      { q: 'What is OOP?', a: 'OOP is a programming paradigm that organizes software around objects which contain data and methods, providing features like encapsulation, inheritance, and polymorphism.' },
      { q: 'What is the difference between a class and an object?', a: 'A class is a blueprint/template that defines structure and behavior. An object is a concrete instance of a class that occupies memory and has actual data values.' },
      { q: 'Name the four pillars of OOP.', a: 'Encapsulation, Abstraction, Inheritance, and Polymorphism.' },
      { q: 'How is OOP better than procedural programming?', a: 'OOP provides data hiding, code reusability through inheritance, easier maintenance through modularity, and natural real-world modeling.' },
      { q: 'Does a class occupy memory?', a: 'No, a class definition itself does not occupy memory. Memory is allocated only when objects (instances) of the class are created.' },
    ],
    mcqs: [
      { question: 'Which of the following is NOT a pillar of OOP?', options: ['Encapsulation', 'Recursion', 'Inheritance', 'Polymorphism'], correct: 1, explanation: 'Recursion is a programming technique, not a pillar of OOP. The four pillars are Encapsulation, Abstraction, Inheritance, and Polymorphism.' },
      { question: 'A class is best described as a:', options: ['Instance', 'Blueprint', 'Variable', 'Function'], correct: 1, explanation: 'A class is a blueprint or template from which objects are created.' },
      { question: 'What does an object contain?', options: ['Only data', 'Only methods', 'Both data and methods', 'Neither data nor methods'], correct: 2, explanation: 'An object encapsulates both state (data members) and behavior (member functions).' },
    ],
    pyqs: [
      { year: '2023', q: 'What is OOP? Explain its features. (5 marks)', marks: 5 },
      { year: '2022', q: 'Differentiate between OOP and procedural programming. (5 marks)', marks: 5 },
      { year: '2021', q: 'Define class and object with example. (5 marks)', marks: 5 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 2: ENCAPSULATION
  // ═══════════════════════════════════════════
  {
    id: 'module-2',
    number: 2,
    title: 'Encapsulation',
    subtitle: 'Data Hiding & Access Control',
    icon: '🔒',
    color: 'green',
    sections: [
      {
        title: 'What is Encapsulation?',
        blocks: [
          { type: 'text', content: 'Encapsulation is the mechanism of bundling data (attributes) and methods (functions) that operate on that data into a single unit called a class. It also restricts direct access to some of the object\'s components, which is known as data hiding.' },
          { type: 'note', variant: 'exam', content: 'Exam definition: "Encapsulation is the process of wrapping up of data and functions into a single unit (class) while hiding the internal details of an object from the outside world."' },
          { type: 'list', items: [
            'Data and functions are bundled together in a class',
            'Internal implementation details are hidden from outside',
            'Access to data is controlled through access specifiers',
            'Only authorized member functions can modify data',
            'Provides data integrity and security',
          ], variant: 'key-points' },
          { type: 'heading', content: 'Advantages of Encapsulation' },
          { type: 'list', items: [
            'Data Hiding — prevents accidental modification of data',
            'Increased Security — sensitive data is protected from unauthorized access',
            'Flexibility — programmer can change internal implementation without affecting other code',
            'Reusability — encapsulated units can be reused across programs',
            'Maintainability — easier to debug and maintain code',
            'Data Integrity — validation can be added in setter functions',
          ]},
        ]
      },
      {
        title: 'Access Specifiers — Private, Protected, Public',
        blocks: [
          { type: 'text', content: 'Access specifiers define the visibility and accessibility of class members. C++ provides three access specifiers: private, protected, and public.' },
          { type: 'comparison', title: 'Access Specifier Accessibility', headers: ['Access Specifier', 'Within Class', 'Derived Class', 'Outside Class'], rows: [
            ['private', '✅ Yes', '❌ No', '❌ No'],
            ['protected', '✅ Yes', '✅ Yes', '❌ No'],
            ['public', '✅ Yes', '✅ Yes', '✅ Yes'],
          ]},
          { type: 'note', variant: 'info', content: 'Default access specifier in a class is "private". In a struct, the default is "public". This is an important difference between class and struct in C++.' },
          { type: 'code', title: 'Encapsulation — Bank Account Example', code: `#include <iostream>
using namespace std;

class BankAccount {
  private:
    double balance;  // Hidden data
    int accountNumber;
  public:
    void setBalance(double amount) {
      if(amount >= 0)
        balance = amount;
      else
        cout << "Invalid amount!" << endl;
    }
    double getBalance() {
      return balance;
    }
    void deposit(double amount) {
      if(amount > 0) balance += amount;
    }
    void withdraw(double amount) {
      if(amount > 0 && amount <= balance)
        balance -= amount;
      else
        cout << "Invalid withdrawal!" << endl;
    }
};

int main() {
  BankAccount acc;
  acc.setBalance(1000);
  acc.deposit(500);
  acc.withdraw(200);
  cout << "Balance: " << acc.getBalance() << endl;
  // acc.balance = -500; // ERROR: private member
  return 0;
}`, output: `Balance: 1300` },
          { type: 'note', variant: 'tip', content: 'Notice how balance is private and can only be modified through the public methods (deposit, withdraw). This ensures data cannot be set to invalid values. This IS encapsulation in action.' },
        ]
      },
    ],
    keyPoints: [
      'Encapsulation = Data + Functions bundled in a class + Data Hiding',
      'Access Specifiers: private (most restricted), protected, public (least restricted)',
      'Default access in class is private; in struct it is public',
      'Getter and Setter methods are used to access private data safely',
      'Encapsulation provides data integrity, security, and maintainability',
    ],
    vivaQuestions: [
      { q: 'What is encapsulation?', a: 'Encapsulation is the bundling of data and functions into a single unit (class) while restricting access to internal details through access specifiers.' },
      { q: 'What are access specifiers in C++?', a: 'private, protected, and public. They control the visibility and accessibility of class members.' },
      { q: 'What is the default access specifier in a class?', a: 'private. In a struct, the default is public.' },
      { q: 'How does encapsulation provide data security?', a: 'By making data members private and providing controlled access through public member functions (getters/setters), preventing unauthorized or invalid modifications.' },
    ],
    mcqs: [
      { question: 'The default access specifier in a C++ class is:', options: ['public', 'private', 'protected', 'none'], correct: 1, explanation: 'By default, all members of a class are private unless explicitly specified otherwise.' },
      { question: 'Which access specifier allows access in derived class but not outside?', options: ['public', 'private', 'protected', 'friend'], correct: 2, explanation: 'Protected members are accessible within the class and its derived classes, but not from outside.' },
      { question: 'Encapsulation is achieved by:', options: ['Using only public members', 'Using inheritance', 'Bundling data and methods with access control', 'Using global variables'], correct: 2, explanation: 'Encapsulation bundles data and methods together in a class and controls access through access specifiers.' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain encapsulation with example. (5 marks)', marks: 5 },
      { year: '2022', q: 'What is data hiding? How is it implemented in C++? (5 marks)', marks: 5 },
      { year: '2021', q: 'Explain different access specifiers in C++. (5 marks)', marks: 5 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 3: ABSTRACTION
  // ═══════════════════════════════════════════
  {
    id: 'module-3',
    number: 3,
    title: 'Abstraction',
    subtitle: 'Showing Only What Matters',
    icon: '🎭',
    color: 'purple',
    sections: [
      {
        title: 'What is Abstraction?',
        blocks: [
          { type: 'text', content: 'Abstraction is the concept of showing only essential features of an object to the user and hiding the complex implementation details. The user interacts with a simplified interface without needing to understand how things work internally.' },
          { type: 'note', variant: 'exam', content: 'Exam definition: "Abstraction is the act of representing essential features without including background details or explanations. It focuses on what an object does rather than how it does it."' },
          { type: 'heading', content: 'Real-Life Examples of Abstraction' },
          { type: 'list', items: [
            'ATM Machine — You insert card, enter PIN, withdraw cash. You don\'t see the complex banking network behind it.',
            'Car — You use steering, brake, and accelerator. You don\'t need to know how the engine works internally.',
            'Smartphone — You tap to open apps. You don\'t see the millions of lines of code executing behind each tap.',
            'Email — You compose and send. You don\'t see the SMTP/IMAP protocols handling the delivery.',
          ]},
          { type: 'heading', content: 'How Abstraction Reduces Complexity' },
          { type: 'text', content: 'By hiding implementation details, abstraction allows programmers to work with high-level interfaces. You can use a class\'s public methods without understanding its internal logic. This reduces cognitive load and makes large systems manageable.' },
          { type: 'note', variant: 'tip', content: 'Difference between Encapsulation and Abstraction: Encapsulation is about HIDING data (using private), while Abstraction is about HIDING complexity (showing only what\'s needed). They work together but are different concepts.' },
        ]
      },
      {
        title: 'Abstraction in C++',
        blocks: [
          { type: 'text', content: 'In C++, abstraction is implemented through classes, access specifiers, and abstract classes (using pure virtual functions). Header files also provide abstraction — you use functions like cout without seeing the implementation.' },
          { type: 'code', title: 'Abstraction — Calculator Example', code: `#include <iostream>
using namespace std;

class Calculator {
  private:
    double result; // Hidden internal state
    double calculate(double a, double b, char op) {
      // Hidden implementation detail
      switch(op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return (b != 0) ? a/b : 0;
        default: return 0;
      }
    }
  public:
    // Simple interface - user doesn't see internals
    void compute(double a, double b, char op) {
      result = calculate(a, b, op);
      cout << a << " " << op << " " << b
           << " = " << result << endl;
    }
};

int main() {
  Calculator calc;
  calc.compute(10, 5, '+');
  calc.compute(10, 5, '*');
  calc.compute(10, 5, '/');
  return 0;
}`, output: `10 + 5 = 15
10 * 5 = 50
10 / 5 = 2` },
          { type: 'note', variant: 'exam', content: 'Benefits of Abstraction for exam answers: 1) Reduces complexity 2) Avoids code duplication 3) Increases security 4) Easy to modify implementation 5) Improves code readability' },
        ]
      },
    ],
    keyPoints: [
      'Abstraction shows only essential features, hides implementation details',
      'Difference from Encapsulation: Abstraction hides complexity; Encapsulation hides data',
      'Implemented via classes, access specifiers, header files, abstract classes',
      'Benefits: Reduced complexity, security, easier maintenance, modularity',
      'Real-life examples: ATM, Car, Smartphone, Email',
    ],
    vivaQuestions: [
      { q: 'What is abstraction?', a: 'Abstraction is the process of showing only essential features and hiding implementation details from the user.' },
      { q: 'How is abstraction different from encapsulation?', a: 'Encapsulation hides data by bundling it with methods and using access specifiers. Abstraction hides complexity by providing a simple interface. Encapsulation is about "how" to hide, Abstraction is about "what" to hide.' },
      { q: 'How is abstraction implemented in C++?', a: 'Through classes (public interface, private implementation), header files, and abstract classes with pure virtual functions.' },
    ],
    mcqs: [
      { question: 'Abstraction means:', options: ['Hiding data', 'Showing essential features, hiding details', 'Creating objects', 'Inheriting properties'], correct: 1, explanation: 'Abstraction is about showing only what is necessary and hiding the implementation complexity.' },
      { question: 'Which is an example of abstraction?', options: ['Using a private variable', 'Calling cout without knowing its implementation', 'Creating a derived class', 'Overloading an operator'], correct: 1, explanation: 'Using cout without knowing the internal streaming mechanism is a classic example of abstraction.' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain abstraction with real-life examples. (5 marks)', marks: 5 },
      { year: '2022', q: 'Differentiate encapsulation and abstraction. (3 marks)', marks: 3 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 4: CONSTRUCTORS
  // ═══════════════════════════════════════════
  {
    id: 'module-4',
    number: 4,
    title: 'Constructors',
    subtitle: 'Default, Parameterized, Copy, Dynamic & Overloading',
    icon: '🔨',
    color: 'orange',
    sections: [
      {
        title: 'Constructor Basics',
        blocks: [
          { type: 'text', content: 'A constructor is a special member function that is automatically called when an object is created. It has the same name as the class, has no return type (not even void), and is used to initialize objects.' },
          { type: 'list', items: [
            'Same name as the class',
            'No return type (not even void)',
            'Automatically invoked when object is created',
            'Can be overloaded',
            'Cannot be virtual (except in special cases)',
            'Declared in public section (usually)',
          ], variant: 'key-points' },
        ]
      },
      {
        title: 'Default Constructor',
        blocks: [
          { type: 'text', content: 'A default constructor is a constructor that takes no parameters. It initializes all data members to their default values. If no constructor is defined, the compiler provides a default constructor.' },
          { type: 'code', title: 'Default Constructor Example', code: `#include <iostream>
using namespace std;

class Rectangle {
  private:
    int length, width;
  public:
    Rectangle() {  // Default Constructor
      length = 0;
      width = 0;
      cout << "Default Constructor called" << endl;
    }
    int area() {
      return length * width;
    }
    void setDimensions(int l, int w) {
      length = l;
      width = w;
    }
};

int main() {
  Rectangle r1;  // Default constructor called
  cout << "Area: " << r1.area() << endl;
  r1.setDimensions(5, 3);
  cout << "Area: " << r1.area() << endl;
  return 0;
}`, output: `Default Constructor called
Area: 0
Area: 15` },
        ]
      },
      {
        title: 'Parameterized Constructor',
        blocks: [
          { type: 'text', content: 'A parameterized constructor accepts parameters to initialize objects with specific values at the time of creation. This allows each object to be initialized with different values.' },
          { type: 'code', title: 'Parameterized Constructor Example', code: `#include <iostream>
using namespace std;

class Rectangle {
  private:
    int length, width;
  public:
    Rectangle(int l, int w) {  // Parameterized Constructor
      length = l;
      width = w;
      cout << "Parameterized Constructor called" << endl;
    }
    int area() { return length * width; }
};

int main() {
  Rectangle r1(5, 3);           // Implicit call
  Rectangle r2 = Rectangle(4, 6); // Explicit call
  cout << "r1 Area: " << r1.area() << endl;
  cout << "r2 Area: " << r2.area() << endl;
  return 0;
}`, output: `Parameterized Constructor called
Parameterized Constructor called
r1 Area: 15
r2 Area: 24` },
          { type: 'note', variant: 'info', content: 'Two ways to call parameterized constructor: Implicit (Rectangle r1(5,3)) and Explicit (Rectangle r2 = Rectangle(5,3)). Both produce the same result.' },
        ]
      },
      {
        title: 'Copy Constructor',
        blocks: [
          { type: 'text', content: 'A copy constructor creates a new object as a copy of an existing object. It takes a reference to an object of the same class as a parameter. If not defined, the compiler provides a default copy constructor that performs shallow copy.' },
          { type: 'code', title: 'Copy Constructor Example', code: `#include <iostream>
using namespace std;

class Rectangle {
  private:
    int length, width;
  public:
    Rectangle(int l, int w) {
      length = l;
      width = w;
    }
    // Copy Constructor
    Rectangle(const Rectangle &obj) {
      length = obj.length;
      width = obj.width;
      cout << "Copy Constructor called" << endl;
    }
    int area() { return length * width; }
};

int main() {
  Rectangle r1(5, 3);
  Rectangle r2 = r1;  // Copy constructor called
  Rectangle r3(r1);   // Copy constructor called again
  cout << "r1 Area: " << r1.area() << endl;
  cout << "r2 Area: " << r2.area() << endl;
  return 0;
}`, output: `Copy Constructor called
Copy Constructor called
r1 Area: 15
r2 Area: 15` },
          { type: 'note', variant: 'warning', content: 'Shallow copy vs Deep copy: Default copy constructor does shallow copy (copies pointers, not the data they point to). For classes with dynamic memory, always implement your own copy constructor for deep copy.' },
        ]
      },
      {
        title: 'Dynamic Constructor',
        blocks: [
          { type: 'text', content: 'A dynamic constructor allocates memory dynamically at runtime using the "new" operator. This is useful when the amount of memory needed is not known at compile time.' },
          { type: 'code', title: 'Dynamic Constructor Example', code: `#include <iostream>
using namespace std;

class String {
  private:
    char *str;
    int len;
  public:
    String(const char *s) {  // Dynamic Constructor
      len = 0;
      while(s[len] != '\\0') len++;
      str = new char[len + 1];  // Dynamic allocation
      for(int i = 0; i <= len; i++)
        str[i] = s[i];
      cout << "Dynamic Constructor: " << str << endl;
    }
    void display() {
      cout << "String: " << str << endl;
      cout << "Length: " << len << endl;
    }
    ~String() {
      delete[] str;  // Free memory
    }
};

int main() {
  String s1("Hello");
  String s2("Object Oriented Programming");
  s1.display();
  s2.display();
  return 0;
}`, output: `Dynamic Constructor: Hello
Dynamic Constructor: Object Oriented Programming
String: Hello
Length: 5
String: Object Oriented Programming
Length: 26` },
        ]
      },
      {
        title: 'Constructor Overloading',
        blocks: [
          { type: 'text', content: 'Constructor overloading means defining multiple constructors in a class with different parameter lists. The appropriate constructor is called based on the arguments passed during object creation. This provides flexibility in object initialization.' },
          { type: 'code', title: 'Constructor Overloading Example', code: `#include <iostream>
using namespace std;

class Distance {
  private:
    int feet, inches;
  public:
    Distance() {  // Default
      feet = 0; inches = 0;
      cout << "Default constructor" << endl;
    }
    Distance(int f) {  // One parameter
      feet = f; inches = 0;
      cout << "One parameter constructor" << endl;
    }
    Distance(int f, int i) {  // Two parameters
      feet = f; inches = i;
      cout << "Two parameter constructor" << endl;
    }
    void display() {
      cout << feet << " feet " << inches << " inches" << endl;
    }
};

int main() {
  Distance d1;          // Default
  Distance d2(10);      // One parameter
  Distance d3(5, 8);    // Two parameters
  d1.display();
  d2.display();
  d3.display();
  return 0;
}`, output: `Default constructor
One parameter constructor
Two parameter constructor
0 feet 0 inches
10 feet 0 inches
5 feet 8 inches` },
          { type: 'note', variant: 'exam', content: 'Key exam point: Constructor overloading is resolved at compile-time based on the number and type of arguments. This is an example of compile-time polymorphism.' },
        ]
      },
    ],
    keyPoints: [
      'Constructor has same name as class, no return type, called automatically on object creation',
      'Default Constructor: No parameters, initializes to default values',
      'Parameterized Constructor: Takes parameters to initialize with specific values',
      'Copy Constructor: Creates a copy of an existing object (Rectangle r2 = r1)',
      'Dynamic Constructor: Allocates memory dynamically using "new"',
      'Constructor Overloading: Multiple constructors with different parameter lists',
    ],
    vivaQuestions: [
      { q: 'What is a constructor?', a: 'A special member function with same name as class, no return type, automatically called when object is created, used to initialize objects.' },
      { q: 'What is a copy constructor?', a: 'A constructor that creates a new object as a copy of an existing object. It takes a reference to an object of the same class as parameter.' },
      { q: 'What is the difference between shallow copy and deep copy?', a: 'Shallow copy copies only the pointer addresses (not the data). Deep copy allocates new memory and copies the actual data. Use deep copy for classes with dynamic memory.' },
      { q: 'Can constructors be overloaded?', a: 'Yes, multiple constructors can be defined with different parameter lists. The compiler selects the appropriate one based on arguments.' },
      { q: 'What happens if no constructor is defined?', a: 'The compiler provides a default constructor that performs no initialization (garbage values for primitive types).' },
    ],
    mcqs: [
      { question: 'A constructor is called when:', options: ['Object is destroyed', 'Object is created', 'Function is called', 'Program ends'], correct: 1, explanation: 'A constructor is automatically invoked when an object is created.' },
      { question: 'A copy constructor takes:', options: ['No arguments', 'Object by value', 'Reference to an object of same class', 'Pointer to an object'], correct: 2, explanation: 'Copy constructor takes a reference to an object of the same class as parameter: ClassName(const ClassName &obj).' },
      { question: 'Constructor overloading is an example of:', options: ['Runtime polymorphism', 'Compile-time polymorphism', 'Inheritance', 'Abstraction'], correct: 1, explanation: 'Constructor overloading is resolved at compile-time based on arguments, making it compile-time polymorphism.' },
      { question: 'A dynamic constructor uses which operator?', options: ['malloc', 'new', 'alloc', 'create'], correct: 1, explanation: 'The "new" operator is used in C++ for dynamic memory allocation in constructors.' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain different types of constructors with examples. (10 marks)', marks: 10 },
      { year: '2022', q: 'Write a program to demonstrate copy constructor. (5 marks)', marks: 5 },
      { year: '2022', q: 'What is constructor overloading? Give example. (5 marks)', marks: 5 },
      { year: '2021', q: 'Explain dynamic constructor with example. (5 marks)', marks: 5 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 5: THIS POINTER
  // ═══════════════════════════════════════════
  {
    id: 'module-5',
    number: 5,
    title: 'This Pointer',
    subtitle: 'Pointer to Current Object',
    icon: '👆',
    color: 'cyan',
    sections: [
      {
        title: 'What is the "this" Pointer?',
        blocks: [
          { type: 'text', content: 'The "this" pointer is a special pointer that is automatically passed to every non-static member function. It points to the object that has called the member function. Every object has access to its own address through the "this" pointer.' },
          { type: 'list', items: [
            '"this" is a keyword in C++',
            'It is a constant pointer (cannot be modified)',
            'Available only inside non-static member functions',
            'Points to the object that invoked the function',
            'Type: ClassName* const this',
          ], variant: 'key-points' },
          { type: 'heading', content: 'Uses of "this" Pointer' },
          { type: 'list', items: [
            'Resolving ambiguity when parameter names match data member names',
            'Returning the current object (*this) from a function',
            'Method chaining (returning reference to current object)',
            'Passing current object as argument to another function',
          ]},
          { type: 'code', title: 'this Pointer — Resolving Ambiguity', code: `#include <iostream>
using namespace std;

class Student {
  private:
    int rollNo;
    string name;
  public:
    // Without 'this', rollNo = rollNo would be ambiguous
    Student& setData(int rollNo, string name) {
      this->rollNo = rollNo;  // this->rollNo is member
      this->name = name;      // this->name is member
      return *this;           // Return current object
    }
    void display() {
      cout << "Roll: " << this->rollNo
           << ", Name: " << this->name << endl;
    }
};

int main() {
  Student s;
  s.setData(101, "Amit").display();  // Method chaining
  return 0;
}`, output: `Roll: 101, Name: Amit` },
          { type: 'note', variant: 'exam', content: 'Method chaining is achieved by returning *this (reference to current object) from member functions. This allows chaining like: obj.setA(5).setB(10).show().' },
        ]
      },
    ],
    keyPoints: [
      '"this" pointer points to the object that called the member function',
      'Used to resolve naming conflicts between parameters and data members',
      'Type is ClassName* const (constant pointer)',
      'Returning *this enables method chaining',
      'Not available in static member functions or friend functions',
    ],
    vivaQuestions: [
      { q: 'What is the "this" pointer?', a: 'It is a constant pointer automatically passed to non-static member functions, pointing to the object that invoked the function.' },
      { q: 'When is "this" pointer used?', a: 'To resolve ambiguity between local variables and data members with same names, for method chaining, and to return the current object.' },
      { q: 'Can "this" be used in static functions?', a: 'No, static member functions do not have a "this" pointer because they belong to the class, not to any specific object.' },
    ],
    mcqs: [
      { question: '"this" pointer points to:', options: ['Class', 'Current object', 'Next object', 'Previous object'], correct: 1, explanation: '"this" points to the object that called the member function.' },
      { question: '"this" is available in:', options: ['Static functions', 'Friend functions', 'Non-static member functions', 'Global functions'], correct: 2, explanation: '"this" is only available inside non-static member functions.' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain the "this" pointer with example. (5 marks)', marks: 5 },
      { year: '2021', q: 'What is method chaining? Implement using "this" pointer. (5 marks)', marks: 5 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 6: FRIEND FUNCTION
  // ═══════════════════════════════════════════
  {
    id: 'module-6',
    number: 6,
    title: 'Friend Function',
    subtitle: 'Accessing Private Members from Outside',
    icon: '🤝',
    color: 'pink',
    sections: [
      {
        title: 'What is a Friend Function?',
        blocks: [
          { type: 'text', content: 'A friend function is a function that is not a member of a class but is granted access to the class\'s private and protected members. It is declared inside the class with the "friend" keyword. Friendship is granted, not taken — the class must declare the function as a friend.' },
          { type: 'list', items: [
            'Declared with "friend" keyword inside the class',
            'Not a member function — cannot be called with object.member() syntax',
            'Can access private and protected members of the class',
            'Friendship is granted, not taken (class gives permission)',
            'Friendship is NOT inherited or transitive',
          ], variant: 'key-points' },
          { type: 'code', title: 'Friend Function — Adding Two Objects', code: `#include <iostream>
using namespace std;

class Box {
  private:
    int length;
  public:
    Box(int l) : length(l) {}
    friend int addLengths(Box b1, Box b2);  // Friend declaration
};

// Friend function definition (NOT a member function)
int addLengths(Box b1, Box b2) {
  // Can access private members directly
  return b1.length + b2.length;
}

int main() {
  Box box1(10), box2(20);
  cout << "Sum of lengths: " << addLengths(box1, box2) << endl;
  return 0;
}`, output: `Sum of lengths: 30` },
          { type: 'note', variant: 'tip', content: 'Friend functions are commonly used when: 1) An external function needs to access private data of two different classes 2) Operator overloading (especially << and >>) 3) When two classes need to share a common function.' },
        ]
      },
      {
        title: 'Friend Class',
        blocks: [
          { type: 'text', content: 'A friend class is a class whose ALL member functions are friends of another class. If Class B is declared as a friend of Class A, then all member functions of Class B can access private and protected members of Class A.' },
          { type: 'code', title: 'Friend Class Example', code: `#include <iostream>
using namespace std;

class Data {
  private:
    int value;
  public:
    Data(int v) : value(v) {}
    friend class Printer;  // Printer is a friend class
};

class Printer {
  public:
    void showValue(Data d) {
      // Can access private 'value' of Data class
      cout << "Value: " << d.value << endl;
    }
    void doubleValue(Data d) {
      cout << "Double: " << d.value * 2 << endl;
    }
};

int main() {
  Data obj(42);
  Printer p;
  p.showValue(obj);
  p.doubleValue(obj);
  return 0;
}`, output: `Value: 42
Double: 84` },
        ]
      },
    ],
    keyPoints: [
      'Friend function uses "friend" keyword, declared inside the class',
      'Not a member function — called directly, not through object',
      'Can access private/protected members of the granting class',
      'Friendship is NOT inherited, NOT transitive, NOT reciprocal',
      'Friend class: all member functions of one class are friends of another',
    ],
    vivaQuestions: [
      { q: 'What is a friend function?', a: 'A function declared with "friend" keyword inside a class that can access private and protected members of that class, even though it is not a member of the class.' },
      { q: 'Is friendship inherited?', a: 'No, friendship is not inherited. If a base class has a friend function, the derived class does not automatically get that friend.' },
      { q: 'When should you use friend functions?', a: 'When an external function needs access to private members of a class, for operator overloading (especially << and >>), and when two classes need to share a function.' },
    ],
    mcqs: [
      { question: 'Friend function is declared with keyword:', options: ['virtual', 'friend', 'static', 'inline'], correct: 1, explanation: 'The "friend" keyword is used to declare a friend function or class.' },
      { question: 'Friendship in C++ is:', options: ['Inherited', 'Transitive', 'Reciprocal', 'None of these'], correct: 3, explanation: 'Friendship is not inherited, not transitive (friend of friend is not a friend), and not reciprocal (if A is friend of B, B is not automatically friend of A).' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain friend function with example. Write a program to add two complex numbers using friend function. (10 marks)', marks: 10 },
      { year: '2022', q: 'What is friend class? Explain with example. (5 marks)', marks: 5 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 7: INLINE FUNCTION
  // ═══════════════════════════════════════════
  {
    id: 'module-7',
    number: 7,
    title: 'Inline Function',
    subtitle: 'Performance Optimization Technique',
    icon: '⚡',
    color: 'yellow',
    sections: [
      {
        title: 'What is an Inline Function?',
        blocks: [
          { type: 'text', content: 'An inline function is a function where the compiler is requested to insert the complete body of the function at every point where it is called, instead of transferring control to the function. This eliminates the overhead of function calls (stack operations, parameter passing, return).' },
          { type: 'code', title: 'Inline Function Example', code: `#include <iostream>
using namespace std;

inline int square(int x) {
  return x * x;
}

inline int max(int a, int b) {
  return (a > b) ? a : b;
}

int main() {
  cout << "Square of 5: " << square(5) << endl;
  cout << "Square of 10: " << square(10) << endl;
  cout << "Max of 3, 7: " << max(3, 7) << endl;
  return 0;
}`, output: `Square of 5: 25
Square of 10: 100
Max of 3, 7: 7` },
          { type: 'heading', content: 'Advantages' },
          { type: 'list', items: [
            'Eliminates function call overhead (faster execution)',
            'No extra memory for stack operations',
            'Better performance for small, frequently called functions',
            'Compiler performs type checking (unlike macros)',
          ]},
          { type: 'heading', content: 'Limitations' },
          { type: 'list', items: [
            'Code bloat if function body is large (increases executable size)',
            'Not suitable for functions with loops, switch, goto, recursion',
            'Compiler may ignore inline request for large functions',
            'May not work with static variables inside function',
          ]},
          { type: 'note', variant: 'exam', content: 'Key viva question: Difference between inline function and macro — Inline is type-safe, evaluated by compiler, can have return type. Macro is preprocessor directive, no type checking, error-prone.' },
        ]
      },
    ],
    keyPoints: [
      'Inline function body is substituted at call site by the compiler',
      'Reduces function call overhead — faster execution for small functions',
      'Use "inline" keyword before function definition',
      'Functions defined inside class body are implicitly inline',
      'Not suitable for large functions, recursive functions, or functions with loops',
      'Compiler may ignore inline request — it\'s a suggestion, not a command',
    ],
    vivaQuestions: [
      { q: 'What is an inline function?', a: 'An inline function is one where the compiler replaces the function call with the function body code, eliminating the function call overhead.' },
      { q: 'When should you NOT use inline?', a: 'When the function is large, has loops, recursion, switch statements, or is called from many places (causes code bloat).' },
      { q: 'Difference between inline and macro?', a: 'Inline is handled by compiler with type checking. Macro is handled by preprocessor without type checking. Inline is safer.' },
    ],
    mcqs: [
      { question: 'Inline functions are expanded by:', options: ['Preprocessor', 'Compiler', 'Linker', 'Loader'], correct: 1, explanation: 'Inline function expansion is done by the compiler, unlike macros which are expanded by the preprocessor.' },
      { question: 'Functions defined inside class body are:', options: ['Always virtual', 'Always static', 'Implicitly inline', 'Never inline'], correct: 2, explanation: 'Member functions defined inside the class body are implicitly treated as inline functions.' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain inline function with advantages and limitations. (5 marks)', marks: 5 },
      { year: '2021', q: 'Differentiate inline function and macro. (3 marks)', marks: 3 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 8: INHERITANCE
  // ═══════════════════════════════════════════
  {
    id: 'module-8',
    number: 8,
    title: 'Inheritance',
    subtitle: 'Single, Multiple, Multilevel, Hierarchical, Hybrid',
    icon: '🧬',
    color: 'indigo',
    sections: [
      {
        title: 'What is Inheritance?',
        blocks: [
          { type: 'text', content: 'Inheritance is the mechanism by which a new class (derived class) acquires the properties (data members) and behaviors (member functions) of an existing class (base class). It represents the "IS-A" relationship and promotes code reusability.' },
          { type: 'list', items: [
            'Base Class (Parent/Superclass) — the class being inherited from',
            'Derived Class (Child/Subclass) — the class that inherits',
            'IS-A relationship: Dog IS-A Animal, Car IS-A Vehicle',
            'Promotes code reusability — no need to rewrite common code',
            'Supports hierarchical classification of real-world entities',
          ], variant: 'key-points' },
          { type: 'code', title: 'Basic Inheritance Syntax', code: `#include <iostream>
using namespace std;

class Animal {  // Base class
  public:
    void eat() { cout << "Eating..." << endl; }
    void sleep() { cout << "Sleeping..." << endl; }
};

class Dog : public Animal {  // Derived class
  public:
    void bark() { cout << "Barking..." << endl; }
};

int main() {
  Dog d;
  d.eat();    // Inherited from Animal
  d.sleep();  // Inherited from Animal
  d.bark();   // Dog's own method
  return 0;
}`, output: `Eating...
Sleeping...
Barking...` },
        ]
      },
      {
        title: 'Types of Inheritance',
        blocks: [
          { type: 'comparison', title: 'Inheritance Types Overview', headers: ['Type', 'Description', 'Example'], rows: [
            ['Single', 'One base → One derived', 'Animal → Dog'],
            ['Multiple', 'Multiple bases → One derived', 'Father + Mother → Child'],
            ['Multilevel', 'Chain of inheritance', 'Animal → Dog → Puppy'],
            ['Hierarchical', 'One base → Multiple derived', 'Animal → Dog, Cat, Cow'],
            ['Hybrid', 'Combination of types', 'Multiple + Multilevel'],
          ]},
        ]
      },
      {
        title: 'Single Inheritance',
        blocks: [
          { type: 'text', content: 'One base class is inherited by one derived class. This is the simplest form of inheritance.' },
          { type: 'diagram', description: 'Base Class → Derived Class (single arrow)', diagramType: 'single-inheritance' },
          { type: 'code', title: 'Single Inheritance — Vehicle & Car', code: `#include <iostream>
using namespace std;

class Vehicle {
  protected:
    string brand;
  public:
    void setBrand(string b) { brand = b; }
    void honk() { cout << "Tuut, tuut!" << endl; }
};

class Car : public Vehicle {
  private:
    int wheels;
  public:
    void setWheels(int w) { wheels = w; }
    void display() {
      cout << brand << " car with "
           << wheels << " wheels" << endl;
    }
};

int main() {
  Car c;
  c.setBrand("Toyota");
  c.setWheels(4);
  c.honk();
  c.display();
  return 0;
}`, output: `Tuut, tuut!
Toyota car with 4 wheels` },
        ]
      },
      {
        title: 'Multiple Inheritance',
        blocks: [
          { type: 'text', content: 'A derived class inherits from more than one base class. The derived class gets features from all base classes. This can lead to ambiguity (diamond problem) which is resolved using virtual base classes.' },
          { type: 'code', title: 'Multiple Inheritance Example', code: `#include <iostream>
using namespace std;

class Father {
  public:
    void playSports() {
      cout << "Father plays cricket" << endl;
    }
};

class Mother {
  public:
    void sing() {
      cout << "Mother sings beautifully" << endl;
    }
};

class Child : public Father, public Mother {
  public:
    void study() {
      cout << "Child studies hard" << endl;
    }
};

int main() {
  Child c;
  c.playSports();  // From Father
  c.sing();        // From Mother
  c.study();       // Own method
  return 0;
}`, output: `Father plays cricket
Mother sings beautifully
Child studies hard` },
        ]
      },
      {
        title: 'Multilevel Inheritance',
        blocks: [
          { type: 'text', content: 'A derived class becomes the base class for another class, forming a chain. Class C inherits from B, and B inherits from A.' },
          { type: 'code', title: 'Multilevel Inheritance', code: `#include <iostream>
using namespace std;

class GrandParent {
  public:
    void wisdom() { cout << "I have wisdom" << endl; }
};

class Parent : public GrandParent {
  public:
    void experience() { cout << "I have experience" << endl; }
};

class Child : public Parent {
  public:
    void energy() { cout << "I have energy" << endl; }
};

int main() {
  Child c;
  c.wisdom();     // From GrandParent
  c.experience(); // From Parent
  c.energy();     // Own method
  return 0;
}`, output: `I have wisdom
I have experience
I have energy` },
        ]
      },
    ],
    keyPoints: [
      'Inheritance allows a new class to acquire properties of an existing class',
      'Base class = Parent, Derived class = Child',
      'Modes: public (most common), protected, private inheritance',
      'Single: 1 base → 1 derived | Multiple: 2+ bases → 1 derived',
      'Multilevel: Chain | Hierarchical: 1 base → 2+ derived | Hybrid: Combination',
      'Promotes code reusability, supports polymorphism',
    ],
    vivaQuestions: [
      { q: 'What is inheritance?', a: 'Inheritance is the mechanism by which a new class acquires properties and behaviors of an existing class, promoting code reusability.' },
      { q: 'What are the types of inheritance?', a: 'Single, Multiple, Multilevel, Hierarchical, and Hybrid inheritance.' },
      { q: 'What is the diamond problem?', a: 'In multiple inheritance, when two base classes inherit from the same grandparent, the derived class gets two copies of grandparent members. Solved using virtual base class.' },
      { q: 'What is virtual base class?', a: 'A base class declared with "virtual" keyword during inheritance to prevent duplicate copies in diamond problem.' },
    ],
    mcqs: [
      { question: 'In single inheritance, the derived class inherits from:', options: ['Multiple classes', 'One class', 'No class', 'Two classes'], correct: 1, explanation: 'Single inheritance involves one base class and one derived class.' },
      { question: 'Which inheritance type forms a chain?', options: ['Single', 'Multiple', 'Multilevel', 'Hierarchical'], correct: 2, explanation: 'Multilevel inheritance forms a chain: A → B → C.' },
      { question: 'The diamond problem occurs in:', options: ['Single inheritance', 'Multilevel inheritance', 'Multiple inheritance', 'Hierarchical inheritance'], correct: 2, explanation: 'The diamond problem occurs when a class inherits from two classes that both inherit from a common base class.' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain different types of inheritance with diagrams and examples. (10 marks)', marks: 10 },
      { year: '2022', q: 'Write a program demonstrating multiple inheritance. (5 marks)', marks: 5 },
      { year: '2022', q: 'What is virtual base class? Why is it needed? (5 marks)', marks: 5 },
      { year: '2021', q: 'Write a program for multilevel inheritance. (5 marks)', marks: 5 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 9: POLYMORPHISM
  // ═══════════════════════════════════════════
  {
    id: 'module-9',
    number: 9,
    title: 'Polymorphism',
    subtitle: 'Compile-Time & Run-Time Polymorphism',
    icon: '🔄',
    color: 'red',
    sections: [
      {
        title: 'What is Polymorphism?',
        blocks: [
          { type: 'text', content: 'Polymorphism means "many forms". It is the ability of a single function or operator to behave differently in different contexts. In C++, polymorphism allows objects of different classes to be treated through a common interface.' },
          { type: 'comparison', title: 'Compile-Time vs Run-Time Polymorphism', headers: ['Feature', 'Compile-Time', 'Run-Time'], rows: [
            ['Also called', 'Static/Early Binding', 'Dynamic/Late Binding'],
            ['Resolved at', 'Compile time', 'Runtime'],
            ['Mechanism', 'Function/Operator Overloading', 'Virtual Functions'],
            ['Performance', 'Faster', 'Slightly slower'],
            ['Flexibility', 'Less flexible', 'More flexible'],
            ['Examples', 'Same function name, diff params', 'Base pointer, derived object'],
          ]},
        ]
      },
      {
        title: 'Function Overloading',
        blocks: [
          { type: 'text', content: 'Function overloading allows multiple functions with the same name but different parameter lists (different number or types of parameters). The compiler selects the appropriate function based on the arguments — this is compile-time polymorphism.' },
          { type: 'code', title: 'Function Overloading Example', code: `#include <iostream>
using namespace std;

int add(int a, int b) {
  return a + b;
}

double add(double a, double b) {
  return a + b;
}

int add(int a, int b, int c) {
  return a + b + c;
}

int main() {
  cout << "add(5, 3) = " << add(5, 3) << endl;
  cout << "add(2.5, 3.7) = " << add(2.5, 3.7) << endl;
  cout << "add(1, 2, 3) = " << add(1, 2, 3) << endl;
  return 0;
}`, output: `add(5, 3) = 8
add(2.5, 3.7) = 6.2
add(1, 2, 3) = 6` },
          { type: 'note', variant: 'info', content: 'Rules for function overloading: Functions must differ in (1) number of parameters, OR (2) types of parameters. Just changing return type is NOT sufficient for overloading.' },
        ]
      },
      {
        title: 'Operator Overloading',
        blocks: [
          { type: 'text', content: 'Operator overloading allows existing C++ operators to be redefined to work with user-defined types (objects). You can overload operators like +, -, *, /, <<, >>, ==, etc. to work with your class objects.' },
          { type: 'code', title: 'Binary Operator Overloading — Complex Number Addition', code: `#include <iostream>
using namespace std;

class Complex {
  private:
    float real, imag;
  public:
    Complex() : real(0), imag(0) {}
    Complex(float r, float i) : real(r), imag(i) {}

    // Overload + operator
    Complex operator+(Complex c) {
      Complex temp;
      temp.real = real + c.real;
      temp.imag = imag + c.imag;
      return temp;
    }

    // Overload << operator (friend function)
    friend ostream& operator<<(ostream &out, Complex c) {
      out << c.real << " + " << c.imag << "i";
      return out;
    }
};

int main() {
  Complex c1(3.5, 2.5), c2(1.5, 4.5), c3;
  c3 = c1 + c2;  // Uses overloaded +
  cout << "c1 = " << c1 << endl;
  cout << "c2 = " << c2 << endl;
  cout << "c1 + c2 = " << c3 << endl;
  return 0;
}`, output: `c1 = 3.5 + 2.5i
c2 = 1.5 + 4.5i
c1 + c2 = 5 + 7i` },
          { type: 'code', title: 'Unary Operator Overloading — Negate Complex', code: `#include <iostream>
using namespace std;

class Complex {
  private:
    float real, imag;
  public:
    Complex(float r = 0, float i = 0) : real(r), imag(i) {}

    // Unary minus operator overloading
    Complex operator-() {
      return Complex(-real, -imag);
    }

    void display() {
      cout << real << " + " << imag << "i" << endl;
    }
};

int main() {
  Complex c1(3, -4);
  Complex c2 = -c1;  // Uses overloaded unary -
  c1.display();
  c2.display();
  return 0;
}`, output: `3 + -4i
-3 + 4i` },
          { type: 'note', variant: 'exam', content: 'Operators that CANNOT be overloaded: :: (scope resolution), . (member access), .* (pointer to member), ?: (ternary), sizeof, typeid. Remember these for viva!' },
        ]
      },
    ],
    keyPoints: [
      'Polymorphism = "Many forms" — same interface, different behavior',
      'Compile-time: Function overloading, operator overloading',
      'Run-time: Virtual functions, dynamic binding',
      'Function overloading: Same name, different parameters',
      'Operator overloading: Redefine operators for user-defined types',
      'Cannot overload :: . .* ?: sizeof typeid operators',
    ],
    vivaQuestions: [
      { q: 'What is polymorphism?', a: 'Polymorphism is the ability of a function or operator to behave differently in different contexts. It means "many forms".' },
      { q: 'What is the difference between compile-time and run-time polymorphism?', a: 'Compile-time is resolved at compile time via overloading. Run-time is resolved at runtime via virtual functions and base pointers.' },
      { q: 'Which operators cannot be overloaded?', a: ':: . .* ?: sizeof typeid — these six operators cannot be overloaded.' },
      { q: 'What is the syntax for operator overloading?', a: 'returnType operator symbol(parameters) { // implementation }' },
    ],
    mcqs: [
      { question: 'Function overloading is an example of:', options: ['Runtime polymorphism', 'Compile-time polymorphism', 'Inheritance', 'Abstraction'], correct: 1, explanation: 'Function overloading is resolved at compile time, making it compile-time (static) polymorphism.' },
      { question: 'Which operator cannot be overloaded?', options: ['+', '<<', '::', '=='], correct: 2, explanation: 'The scope resolution operator (::) cannot be overloaded in C++.' },
      { question: 'To overload binary operator using member function, how many arguments?', options: ['0', '1', '2', '3'], correct: 1, explanation: 'For binary operator overloading using member function, one argument is passed (the second operand). The first operand is the calling object.' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain polymorphism and its types with examples. (10 marks)', marks: 10 },
      { year: '2023', q: 'Write a program to overload + operator for complex numbers. (5 marks)', marks: 5 },
      { year: '2022', q: 'Write a program for function overloading. (5 marks)', marks: 5 },
      { year: '2021', q: 'Differentiate compile-time and run-time polymorphism. (5 marks)', marks: 5 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 10: VIRTUAL FUNCTIONS
  // ═══════════════════════════════════════════
  {
    id: 'module-10',
    number: 10,
    title: 'Virtual Functions',
    subtitle: 'Late Binding, Pure Virtual & Abstract Classes',
    icon: '🌀',
    color: 'teal',
    sections: [
      {
        title: 'What are Virtual Functions?',
        blocks: [
          { type: 'text', content: 'A virtual function is a member function declared with the "virtual" keyword in the base class. It tells the compiler to perform late binding (dynamic binding) — the function to be called is determined at runtime based on the actual object type, not the pointer type.' },
          { type: 'list', items: [
            'Declared with "virtual" keyword in base class',
            'Enables runtime polymorphism (late binding)',
            'Called through base class pointer or reference',
            'Function selection happens at runtime based on object type',
            'Virtual functions are automatically virtual in derived classes',
          ], variant: 'key-points' },
          { type: 'code', title: 'Virtual Function — Runtime Polymorphism', code: `#include <iostream>
using namespace std;

class Shape {
  public:
    virtual void draw() {  // Virtual function
      cout << "Drawing Shape" << endl;
    }
    virtual float area() = 0;  // Pure virtual
};

class Circle : public Shape {
    float radius;
  public:
    Circle(float r) : radius(r) {}
    void draw() override {  // Override
      cout << "Drawing Circle" << endl;
    }
    float area() override {
      return 3.14159 * radius * radius;
    }
};

class Rectangle : public Shape {
    float l, w;
  public:
    Rectangle(float len, float wid) : l(len), w(wid) {}
    void draw() override {
      cout << "Drawing Rectangle" << endl;
    }
    float area() override {
      return l * w;
    }
};

int main() {
  Shape *s;  // Base pointer
  Circle c(5);
  Rectangle r(4, 6);

  s = &c;
  s->draw();  // Calls Circle::draw()
  cout << "Area: " << s->area() << endl;

  s = &r;
  s->draw();  // Calls Rectangle::draw()
  cout << "Area: " << s->area() << endl;
  return 0;
}`, output: `Drawing Circle
Area: 78.5398
Drawing Rectangle
Area: 24` },
          { type: 'note', variant: 'exam', content: 'KEY CONCEPT: Without "virtual", the base class pointer would call Shape::draw() regardless of what object it points to. WITH "virtual", the actual object type determines which function is called. This is the essence of runtime polymorphism!' },
        ]
      },
      {
        title: 'Pure Virtual Functions & Abstract Classes',
        blocks: [
          { type: 'text', content: 'A pure virtual function is declared by assigning 0 in its declaration. A class with at least one pure virtual function becomes an abstract class. Abstract classes cannot be instantiated — they serve as interfaces that derived classes must implement.' },
          { type: 'code', title: 'Abstract Class Example', code: `// Abstract class
class Shape {
  public:
    virtual float area() = 0;  // Pure virtual
    virtual void display() = 0; // Pure virtual
};

// Concrete class - must implement all pure virtuals
class Triangle : public Shape {
    float base, height;
  public:
    Triangle(float b, float h) : base(b), height(h) {}
    float area() override {
      return 0.5 * base * height;
    }
    void display() override {
      cout << "Triangle: base=" << base
           << ", height=" << height << endl;
      cout << "Area = " << area() << endl;
    }
};

int main() {
  // Shape s;  // ERROR: Cannot instantiate abstract class
  Triangle t(6, 4);
  t.display();
  return 0;
}`, output: `Triangle: base=6, height=4
Area = 12` },
          { type: 'list', items: [
            'Abstract class has at least one pure virtual function (= 0)',
            'Cannot create objects of abstract class',
            'Derived class MUST implement all pure virtual functions',
            'If derived class doesn\'t implement all pure virtuals, it also becomes abstract',
            'Abstract classes define an interface/contract for derived classes',
          ], variant: 'key-points' },
        ]
      },
    ],
    keyPoints: [
      'Virtual function enables runtime polymorphism via late binding',
      'Base pointer pointing to derived object calls derived class function',
      'Pure virtual function: virtual returnType func() = 0',
      'Abstract class: contains at least one pure virtual function, cannot be instantiated',
      'Dynamic binding: function call resolved at runtime based on object type',
      'Virtual functions work through vtable (virtual function table)',
    ],
    vivaQuestions: [
      { q: 'What is a virtual function?', a: 'A member function declared with "virtual" keyword that enables runtime polymorphism by performing late binding — function to call is determined at runtime.' },
      { q: 'What is a pure virtual function?', a: 'A virtual function with no implementation in base class, declared as "virtual return_type func() = 0". Derived classes must provide implementation.' },
      { q: 'What is an abstract class?', a: 'A class with at least one pure virtual function. It cannot be instantiated. It serves as a base class that defines an interface.' },
      { q: 'What is late binding?', a: 'The process of resolving function calls at runtime rather than compile time, based on the actual type of the object.' },
    ],
    mcqs: [
      { question: 'Virtual functions enable:', options: ['Early binding', 'Late binding', 'No binding', 'Static binding'], correct: 1, explanation: 'Virtual functions enable late binding (dynamic binding) where the function call is resolved at runtime.' },
      { question: 'An abstract class can have:', options: ['Only pure virtual functions', 'At least one pure virtual function', 'No member functions', 'Only constructors'], correct: 1, explanation: 'A class becomes abstract if it has at least one pure virtual function. It can also have other normal member functions.' },
      { question: 'Pure virtual function syntax:', options: ['virtual void f() { }', 'virtual void f() = 0', 'void f() virtual', 'pure virtual void f()'], correct: 1, explanation: 'A pure virtual function is declared by assigning 0: virtual void f() = 0;' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain virtual function and runtime polymorphism with example. (10 marks)', marks: 10 },
      { year: '2022', q: 'What is abstract class? Write a program to demonstrate it. (5 marks)', marks: 5 },
      { year: '2022', q: 'Differentiate early binding and late binding. (3 marks)', marks: 3 },
      { year: '2021', q: 'What is pure virtual function? Explain with example. (5 marks)', marks: 5 },
    ],
  },

  // ═══════════════════════════════════════════
  // MODULE 11: TEMPLATES
  // ═══════════════════════════════════════════
  {
    id: 'module-11',
    number: 11,
    title: 'Templates',
    subtitle: 'Function Templates, Class Templates & Generic Programming',
    icon: '📋',
    color: 'violet',
    sections: [
      {
        title: 'What are Templates?',
        blocks: [
          { type: 'text', content: 'Templates are a powerful feature that allows writing generic code — code that works with any data type. Instead of writing separate functions or classes for int, float, double, etc., you write one template that handles all types. This is called generic programming.' },
          { type: 'list', items: [
            'Write once, use with any data type',
            'Also known as parameterized types',
            'Eliminates code duplication',
            'Type safety is maintained (unlike void pointers)',
            'Resolved at compile time (no runtime overhead)',
          ], variant: 'key-points' },
        ]
      },
      {
        title: 'Function Templates',
        blocks: [
          { type: 'text', content: 'A function template defines a generic function that can work with different data types. The type is specified as a template parameter.' },
          { type: 'code', title: 'Function Template — Generic Swap', code: `#include <iostream>
using namespace std;

template <class T>
T add(T a, T b) {
  return a + b;
}

template <class T>
void swapValues(T &a, T &b) {
  T temp = a;
  a = b;
  b = temp;
}

int main() {
  cout << add(5, 3) << endl;         // int
  cout << add(2.5, 3.7) << endl;     // double
  cout << add<string>("Hello ", "World") << endl;

  int x = 10, y = 20;
  swapValues(x, y);
  cout << "x=" << x << ", y=" << y << endl;
  return 0;
}`, output: `8
6.2
Hello World
x=20, y=10` },
        ]
      },
      {
        title: 'Class Templates',
        blocks: [
          { type: 'text', content: 'A class template defines a generic class where the data type of members is parameterized. This allows creating container classes like Stack, Queue, Array that work with any type.' },
          { type: 'code', title: 'Class Template — Generic Array', code: `#include <iostream>
using namespace std;

template <class T, int size>
class Array {
  private:
    T arr[size];
  public:
    void set(int index, T value) {
      arr[index] = value;
    }
    T get(int index) {
      return arr[index];
    }
    T findMax() {
      T max = arr[0];
      for(int i = 1; i < size; i++) {
        if(arr[i] > max) max = arr[i];
      }
      return max;
    }
};

int main() {
  Array<int, 5> a1;
  a1.set(0, 10); a1.set(1, 30);
  a1.set(2, 20); a1.set(3, 50);
  a1.set(4, 40);
  cout << "Max int: " << a1.findMax() << endl;

  Array<float, 3> a2;
  a2.set(0, 1.5); a2.set(1, 3.7); a2.set(2, 2.1);
  cout << "Max float: " << a2.findMax() << endl;
  return 0;
}`, output: `Max int: 50
Max float: 3.7` },
          { type: 'heading', content: 'Multiple Template Parameters' },
          { type: 'code', title: 'Multiple Parameters Template', code: `#include <iostream>
using namespace std;

template <class T1, class T2>
class Pair {
  public:
    T1 first;
    T2 second;
    Pair(T1 a, T2 b) : first(a), second(b) {}
    void display() {
      cout << first << " : " << second << endl;
    }
};

int main() {
  Pair<string, int> p1("Age", 21);
  Pair<string, double> p2("PI", 3.14159);
  Pair<int, char> p3(1, 'A');
  p1.display();
  p2.display();
  p3.display();
  return 0;
}`, output: `Age : 21
PI : 3.14159
1 : A` },
        ]
      },
    ],
    keyPoints: [
      'Templates enable generic programming — write once, use with any type',
      'Function template: template <class T> returnType func(T param)',
      'Class template: template <class T> class ClassName { ... }',
      'Multiple parameters: template <class T1, class T2>',
      'Resolved at compile time — no runtime overhead',
      'Eliminates code duplication for different data types',
    ],
    vivaQuestions: [
      { q: 'What are templates?', a: 'Templates allow writing generic code that works with any data type. They are the foundation of generic programming in C++.' },
      { q: 'What is the difference between function overloading and templates?', a: 'Overloading requires writing separate function bodies for each type. Templates write one function body that works for all types automatically.' },
      { q: 'Can templates have multiple parameters?', a: 'Yes, template <class T1, class T2, ...> allows multiple type parameters.' },
    ],
    mcqs: [
      { question: 'Templates are resolved at:', options: ['Runtime', 'Compile time', 'Link time', 'Execution time'], correct: 1, explanation: 'Templates are resolved at compile time through template instantiation.' },
      { question: 'template <class T> — what does T represent?', options: ['A specific type', 'A type parameter (placeholder)', 'A variable', 'A class name'], correct: 1, explanation: 'T is a type parameter that acts as a placeholder for any data type.' },
    ],
    pyqs: [
      { year: '2023', q: 'Explain function template and class template with examples. (10 marks)', marks: 10 },
      { year: '2022', q: 'Write a program using class template for a Stack. (5 marks)', marks: 5 },
      { year: '2021', q: 'What is generic programming? Explain with template example. (5 marks)', marks: 5 },
    ],
  },
];
