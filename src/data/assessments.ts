import type { QuizQuestion, PYQFull, RevisionCard, PYQAnalysis } from './types';

export const pyqQuestions: PYQFull[] = [
  {
    id: 'pyq-1', year: '2023', question: 'What is OOP? Explain its features with examples.',
    marks: 10, type: 'theory', conceptRequired: 'OOP Fundamentals',
    answer: 'Object-Oriented Programming (OOP) is a programming paradigm that organizes software around objects containing data and methods.\n\nFeatures:\n1. Encapsulation — Bundling data and functions, hiding internal details\n2. Abstraction — Showing only essential features\n3. Inheritance — Acquiring properties from existing class\n4. Polymorphism — Same interface, different behavior\n\nExample: A Car class encapsulates data (color, speed) and methods (accelerate, brake). A SportsCar inherits from Car and overrides accelerate (polymorphism).',
    commonMistakes: ['Confusing OOP features with programming language features', 'Not providing examples', 'Mixing up encapsulation and abstraction'],
    similarQuestions: ['Explain the four pillars of OOP', 'Differentiate OOP from procedural programming', 'What are applications of OOP?'],
    markingScheme: ['Definition: 2 marks', 'Each feature with explanation: 2×4=8 marks', 'Example: bonus'],
  },
  {
    id: 'pyq-2', year: '2023', question: 'Explain different types of constructors with examples.',
    marks: 10, type: 'theory', conceptRequired: 'Constructors',
    answer: 'A constructor is a special member function with same name as class, no return type, called automatically.\n\nTypes:\n1. Default Constructor — No parameters\n2. Parameterized Constructor — With parameters\n3. Copy Constructor — Creates copy of existing object\n4. Dynamic Constructor — Allocates memory dynamically\n5. Constructor Overloading — Multiple constructors',
    code: `class Demo {
  int *arr;
public:
  Demo() { arr = new int[5]; } // Default + Dynamic
  Demo(int x) { arr = new int(x); } // Parameterized + Dynamic
  Demo(const Demo &d) { // Copy
    arr = new int(*d.arr);
  }
};`,
    output: '',
    commonMistakes: ['Forgetting no return type for constructors', 'Not explaining when each is called', 'Missing semicolon after class definition'],
    similarQuestions: ['Write a program to demonstrate constructor overloading', 'What is copy constructor? When is it called?', 'Explain dynamic constructor'],
    markingScheme: ['Constructor definition: 2 marks', 'Each type with example: 2×4=8 marks'],
  },
  {
    id: 'pyq-3', year: '2023', question: 'Explain inheritance types with diagrams and examples.',
    marks: 10, type: 'theory', conceptRequired: 'Inheritance',
    answer: 'Inheritance allows a new class to acquire properties of an existing class.\n\nTypes:\n1. Single — One base → One derived\n2. Multiple — Multiple bases → One derived\n3. Multilevel — Chain (A→B→C)\n4. Hierarchical — One base → Multiple derived\n5. Hybrid — Combination',
    commonMistakes: ['Not drawing diagrams', 'Confusing multilevel with multiple', 'Not mentioning virtual base class for diamond problem'],
    similarQuestions: ['Explain virtual base class', 'Write program for multiple inheritance', 'Differentiate single and multilevel inheritance'],
    markingScheme: ['Definition: 2 marks', 'Each type with diagram: 2×4=8 marks'],
  },
  {
    id: 'pyq-4', year: '2023', question: 'Write a program to overload + operator for complex numbers.',
    marks: 5, type: 'program', conceptRequired: 'Operator Overloading',
    answer: 'Operator overloading allows redefining operators for user-defined types.',
    code: `#include <iostream>
using namespace std;
class Complex {
  float real, imag;
public:
  Complex(float r=0, float i=0) : real(r), imag(i) {}
  Complex operator+(Complex c) {
    return Complex(real+c.real, imag+c.imag);
  }
  void display() {
    cout << real << " + " << imag << "i" << endl;
  }
};
int main() {
  Complex c1(3,4), c2(1,2), c3;
  c3 = c1 + c2;
  c1.display(); c2.display(); c3.display();
  return 0;
}`,
    output: '3 + 4i\n1 + 2i\n4 + 6i',
    commonMistakes: ['Wrong syntax for operator overloading', 'Not returning object from operator function', 'Forgetting to create result object'],
    similarQuestions: ['Overload - operator for Complex', 'Overload << for Complex', 'Overload == for String class'],
    markingScheme: ['Class definition: 1 mark', 'Operator overloading: 2 marks', 'Main function: 1 mark', 'Output: 1 mark'],
  },
  {
    id: 'pyq-5', year: '2022', question: 'Explain virtual functions and runtime polymorphism.',
    marks: 10, type: 'theory', conceptRequired: 'Virtual Functions',
    answer: 'A virtual function is declared with "virtual" keyword in base class. It enables runtime polymorphism through late binding.\n\nWhen a base class pointer points to a derived class object and calls a virtual function, the derived class version is executed (not base class). This decision happens at runtime.\n\nPure virtual function (virtual type func() = 0) makes a class abstract.',
    commonMistakes: ['Not explaining late binding', 'Confusing virtual with pure virtual', 'Not showing base pointer to derived object'],
    similarQuestions: ['What is abstract class?', 'Differentiate early and late binding', 'Explain pure virtual function'],
    markingScheme: ['Virtual function definition: 3 marks', 'Late binding explanation: 3 marks', 'Example: 3 marks', 'Pure virtual/abstract class: 1 mark'],
  },
  {
    id: 'pyq-6', year: '2022', question: 'Write a program demonstrating friend function.',
    marks: 5, type: 'program', conceptRequired: 'Friend Function',
    answer: 'A friend function can access private members of a class even though it is not a member.',
    code: `#include <iostream>
using namespace std;
class Box {
  double width;
public:
  Box(double w) : width(w) {}
  friend void printWidth(Box b);
};
void printWidth(Box b) {
  cout << "Width: " << b.width << endl;
}
int main() {
  Box b(10.5);
  printWidth(b);
  return 0;
}`,
    output: 'Width: 10.5',
    commonMistakes: ['Defining friend function as member function', 'Not using friend keyword in declaration'],
    similarQuestions: ['What is friend class?', 'Write program using friend function for two classes', 'When should you use friend function?'],
    markingScheme: ['Class with friend declaration: 2 marks', 'Friend function definition: 1 mark', 'Main function: 1 mark', 'Output: 1 mark'],
  },
  {
    id: 'pyq-7', year: '2022', question: 'Explain function and class templates with examples.',
    marks: 10, type: 'theory', conceptRequired: 'Templates',
    answer: 'Templates enable generic programming — write code that works with any data type.\n\nFunction Template: template <class T> T func(T a, T b)\nClass Template: template <class T> class ClassName { ... }',
    code: `template <class T>
T maxValue(T a, T b) {
  return (a > b) ? a : b;
}`,
    output: '',
    commonMistakes: ['Not explaining template instantiation', 'Forgetting template prefix', 'Not showing multiple type usage'],
    similarQuestions: ['Write a class template for Stack', 'Explain generic programming', 'Differentiate function overloading and templates'],
    markingScheme: ['Template concept: 2 marks', 'Function template: 4 marks', 'Class template: 4 marks'],
  },
  {
    id: 'pyq-8', year: '2021', question: 'Explain encapsulation and data hiding with example.',
    marks: 5, type: 'theory', conceptRequired: 'Encapsulation',
    answer: 'Encapsulation bundles data and methods into a single unit (class) while hiding internal details using access specifiers.\n\nData Hiding: Making data members private so they cannot be directly accessed from outside the class. Only public member functions can access/modify them.',
    commonMistakes: ['Mixing up encapsulation with abstraction', 'Not showing code example with access specifiers'],
    similarQuestions: ['Explain access specifiers', 'How does encapsulation provide security?', 'Write a program demonstrating data hiding'],
    markingScheme: ['Definition: 2 marks', 'Access specifiers: 1 mark', 'Example: 2 marks'],
  },
  {
    id: 'pyq-9', year: '2021', question: 'Write a program for single inheritance.',
    marks: 5, type: 'program', conceptRequired: 'Inheritance',
    answer: 'Single inheritance: one base class, one derived class.',
    code: `#include <iostream>
using namespace std;
class Animal {
public:
  void eat() { cout << "Eating..." << endl; }
};
class Dog : public Animal {
public:
  void bark() { cout << "Barking..." << endl; }
};
int main() {
  Dog d;
  d.eat();
  d.bark();
  return 0;
}`,
    output: 'Eating...\nBarking...',
    commonMistakes: ['Wrong inheritance syntax', 'Not using public inheritance', 'Forgetting semicolon after class'],
    similarQuestions: ['Write program for multiple inheritance', 'Demonstrate multilevel inheritance'],
    markingScheme: ['Base class: 1 mark', 'Derived class: 2 marks', 'Main: 1 mark', 'Output: 1 mark'],
  },
  {
    id: 'pyq-10', year: '2021', question: 'What is polymorphism? Explain compile-time and run-time polymorphism.',
    marks: 5, type: 'theory', conceptRequired: 'Polymorphism',
    answer: 'Polymorphism means "many forms" — same interface, different behavior.\n\nCompile-time (Static): Function overloading, operator overloading. Resolved at compile time.\n\nRun-time (Dynamic): Virtual functions. Resolved at runtime using base class pointer to derived object.',
    commonMistakes: ['Not giving examples of each type', 'Confusing overloading with overriding'],
    similarQuestions: ['Explain function overloading with example', 'What is operator overloading?', 'Differentiate early and late binding'],
    markingScheme: ['Definition: 1 mark', 'Compile-time: 2 marks', 'Run-time: 2 marks'],
  },
];

