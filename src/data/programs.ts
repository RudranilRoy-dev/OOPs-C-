import type { ProgramData } from './types';

export const programs: ProgramData[] = [
  // ─── BEGINNER PROGRAMS ───
  {
    id: 'prime',
    title: 'Prime Number Check',
    category: 'beginner',
    difficulty: 'easy',
    algorithm: `1. Start
2. Input a number n
3. If n <= 1, it is NOT prime
4. Loop from i = 2 to n/2
5. If n % i == 0, set flag = 1, break
6. If flag == 0, number is prime
7. Else, number is not prime
8. Stop`,
    code: `#include <iostream>
using namespace std;

int main() {
    int n, flag = 0;
    cout << "Enter a number: ";
    cin >> n;

    if(n <= 1) {
        cout << n << " is not a prime number." << endl;
        return 0;
    }

    for(int i = 2; i <= n/2; i++) {
        if(n % i == 0) {
            flag = 1;
            break;
        }
    }

    if(flag == 0)
        cout << n << " is a prime number." << endl;
    else
        cout << n << " is not a prime number." << endl;

    return 0;
}`,
    output: `Enter a number: 7
7 is a prime number.

Enter a number: 12
12 is not a prime number.`,
    dryRun: `Input: n = 7
Loop: i=2 → 7%2=1 ≠ 0, continue
      i=3 → 7%3=1 ≠ 0, continue
      (loop ends since 3 > 7/2=3)
flag = 0 → 7 is prime ✓`,
    viva: [
      { q: 'What is a prime number?', a: 'A number greater than 1 that is divisible only by 1 and itself.' },
      { q: 'Why do we loop only till n/2?', a: 'Because a number cannot have a factor greater than n/2 (except itself), so checking up to n/2 is sufficient.' },
    ],
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci Series',
    category: 'beginner',
    difficulty: 'easy',
    algorithm: `1. Start
2. Input n (number of terms)
3. Initialize first = 0, second = 1
4. Print first and second
5. Loop from i = 3 to n:
   a. next = first + second
   b. Print next
   c. first = second, second = next
6. Stop`,
    code: `#include <iostream>
using namespace std;

int main() {
    int n, first = 0, second = 1, next;
    cout << "Enter number of terms: ";
    cin >> n;

    cout << "Fibonacci Series: ";
    for(int i = 0; i < n; i++) {
        if(i <= 1)
            next = i;
        else {
            next = first + second;
            first = second;
            second = next;
        }
        cout << next << " ";
    }
    cout << endl;
    return 0;
}`,
    output: `Enter number of terms: 8
Fibonacci Series: 0 1 1 2 3 5 8 13`,
    dryRun: `n=8, first=0, second=1
i=0: next=0, print 0
i=1: next=1, print 1
i=2: next=0+1=1, first=1, second=1, print 1
i=3: next=1+1=2, first=1, second=2, print 2
i=4: next=1+2=3, first=2, second=3, print 3
i=5: next=2+3=5, first=3, second=5, print 5
i=6: next=3+5=8, first=5, second=8, print 8
i=7: next=5+8=13, first=8, second=13, print 13`,
    viva: [
      { q: 'What is the Fibonacci series?', a: 'A series where each number is the sum of the two preceding ones: 0, 1, 1, 2, 3, 5, 8, 13...' },
      { q: 'What are the first two Fibonacci numbers?', a: '0 and 1 (or 1 and 1, depending on convention).' },
    ],
  },
  {
    id: 'gcd',
    title: 'GCD of Two Numbers',
    category: 'beginner',
    difficulty: 'easy',
    algorithm: `1. Start
2. Input two numbers a and b
3. While b ≠ 0:
   a. temp = b
   b. b = a % b
   c. a = temp
4. GCD = a
5. Print GCD
6. Stop`,
    code: `#include <iostream>
using namespace std;

int main() {
    int a, b, temp;
    cout << "Enter two numbers: ";
    cin >> a >> b;

    while(b != 0) {
        temp = b;
        b = a % b;
        a = temp;
    }

    cout << "GCD = " << a << endl;
    return 0;
}`,
    output: `Enter two numbers: 48 18
GCD = 6`,
    dryRun: `a=48, b=18
Iteration 1: temp=18, b=48%18=12, a=18
Iteration 2: temp=12, b=18%12=6, a=12
Iteration 3: temp=6, b=12%6=0, a=6
b=0, loop ends. GCD = 6`,
    viva: [
      { q: 'What is GCD?', a: 'Greatest Common Divisor — the largest number that divides both numbers without remainder.' },
      { q: 'Which algorithm is used here?', a: 'Euclidean Algorithm.' },
    ],
  },
  {
    id: 'palindrome',
    title: 'Palindrome Number',
    category: 'beginner',
    difficulty: 'easy',
    algorithm: `1. Start
2. Input number n
3. Store n in temp
4. While temp ≠ 0:
   a. digit = temp % 10
   b. reverse = reverse * 10 + digit
   c. temp = temp / 10
5. If reverse == n, it is palindrome
6. Else, not palindrome
7. Stop`,
    code: `#include <iostream>
using namespace std;

int main() {
    int n, temp, reverse = 0, digit;
    cout << "Enter a number: ";
    cin >> n;
    temp = n;

    while(temp != 0) {
        digit = temp % 10;
        reverse = reverse * 10 + digit;
        temp = temp / 10;
    }

    if(reverse == n)
        cout << n << " is a palindrome." << endl;
    else
        cout << n << " is not a palindrome." << endl;

    return 0;
}`,
    output: `Enter a number: 121
121 is a palindrome.

Enter a number: 123
123 is not a palindrome.`,
    dryRun: `n=121, temp=121, reverse=0
Step 1: digit=121%10=1, reverse=0*10+1=1, temp=121/10=12
Step 2: digit=12%10=2, reverse=1*10+2=12, temp=12/10=1
Step 3: digit=1%10=1, reverse=12*10+1=121, temp=1/10=0
reverse(121) == n(121) → Palindrome!`,
    viva: [
      { q: 'What is a palindrome?', a: 'A number that reads the same forward and backward, e.g., 121, 1331.' },
      { q: 'How do you extract the last digit?', a: 'Using modulo 10 (n % 10).' },
    ],
  },
  {
    id: 'ap-series',
    title: 'Arithmetic Progression Series',
    category: 'beginner',
    difficulty: 'easy',
    algorithm: `1. Start
2. Input first term (a), common difference (d), number of terms (n)
3. Loop from i = 0 to n-1:
   a. term = a + i * d
   b. Print term
4. Print sum = n/2 * (2*a + (n-1)*d)
5. Stop`,
    code: `#include <iostream>
using namespace std;

int main() {
    int a, d, n, term;
    cout << "Enter first term: ";
    cin >> a;
    cout << "Enter common difference: ";
    cin >> d;
    cout << "Enter number of terms: ";
    cin >> n;

    cout << "AP Series: ";
    for(int i = 0; i < n; i++) {
        term = a + i * d;
        cout << term << " ";
    }
    cout << endl;

    int sum = (n * (2 * a + (n - 1) * d)) / 2;
    cout << "Sum of AP: " << sum << endl;

    return 0;
}`,
    output: `Enter first term: 2
Enter common difference: 3
Enter number of terms: 5
AP Series: 2 5 8 11 14
Sum of AP: 40`,
    dryRun: `a=2, d=3, n=5
i=0: term = 2+0*3 = 2
i=1: term = 2+1*3 = 5
i=2: term = 2+2*3 = 8
i=3: term = 2+3*3 = 11
i=4: term = 2+4*3 = 14
Sum = 5/2*(2*2+4*3) = 5*(4+12)/2 = 5*16/2 = 40`,
    viva: [
      { q: 'What is an AP?', a: 'A sequence where the difference between consecutive terms is constant.' },
      { q: 'What is the formula for nth term?', a: 'T(n) = a + (n-1)*d' },
    ],
  },

  // ─── ARRAY PROGRAMS ───
  {
    id: 'bubble-sort',
    title: 'Bubble Sort',
    category: 'array',
    difficulty: 'medium',
    algorithm: `1. Start
2. Input array of n elements
3. For i = 0 to n-1:
   a. For j = 0 to n-i-1:
      i. If arr[j] > arr[j+1], swap them
4. Print sorted array
5. Stop`,
    code: `#include <iostream>
using namespace std;

void bubbleSort(int arr[], int n) {
    for(int i = 0; i < n-1; i++) {
        for(int j = 0; j < n-i-1; j++) {
            if(arr[j] > arr[j+1]) {
                int temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}

int main() {
    int arr[] = {64, 25, 12, 22, 11};
    int n = 5;

    cout << "Before sorting: ";
    for(int i = 0; i < n; i++) cout << arr[i] << " ";
    cout << endl;

    bubbleSort(arr, n);

    cout << "After sorting: ";
    for(int i = 0; i < n; i++) cout << arr[i] << " ";
    cout << endl;

    return 0;
}`,
    output: `Before sorting: 64 25 12 22 11
After sorting: 11 12 22 25 64`,
    dryRun: `Pass 1: 64 25 12 22 11 → 25 64 12 22 11 → 25 12 64 22 11 → 25 12 22 64 11 → 25 12 22 11 64
Pass 2: 12 25 22 11 64 → 12 22 25 11 64 → 12 22 11 25 64
Pass 3: 12 22 11 25 64 → 12 11 22 25 64
Pass 4: 11 12 22 25 64`,
    viva: [
      { q: 'What is the time complexity of bubble sort?', a: 'Worst case: O(n²), Best case: O(n) with optimization.' },
      { q: 'Why is it called bubble sort?', a: 'Because the largest elements "bubble up" to the end of the array in each pass.' },
    ],
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    category: 'array',
    difficulty: 'medium',
    algorithm: `1. Start (array must be sorted)
2. Set low = 0, high = n-1
3. While low <= high:
   a. mid = (low + high) / 2
   b. If arr[mid] == key, found! Return mid
   c. If arr[mid] < key, low = mid + 1
   d. If arr[mid] > key, high = mid - 1
4. If not found, return -1
5. Stop`,
    code: `#include <iostream>
using namespace std;

int binarySearch(int arr[], int n, int key) {
    int low = 0, high = n - 1;
    while(low <= high) {
        int mid = (low + high) / 2;
        if(arr[mid] == key)
            return mid;
        else if(arr[mid] < key)
            low = mid + 1;
        else
            high = mid - 1;
    }
    return -1;
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = 10, key;

    cout << "Array: ";
    for(int i = 0; i < n; i++) cout << arr[i] << " ";
    cout << endl;

    cout << "Enter element to search: ";
    cin >> key;

    int result = binarySearch(arr, n, key);
    if(result != -1)
        cout << key << " found at index " << result << endl;
    else
        cout << key << " not found!" << endl;

    return 0;
}`,
    output: `Array: 2 5 8 12 16 23 38 56 72 91
Enter element to search: 23
23 found at index 5`,
    dryRun: `arr = {2,5,8,12,16,23,38,56,72,91}, key=23
low=0, high=9: mid=4, arr[4]=16 < 23 → low=5
low=5, high=9: mid=7, arr[7]=56 > 23 → high=6
low=5, high=6: mid=5, arr[5]=23 == 23 → Found at index 5!`,
    viva: [
      { q: 'What is the prerequisite for binary search?', a: 'The array must be sorted.' },
      { q: 'What is the time complexity?', a: 'O(log n) — much faster than linear search O(n).' },
    ],
  },
  {
    id: 'second-largest',
    title: 'Second Largest Element',
    category: 'array',
    difficulty: 'easy',
    algorithm: `1. Start
2. Input array of n elements
3. Initialize largest = arr[0], second = -∞
4. Loop through array:
   a. If arr[i] > largest: second = largest, largest = arr[i]
   b. Else if arr[i] > second and arr[i] ≠ largest: second = arr[i]
5. Print second largest
6. Stop`,
    code: `#include <iostream>
#include <climits>
using namespace std;

int main() {
    int arr[] = {12, 35, 1, 10, 34, 1};
    int n = 6;
    int largest = INT_MIN, second = INT_MIN;

    for(int i = 0; i < n; i++) {
        if(arr[i] > largest) {
            second = largest;
            largest = arr[i];
        } else if(arr[i] > second && arr[i] != largest) {
            second = arr[i];
        }
    }

    cout << "Array: ";
    for(int i = 0; i < n; i++) cout << arr[i] << " ";
    cout << endl;
    cout << "Largest: " << largest << endl;
    cout << "Second Largest: " << second << endl;

    return 0;
}`,
    output: `Array: 12 35 1 10 34 1
Largest: 35
Second Largest: 34`,
    dryRun: `arr = {12, 35, 1, 10, 34, 1}
i=0: 12 > INT_MIN → second=INT_MIN, largest=12
i=1: 35 > 12 → second=12, largest=35
i=2: 1 < 35, 1 > 12? No
i=3: 10 < 35, 10 > 12? No
i=4: 34 < 35, 34 > 12 → second=34
i=5: 1 < 35, 1 > 34? No
Result: largest=35, second=34`,
    viva: [
      { q: 'What if all elements are same?', a: 'There is no second largest element. Handle this edge case.' },
    ],
  },
  {
    id: 'diagonal-sum',
    title: 'Diagonal Sum of Matrix',
    category: 'array',
    difficulty: 'medium',
    algorithm: `1. Start
2. Input n×n matrix
3. Initialize sum = 0
4. Loop i = 0 to n-1:
   a. sum += matrix[i][i] (primary diagonal)
5. Loop i = 0 to n-1:
   a. sum += matrix[i][n-1-i] (secondary diagonal)
6. If n is odd, subtract center element (counted twice)
7. Print sum
8. Stop`,
    code: `#include <iostream>
using namespace std;

int main() {
    int n = 3;
    int matrix[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };

    cout << "Matrix:" << endl;
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < n; j++)
            cout << matrix[i][j] << " ";
        cout << endl;
    }

    int sum = 0;
    for(int i = 0; i < n; i++) {
        sum += matrix[i][i];           // Primary diagonal
        sum += matrix[i][n-1-i];       // Secondary diagonal
    }

    if(n % 2 == 1)
        sum -= matrix[n/2][n/2]; // Remove center (counted twice)

    cout << "Diagonal Sum = " << sum << endl;
    return 0;
}`,
    output: `Matrix:
1 2 3
4 5 6
7 8 9
Diagonal Sum = 25`,
    dryRun: `Primary diagonal: 1 + 5 + 9 = 15
Secondary diagonal: 3 + 5 + 7 = 15
Total = 15 + 15 = 30
n=3 (odd), center=5 counted twice
Final sum = 30 - 5 = 25`,
    viva: [
      { q: 'What are diagonal elements?', a: 'Primary: (0,0), (1,1), (2,2)... Secondary: (0,n-1), (1,n-2), (2,n-3)...' },
      { q: 'Why subtract center for odd n?', a: 'Because the center element belongs to both diagonals and gets counted twice.' },
    ],
  },

  // ─── OOP PROGRAMS ───
  {
    id: 'oop-class-obj',
    title: 'Class and Object Demo',
    category: 'oop',
    difficulty: 'easy',
    algorithm: `1. Define a class Employee with private data members
2. Define public member functions for input and display
3. In main(), create objects of Employee
4. Call member functions through objects`,
    code: `#include <iostream>
#include <string>
using namespace std;

class Employee {
  private:
    int empId;
    string name;
    float salary;
  public:
    void getData() {
      cout << "Enter Emp ID: "; cin >> empId;
      cout << "Enter Name: "; cin >> name;
      cout << "Enter Salary: "; cin >> salary;
    }
    void display() {
      cout << "ID: " << empId << endl;
      cout << "Name: " << name << endl;
      cout << "Salary: " << salary << endl;
    }
};

int main() {
  Employee e1, e2;
  cout << "--- Enter Employee 1 ---" << endl;
  e1.getData();
  cout << "--- Enter Employee 2 ---" << endl;
  e2.getData();
  cout << "\\n--- Employee Details ---" << endl;
  e1.display();
  cout << endl;
  e2.display();
  return 0;
}`,
    output: `--- Enter Employee 1 ---
Enter Emp ID: 101
Enter Name: Rahul
Enter Salary: 50000
--- Enter Employee 2 ---
Enter Emp ID: 102
Enter Name: Priya
Enter Salary: 60000

--- Employee Details ---
ID: 101
Name: Rahul
Salary: 50000

ID: 102
Name: Priya
Salary: 60000`,
    dryRun: `e1: empId=101, name="Rahul", salary=50000
e2: empId=102, name="Priya", salary=60000
Both objects have separate copies of data members.`,
    viva: [
      { q: 'What is the difference between private and public members?', a: 'Private members are accessible only within the class. Public members can be accessed from outside using object.member syntax.' },
    ],
  },
  {
    id: 'oop-constructor',
    title: 'Constructor Types Demo',
    category: 'oop',
    difficulty: 'medium',
    algorithm: `1. Define a class with Default, Parameterized, and Copy constructors
2. Create objects using each constructor type
3. Display the data to verify initialization`,
    code: `#include <iostream>
using namespace std;

class Box {
  private:
    double length, width, height;
  public:
    // Default Constructor
    Box() {
      length = width = height = 1;
      cout << "Default Constructor called" << endl;
    }
    // Parameterized Constructor
    Box(double l, double w, double h) {
      length = l; width = w; height = h;
      cout << "Parameterized Constructor called" << endl;
    }
    // Copy Constructor
    Box(const Box &b) {
      length = b.length;
      width = b.width;
      height = b.height;
      cout << "Copy Constructor called" << endl;
    }
    double volume() {
      return length * width * height;
    }
    void display() {
      cout << "L=" << length << " W=" << width
           << " H=" << height << " V=" << volume() << endl;
    }
};

int main() {
  Box b1;              // Default
  Box b2(2, 3, 4);     // Parameterized
  Box b3 = b2;         // Copy

  b1.display();
  b2.display();
  b3.display();
  return 0;
}`,
    output: `Default Constructor called
Parameterized Constructor called
Copy Constructor called
L=1 W=1 H=1 V=1
L=2 W=3 H=4 V=24
L=2 W=3 H=4 V=24`,
    dryRun: `b1: Default → L=1, W=1, H=1, V=1
b2: Parameterized → L=2, W=3, H=4, V=24
b3: Copy of b2 → L=2, W=3, H=4, V=24`,
    viva: [
      { q: 'When is the copy constructor called?', a: 'When a new object is created as a copy of an existing object, when object is passed by value, or when object is returned by value.' },
    ],
  },
  {
    id: 'oop-inheritance',
    title: 'Single Inheritance',
    category: 'oop',
    difficulty: 'medium',
    algorithm: `1. Define base class Person with name and age
2. Define derived class Student inheriting Person
3. Student adds rollNo and marks
4. Demonstrate inherited and own members`,
    code: `#include <iostream>
#include <string>
using namespace std;

class Person {
  protected:
    string name;
    int age;
  public:
    void getData() {
      cout << "Enter name: "; cin >> name;
      cout << "Enter age: "; cin >> age;
    }
    void display() {
      cout << "Name: " << name << endl;
      cout << "Age: " << age << endl;
    }
};

class Student : public Person {
  private:
    int rollNo;
    float marks;
  public:
    void getData() {
      Person::getData();
      cout << "Enter Roll No: "; cin >> rollNo;
      cout << "Enter Marks: "; cin >> marks;
    }
    void display() {
      Person::display();
      cout << "Roll No: " << rollNo << endl;
      cout << "Marks: " << marks << endl;
      cout << "Grade: " << getGrade() << endl;
    }
    char getGrade() {
      if(marks >= 90) return 'A';
      if(marks >= 75) return 'B';
      if(marks >= 60) return 'C';
      return 'D';
    }
};

int main() {
  Student s;
  cout << "--- Enter Student Data ---" << endl;
  s.getData();
  cout << "\\n--- Student Details ---" << endl;
  s.display();
  return 0;
}`,
    output: `--- Enter Student Data ---
Enter name: Rahul
Enter age: 20
Enter Roll No: 101
Enter Marks: 85

--- Student Details ---
Name: Rahul
Age: 20
Roll No: 101
Marks: 85
Grade: B`,
    dryRun: `Student inherits from Person.
Person has: name, age (protected, accessible in Student)
Student adds: rollNo, marks (private)
Protected members of base are accessible in derived class.`,
    viva: [
      { q: 'What is protected access?', a: 'Protected members are accessible within the class and its derived classes, but not from outside.' },
    ],
  },
  {
    id: 'oop-operator',
    title: 'Operator Overloading — Complex Numbers',
    category: 'oop',
    difficulty: 'hard',
    algorithm: `1. Define class Complex with real and imag
2. Overload + operator to add two complex numbers
3. Overload << operator for easy output
4. Overload == to compare complex numbers`,
    code: `#include <iostream>
using namespace std;

class Complex {
  private:
    float real, imag;
  public:
    Complex(float r = 0, float i = 0) : real(r), imag(i) {}

    Complex operator+(Complex c) {
      return Complex(real + c.real, imag + c.imag);
    }

    Complex operator-(Complex c) {
      return Complex(real - c.real, imag - c.imag);
    }

    Complex operator*(Complex c) {
      return Complex(real*c.real - imag*c.imag,
                     real*c.imag + imag*c.real);
    }

    bool operator==(Complex c) {
      return (real == c.real && imag == c.imag);
    }

    friend ostream& operator<<(ostream &out, Complex c) {
      out << c.real;
      if(c.imag >= 0) out << " + ";
      out << c.imag << "i";
      return out;
    }
};

int main() {
  Complex c1(3, 4), c2(1, 2);
  cout << "c1 = " << c1 << endl;
  cout << "c2 = " << c2 << endl;
  cout << "c1 + c2 = " << c1+c2 << endl;
  cout << "c1 - c2 = " << c1-c2 << endl;
  cout << "c1 * c2 = " << c1*c2 << endl;
  cout << "c1 == c2? " << (c1==c2 ? "Yes" : "No") << endl;
  return 0;
}`,
    output: `c1 = 3 + 4i
c2 = 1 + 2i
c1 + c2 = 4 + 6i
c1 - c2 = 2 + 2i
c1 * c2 = -5 + 10i
c1 == c2? No`,
    dryRun: `c1 * c2: real = 3*1 - 4*2 = -5, imag = 3*2 + 4*1 = 10
Result: -5 + 10i`,
    viva: [
      { q: 'Why is << overloaded as friend function?', a: 'Because the left operand is ostream, not Complex. Member function would require ostream << obj syntax reversal.' },
    ],
  },
  {
    id: 'oop-friend',
    title: 'Friend Function — Add Two Classes',
    category: 'oop',
    difficulty: 'medium',
    algorithm: `1. Define two classes forward-declared
2. Declare a friend function in both
3. Friend function accesses private data of both classes
4. Demonstrates cross-class access`,
    code: `#include <iostream>
using namespace std;

class Beta; // Forward declaration

class Alpha {
  private:
    int data;
  public:
    Alpha(int d) : data(d) {}
    friend int addBoth(Alpha a, Beta b);
};

class Beta {
  private:
    int data;
  public:
    Beta(int d) : data(d) {}
    friend int addBoth(Alpha a, Beta b);
};

// Friend function accessing both classes
int addBoth(Alpha a, Beta b) {
  return a.data + b.data;
}

int main() {
  Alpha objA(15);
  Beta objB(25);
  cout << "Alpha data + Beta data = " << addBoth(objA, objB) << endl;
  return 0;
}`,
    output: `Alpha data + Beta data = 40`,
    dryRun: `addBoth accesses Alpha::data=15 and Beta::data=25
Returns 15+25=40`,
    viva: [
      { q: 'Why use friend function for two classes?', a: 'When a function needs to access private members of two different classes simultaneously, friend function is the cleanest solution.' },
    ],
  },
  {
    id: 'oop-virtual',
    title: 'Virtual Function — Shape Hierarchy',
    category: 'oop',
    difficulty: 'hard',
    algorithm: `1. Define abstract base class Shape with pure virtual area()
2. Define derived classes Circle and Rectangle
3. Use base pointer to call derived class functions
4. Demonstrates runtime polymorphism`,
    code: `#include <iostream>
using namespace std;

class Shape {
  public:
    virtual float area() = 0;
    virtual void display() {
      cout << "Area: " << area() << endl;
    }
};

class Circle : public Shape {
    float radius;
  public:
    Circle(float r) : radius(r) {}
    float area() override { return 3.14159f * radius * radius; }
    void display() override {
      cout << "Circle(r=" << radius << "): " << area() << endl;
    }
};

class Rectangle : public Shape {
    float l, w;
  public:
    Rectangle(float len, float wid) : l(len), w(wid) {}
    float area() override { return l * w; }
    void display() override {
      cout << "Rectangle(" << l << "x" << w << "): " << area() << endl;
    }
};

int main() {
  Shape *shapes[3];
  shapes[0] = new Circle(5);
  shapes[1] = new Rectangle(4, 6);
  shapes[2] = new Circle(3);

  for(int i = 0; i < 3; i++) {
    shapes[i]->display();
  }

  for(int i = 0; i < 3; i++) delete shapes[i];
  return 0;
}`,
    output: `Circle(r=5): 78.5398
Rectangle(4x6): 24
Circle(r=3): 28.2743`,
    dryRun: `Shape* pointer → Circle object → calls Circle::area()
Shape* pointer → Rectangle object → calls Rectangle::area()
This is runtime polymorphism — decision made at runtime.`,
    viva: [
      { q: 'Why is Shape an abstract class?', a: 'Because it has a pure virtual function area() = 0. We cannot create objects of Shape.' },
    ],
  },
  {
    id: 'oop-template',
    title: 'Class Template — Stack',
    category: 'oop',
    difficulty: 'hard',
    algorithm: `1. Define template class Stack with type parameter T
2. Implement push, pop, peek, isEmpty
3. Test with int, float, and char types`,
    code: `#include <iostream>
using namespace std;

template <class T, int MAX = 5>
class Stack {
  private:
    T arr[MAX];
    int top;
  public:
    Stack() : top(-1) {}

    void push(T item) {
      if(top == MAX - 1) {
        cout << "Stack Overflow!" << endl;
        return;
      }
      arr[++top] = item;
      cout << "Pushed: " << item << endl;
    }

    T pop() {
      if(top == -1) {
        cout << "Stack Underflow!" << endl;
        return T();
      }
      return arr[top--];
    }

    void display() {
      cout << "Stack: ";
      for(int i = 0; i <= top; i++)
        cout << arr[i] << " ";
      cout << endl;
    }
};

int main() {
  Stack<int, 5> s1;
  s1.push(10); s1.push(20); s1.push(30);
  s1.display();
  cout << "Popped: " << s1.pop() << endl;
  s1.display();

  Stack<string, 3> s2;
  s2.push("Hello"); s2.push("World");
  s2.display();
  return 0;
}`,
    output: `Pushed: 10
Pushed: 20
Pushed: 30
Stack: 10 20 30
Popped: 30
Stack: 10 20
Pushed: Hello
Pushed: World
Stack: Hello World`,
    dryRun: `Stack<int> s1: MAX=5, top=-1
push(10): top=0, arr[0]=10
push(20): top=1, arr[1]=20
push(30): top=2, arr[2]=30
pop(): return arr[2]=30, top=1`,
    viva: [
      { q: 'What is the advantage of class templates?', a: 'Write the class once, use it for any data type — int, float, string, or custom types.' },
    ],
  },
  {
    id: 'oop-matrix',
    title: 'Matrix Class with Operator Overloading',
    category: 'oop',
    difficulty: 'hard',
    algorithm: `1. Define Matrix class with 2D array
2. Overload + for matrix addition
3. Overload * for matrix multiplication
4. Overload << for display`,
    code: `#include <iostream>
using namespace std;

class Matrix {
  private:
    int mat[3][3];
  public:
    void accept() {
      cout << "Enter 3x3 matrix:" << endl;
      for(int i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++)
          cin >> mat[i][j];
    }

    Matrix operator+(Matrix m) {
      Matrix temp;
      for(int i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++)
          temp.mat[i][j] = mat[i][j] + m.mat[i][j];
      return temp;
    }

    Matrix operator*(Matrix m) {
      Matrix temp;
      for(int i = 0; i < 3; i++)
        for(int j = 0; j < 3; j++) {
          temp.mat[i][j] = 0;
          for(int k = 0; k < 3; k++)
            temp.mat[i][j] += mat[i][k] * m.mat[k][j];
        }
      return temp;
    }

    friend ostream& operator<<(ostream &out, Matrix m) {
      for(int i = 0; i < 3; i++) {
        for(int j = 0; j < 3; j++)
          out << m.mat[i][j] << "\\t";
        out << endl;
      }
      return out;
    }
};

int main() {
  Matrix m1, m2, sum, product;
  cout << "Matrix 1:" << endl; m1.accept();
  cout << "Matrix 2:" << endl; m2.accept();
  sum = m1 + m2;
  product = m1 * m2;
  cout << "\\nSum:" << endl << sum;
  cout << "\\nProduct:" << endl << product;
  return 0;
}`,
    output: `Matrix 1:
Enter 3x3 matrix: 1 2 3 4 5 6 7 8 9
Matrix 2:
Enter 3x3 matrix: 9 8 7 6 5 4 3 2 1

Sum:
10  10  10
10  10  10
10  10  10

Product:
30  24  18
84  69  54
138 114 90`,
    dryRun: `Addition: [1+9, 2+8, 3+7, ...] = all 10s
Multiplication: m1[0][0]*m2[0][0]+m1[0][1]*m2[1][0]+m1[0][2]*m2[2][0] = 1*9+2*6+3*3 = 30`,
    viva: [
      { q: 'How does matrix multiplication differ from addition?', a: 'Addition: element-wise. Multiplication: dot product of rows and columns.' },
    ],
  },
  {
    id: 'oop-linkedlist',
    title: 'Linked List Class',
    category: 'oop',
    difficulty: 'hard',
    algorithm: `1. Define Node struct with data and next pointer
2. Define LinkedList class with head pointer
3. Implement insert, delete, display, search
4. Use dynamic memory allocation`,
    code: `#include <iostream>
using namespace std;

struct Node {
  int data;
  Node* next;
  Node(int d) : data(d), next(nullptr) {}
};

class LinkedList {
  private:
    Node* head;
  public:
    LinkedList() : head(nullptr) {}

    void insertEnd(int value) {
      Node* newNode = new Node(value);
      if(head == nullptr) {
        head = newNode;
        return;
      }
      Node* temp = head;
      while(temp->next != nullptr)
        temp = temp->next;
      temp->next = newNode;
    }

    void deleteNode(int value) {
      if(head == nullptr) return;
      if(head->data == value) {
        Node* temp = head;
        head = head->next;
        delete temp;
        return;
      }
      Node* temp = head;
      while(temp->next && temp->next->data != value)
        temp = temp->next;
      if(temp->next) {
        Node* del = temp->next;
        temp->next = del->next;
        delete del;
      }
    }

    void display() {
      Node* temp = head;
      while(temp) {
        cout << temp->data << " -> ";
        temp = temp->next;
      }
      cout << "NULL" << endl;
    }

    ~LinkedList() {
      Node* temp = head;
      while(temp) {
        Node* next = temp->next;
        delete temp;
        temp = next;
      }
    }
};

int main() {
  LinkedList list;
  list.insertEnd(10);
  list.insertEnd(20);
  list.insertEnd(30);
  list.insertEnd(40);
  list.display();
  list.deleteNode(20);
  list.display();
  return 0;
}`,
    output: `10 -> 20 -> 30 -> 40 -> NULL
10 -> 30 -> 40 -> NULL`,
    dryRun: `Insert 10: head -> [10] -> NULL
Insert 20: head -> [10] -> [20] -> NULL
Insert 30: head -> [10] -> [20] -> [30] -> NULL
Insert 40: head -> [10] -> [20] -> [30] -> [40] -> NULL
Delete 20: head -> [10] -> [30] -> [40] -> NULL`,
    viva: [
      { q: 'What is a linked list?', a: 'A dynamic data structure where each node contains data and a pointer to the next node.' },
      { q: 'Advantage over arrays?', a: 'Dynamic size, efficient insertion/deletion at any position.' },
    ],
  },
];