export const pyqAnalysis: PYQAnalysis[] = [
  { topic: 'Constructors (all types)', count: 8, years: ['2023','2022','2021','2020','2019'], importance: 'high' },
  { topic: 'Inheritance types + diagrams', count: 7, years: ['2023','2022','2021','2020'], importance: 'high' },
  { topic: 'Virtual functions / Runtime polymorphism', count: 6, years: ['2023','2022','2021','2020'], importance: 'high' },
  { topic: 'Operator overloading programs', count: 6, years: ['2023','2022','2021'], importance: 'high' },
  { topic: 'OOP concepts & pillars', count: 5, years: ['2023','2022','2021'], importance: 'high' },
  { topic: 'Friend function', count: 5, years: ['2023','2022','2021','2020'], importance: 'high' },
  { topic: 'Encapsulation & Data Hiding', count: 4, years: ['2023','2022','2021'], importance: 'medium' },
  { topic: 'Templates (function + class)', count: 4, years: ['2022','2021','2020'], importance: 'medium' },
  { topic: 'Function overloading', count: 3, years: ['2022','2021'], importance: 'medium' },
  { topic: 'Abstract class / Pure virtual', count: 3, years: ['2022','2021'], importance: 'medium' },
  { topic: 'this pointer', count: 2, years: ['2023','2021'], importance: 'low' },
  { topic: 'Inline function', count: 2, years: ['2023','2021'], importance: 'low' },
];

export const quizQuestions: QuizQuestion[] = [
  // Module 1
  { id: 'q1', type: 'mcq', question: 'Which is NOT a pillar of OOP?', options: ['Encapsulation','Abstraction','Recursion','Polymorphism'], answer: '2', explanation: 'Recursion is a technique, not an OOP pillar.', moduleId: 'module-1' },
  { id: 'q2', type: 'mcq', question: 'A class is a:', options: ['Object','Blueprint','Function','Variable'], answer: '1', explanation: 'A class is a blueprint/template for creating objects.', moduleId: 'module-1' },
  { id: 'q3', type: 'true-false', question: 'An object is an instance of a class.', answer: 'true', explanation: 'Correct. Objects are concrete instances created from class blueprints.', moduleId: 'module-1' },
  { id: 'q4', type: 'fill-blank', question: 'The four pillars of OOP are Encapsulation, ___, Inheritance, and Polymorphism.', answer: 'abstraction', explanation: 'Abstraction is the missing pillar.', moduleId: 'module-1' },
  // Module 2
  { id: 'q5', type: 'mcq', question: 'Default access specifier in a class is:', options: ['public','private','protected','none'], answer: '1', explanation: 'Members are private by default in a class.', moduleId: 'module-2' },
  { id: 'q6', type: 'mcq', question: 'Protected members are accessible in:', options: ['Only same class','Same class and derived class','Everywhere','Only derived class'], answer: '1', explanation: 'Protected members are accessible within the class and its derived classes.', moduleId: 'module-2' },
  { id: 'q7', type: 'true-false', question: 'Encapsulation and Abstraction are the same concept.', answer: 'false', explanation: 'They are different. Encapsulation hides data; Abstraction hides complexity.', moduleId: 'module-2' },
  // Module 3
  { id: 'q8', type: 'mcq', question: 'Abstraction is about:', options: ['Hiding data in private','Showing essential features, hiding details','Creating objects','Code reusability'], answer: '1', explanation: 'Abstraction shows what an object does, hides how it does it.', moduleId: 'module-3' },
  // Module 4
  { id: 'q9', type: 'mcq', question: 'A constructor is called when:', options: ['Object is destroyed','Object is created','Function is called','Program ends'], answer: '1', explanation: 'Constructors are automatically invoked at object creation.', moduleId: 'module-4' },
  { id: 'q10', type: 'mcq', question: 'Copy constructor takes:', options: ['No arguments','Object by value','Reference to same class object','Pointer'], answer: '2', explanation: 'Copy constructor takes a reference: ClassName(const ClassName &obj)', moduleId: 'module-4' },
  { id: 'q11', type: 'fill-blank', question: 'A constructor that allocates memory using "new" is called ___ constructor.', answer: 'dynamic', explanation: 'Dynamic constructor allocates memory at runtime.', moduleId: 'module-4' },
  { id: 'q12', type: 'true-false', question: 'A constructor can have a return type.', answer: 'false', explanation: 'Constructors have no return type, not even void.', moduleId: 'module-4' },
  // Module 5
  { id: 'q13', type: 'mcq', question: '"this" pointer points to:', options: ['Class','Current object','Next object','Global object'], answer: '1', explanation: '"this" points to the object that called the member function.', moduleId: 'module-5' },
  { id: 'q14', type: 'true-false', question: '"this" pointer is available in static member functions.', answer: 'false', explanation: 'Static functions belong to class, not objects. No "this" pointer.', moduleId: 'module-5' },
  // Module 6
  { id: 'q15', type: 'mcq', question: 'Friend function uses keyword:', options: ['virtual','friend','static','inline'], answer: '1', explanation: '"friend" keyword grants access to private members.', moduleId: 'module-6' },
  { id: 'q16', type: 'true-false', question: 'Friendship in C++ is inherited.', answer: 'false', explanation: 'Friendship is NOT inherited. If Base has a friend, Derived does not.', moduleId: 'module-6' },
  // Module 7
  { id: 'q17', type: 'mcq', question: 'Inline functions are expanded by:', options: ['Preprocessor','Compiler','Linker','Loader'], answer: '1', explanation: 'Compiler handles inline expansion, unlike macros (preprocessor).', moduleId: 'module-7' },
  { id: 'q18', type: 'true-false', question: 'Inline is always suitable for large functions.', answer: 'false', explanation: 'Large inline functions cause code bloat. Best for small, frequently-called functions.', moduleId: 'module-7' },
  // Module 8
  { id: 'q19', type: 'mcq', question: 'Multilevel inheritance is:', options: ['Two parents one child','Chain A→B→C','One parent many children','Combination'], answer: '1', explanation: 'Multilevel is a chain: A→B→C where each inherits from the previous.', moduleId: 'module-8' },
  { id: 'q20', type: 'mcq', question: 'Diamond problem occurs in:', options: ['Single','Multiple','Multilevel','Hierarchical'], answer: '1', explanation: 'Diamond problem: two base classes inherit from same grandparent.', moduleId: 'module-8' },
  // Module 9
  { id: 'q21', type: 'mcq', question: 'Function overloading is:', options: ['Runtime polymorphism','Compile-time polymorphism','Inheritance','Abstraction'], answer: '1', explanation: 'Function overloading is resolved at compile time.', moduleId: 'module-9' },
  { id: 'q22', type: 'mcq', question: 'Which operator cannot be overloaded?', options: ['+','<<','::','=='], answer: '2', explanation: 'Scope resolution (::) cannot be overloaded.', moduleId: 'module-9' },
  // Module 10
  { id: 'q23', type: 'mcq', question: 'Virtual functions enable:', options: ['Early binding','Late binding','No binding','Static binding'], answer: '1', explanation: 'Virtual functions enable late/dynamic binding at runtime.', moduleId: 'module-10' },
  { id: 'q24', type: 'fill-blank', question: 'A class with at least one pure virtual function is called ___ class.', answer: 'abstract', explanation: 'Abstract class cannot be instantiated.', moduleId: 'module-10' },
  { id: 'q25', type: 'mcq', question: 'Pure virtual function syntax:', options: ['virtual void f() {}','virtual void f() = 0','void f() virtual','pure virtual void f()'], answer: '1', explanation: 'virtual void f() = 0 declares a pure virtual function.', moduleId: 'module-10' },
  // Module 11
  { id: 'q26', type: 'mcq', question: 'Templates are resolved at:', options: ['Runtime','Compile time','Link time','Load time'], answer: '1', explanation: 'Template instantiation happens at compile time.', moduleId: 'module-11' },
  { id: 'q27', type: 'fill-blank', question: 'template <___ T> is used to define a generic type parameter.', answer: 'class', explanation: 'template <class T> or template <typename T>', moduleId: 'module-11' },
];

export const revisionCards: RevisionCard[] = [
  { id: 'rc1', title: 'OOP Definition', front: 'What is OOP?', back: 'A programming paradigm that organizes software around objects (data + methods). Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.', category: 'Fundamentals', moduleId: 'module-1' },
  { id: 'rc2', title: 'Class vs Object', front: 'Difference between Class and Object?', back: 'Class = Blueprint/Template (no memory). Object = Instance of a class (has memory). One class can create many objects.', category: 'Fundamentals', moduleId: 'module-1' },
  { id: 'rc3', title: 'Encapsulation', front: 'What is Encapsulation?', back: 'Bundling data + methods into a class + hiding data using access specifiers. Provides data security and integrity.', category: 'Encapsulation', moduleId: 'module-2' },
  { id: 'rc4', title: 'Access Specifiers', front: 'Private vs Protected vs Public?', back: 'Private: class only. Protected: class + derived. Public: everywhere. Default in class = private.', category: 'Encapsulation', moduleId: 'module-2' },
  { id: 'rc5', title: 'Abstraction', front: 'What is Abstraction?', back: 'Showing only essential features, hiding implementation. Example: ATM machine. Difference from Encapsulation: hides complexity, not data.', category: 'Abstraction', moduleId: 'module-3' },
  { id: 'rc6', title: 'Constructor Types', front: 'Name 5 types of constructors.', back: '1) Default (no params) 2) Parameterized (with params) 3) Copy (creates copy) 4) Dynamic (uses new) 5) Overloaded (multiple constructors)', category: 'Constructors', moduleId: 'module-4' },
  { id: 'rc7', title: 'Copy Constructor', front: 'What is copy constructor? When is it called?', back: 'Creates new object as copy of existing. Syntax: ClassName(const ClassName &obj). Called when: object initialized from another, passed by value, returned by value.', category: 'Constructors', moduleId: 'module-4' },
  { id: 'rc8', title: 'this Pointer', front: 'What is "this" pointer?', back: 'Constant pointer to current object. Used to: resolve naming conflicts, return current object (*this), method chaining. NOT available in static/friend functions.', category: 'this Pointer', moduleId: 'module-5' },
  { id: 'rc9', title: 'Friend Function', front: 'What is friend function?', back: 'Non-member function that can access private members. Declared with "friend" keyword. Not a member, no object.member() call. Friendship NOT inherited/transitive/reciprocal.', category: 'Friend', moduleId: 'module-6' },
  { id: 'rc10', title: 'Inline Function', front: 'What is inline function?', back: 'Compiler substitutes function body at call site. Faster for small functions. NOT for large/recursive/loop functions. Differs from macro: type-safe, compiler-handled.', category: 'Inline', moduleId: 'module-7' },
  { id: 'rc11', title: 'Inheritance Types', front: 'Name 5 types of inheritance.', back: '1) Single (A→B) 2) Multiple (A+B→C) 3) Multilevel (A→B→C) 4) Hierarchical (A→B,C,D) 5) Hybrid (combination). Diamond problem solved by virtual base class.', category: 'Inheritance', moduleId: 'module-8' },
  { id: 'rc12', title: 'Polymorphism Types', front: 'Compile-time vs Run-time polymorphism?', back: 'Compile-time: Function overloading, operator overloading. Run-time: Virtual functions, base pointer to derived object. Static = faster, Dynamic = flexible.', category: 'Polymorphism', moduleId: 'module-9' },
  { id: 'rc13', title: 'Operator Overloading', front: 'Which operators CANNOT be overloaded?', back: ':: (scope), . (member access), .* (ptr to member), ?: (ternary), sizeof, typeid. Syntax: returnType operator symbol(params){}', category: 'Polymorphism', moduleId: 'module-9' },
  { id: 'rc14', title: 'Virtual Functions', front: 'What is virtual function?', back: 'Declared with "virtual" keyword. Enables runtime polymorphism via late binding. Base pointer to derived object calls derived function. Pure virtual (= 0) makes class abstract.', category: 'Virtual', moduleId: 'module-10' },
  { id: 'rc15', title: 'Abstract Class', front: 'What is abstract class?', back: 'Class with at least one pure virtual function (virtual type func() = 0). Cannot be instantiated. Derived class must implement all pure virtuals. Defines an interface.', category: 'Virtual', moduleId: 'module-10' },
  { id: 'rc16', title: 'Templates', front: 'What are templates?', back: 'Enable generic programming. Function template: template<class T> T func(T a). Class template: template<class T> class Name{}. Resolved at compile time. No runtime overhead.', category: 'Templates', moduleId: 'module-11' },
];
