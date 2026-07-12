export interface Lesson {
  id: string
  title: string
  duration: string
  content: string
  codeExample?: string
  codeLanguage?: string
}

export interface Course {
  id: string
  title: string
  description: string
  icon: string
  color: string
  category: "coding" | "hacking"
  lessons: Lesson[]
}

export const courses: Course[] = [
  // ========== CODING COURSES ==========
  {
    id: "python-fundamentals",
    title: "Python Fundamentals",
    description: "Master Python from zero to hero. Learn variables, data types, control flow, functions, OOP, and build real projects.",
    icon: "🐍",
    color: "from-emerald-500 to-teal-600",
    category: "coding",
    lessons: [
      {
        id: "py-1",
        title: "Introduction to Python & Setup",
        duration: "15 min",
        content: `## Why Python?

Python is one of the most popular programming languages in the world, known for its clean syntax, readability, and vast ecosystem. It's used in web development, data science, AI/ML, automation, and cybersecurity.

### Key Features:
- **Easy to learn**: Readable syntax that resembles natural English
- **Versatile**: Used in web dev, data science, AI, automation, security
- **Massive ecosystem**: Over 400,000 packages on PyPI
- **Community-driven**: One of the largest developer communities worldwide

### Setting Up Your Environment

1. **Install Python 3.12+** from python.org
2. **Choose an IDE**: VS Code (recommended), PyCharm, or Jupyter Notebook
3. **Verify installation**:
\`\`\`bash
python --version
pip --version
\`\`\`

### Your First Python Program

\`\`\`python
# Hello World - your first program
print("Hello, World!")
print("Welcome to webArt Python Course")

# Variables and basic operations
name = "webArt Learner"
age = 25
print(f"Hello, {name}! You are {age} years old.")

# Input from user
user_name = input("Enter your name: ")
print(f"Greetings, {user_name}!")
\`\`\`

Python uses dynamic typing, meaning you don't need to declare variable types explicitly. The interpreter infers them at runtime.`,
        codeExample: `# Variables and data types
name = "Alice"          # str
age = 30                # int
height = 5.7            # float
is_student = True       # bool
skills = ["Python", "JS"]  # list

# Type checking
print(type(name))       # <class 'str'>
print(type(age))        # <class 'int'>

# String operations
full_name = name + " Smith"
print(full_name.upper())   # ALICE SMITH
print(len(full_name))      # 11`,
        codeLanguage: "python",
      },
      {
        id: "py-2",
        title: "Data Types & Variables",
        duration: "25 min",
        content: `## Python Data Types Deep Dive

Python has several built-in data types. Understanding them is fundamental to writing effective code.

### Primitive Types

- **int**: Whole numbers (42, -7, 0)
- **float**: Decimal numbers (3.14, -0.001, 2.0)
- **str**: Text strings ("hello", 'world')
- **bool**: Boolean values (True, False)
- **NoneType**: Represents absence of value (None)

### Collections

- **list**: Ordered, mutable sequence [1, 2, 3]
- **tuple**: Ordered, immutable sequence (1, 2, 3)
- **dict**: Key-value pairs {"name": "Alice"}
- **set**: Unordered, unique elements {1, 2, 3}

### Type Conversion

Python allows explicit type conversion between compatible types. This is essential when processing user input or working with APIs.`,
        codeExample: `# Numbers
x = 42          # int
y = 3.14        # float
z = x + y       # float (45.14)
print(type(z))  # <class 'float'>

# Strings
text = "Python"
print(text[0])      # P
print(text[-1])     # n
print(text[0:3])    # Pyt
print(text[::-1])   # nohtyP (reversed!)

# Lists
fruits = ["apple", "banana", "cherry"]
fruits.append("date")
fruits.remove("banana")
print(fruits[1:])   # ['cherry', 'date']

# Dictionaries
user = {
    "name": "Alice",
    "age": 30,
    "skills": ["Python", "JS"]
}
print(user["name"])        # Alice
print(user.get("email", "N/A"))  # N/A

# Sets
unique_nums = {1, 2, 3, 2, 1}
print(unique_nums)  # {1, 2, 3}`,
        codeLanguage: "python",
      },
      {
        id: "py-3",
        title: "Control Flow & Loops",
        duration: "30 min",
        content: `## Control Flow in Python

Control flow statements allow your program to make decisions and repeat actions.

### Conditional Statements

Python uses \`if\`, \`elif\`, and \`else\` for decision-making. Indentation is significant — Python uses whitespace to define code blocks instead of curly braces.

### Loops

- **for loop**: Iterates over sequences (lists, strings, ranges)
- **while loop**: Repeats while a condition is True
- **break**: Exits the loop immediately
- **continue**: Skips to the next iteration
- **Comprehensions**: Concise way to create lists/dicts/sets

### Best Practices
- Keep conditions simple and readable
- Avoid deeply nested if statements (use functions instead)
- Use comprehensions for simple transformations
- Always have an exit condition for while loops`,
        codeExample: `# if/elif/else
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print(f"Grade: {grade}")  # Grade: B

# For loop
for i in range(5):
    print(f"Iteration {i}")

# Loop with enumerate
fruits = ["apple", "banana", "cherry"]
for idx, fruit in enumerate(fruits):
    print(f"{idx}: {fruit}")

# While loop
count = 0
while count < 3:
    print(f"Count: {count}")
    count += 1

# List comprehension
squares = [x**2 for x in range(10)]
even_squares = [x**2 for x in range(10) if x % 2 == 0]
print(even_squares)  # [0, 4, 16, 36, 64]

# Dict comprehension
word_lengths = {w: len(w) for w in ["hi", "hello", "hey"]}
print(word_lengths)  # {'hi': 2, 'hello': 5, 'hey': 3}`,
        codeLanguage: "python",
      },
      {
        id: "py-4",
        title: "Functions & Modules",
        duration: "35 min",
        content: `## Functions in Python

Functions are reusable blocks of code that perform specific tasks. They help organize code, reduce repetition, and improve readability.

### Defining Functions

Use the \`def\` keyword to define a function. Python supports default arguments, keyword arguments, *args, **kwargs, and type hints.

### Lambda Functions

Short anonymous functions for simple operations. Best used with map(), filter(), and sorted().

### Modules

Python modules are .py files containing functions, classes, and variables. Use \`import\` to use them. Python's standard library is incredibly powerful — you can do file I/O, networking, web requests, and much more without installing anything.

### Key Concepts
- **Scope**: Local vs global variables
- **Closures**: Functions that remember their enclosing scope
- **Decorators**: Functions that modify other functions
- **Recursion**: Functions that call themselves`,
        codeExample: `# Basic function
def greet(name: str, greeting: str = "Hello") -> str:
    return f"{greeting}, {name}!"

print(greet("Alice"))            # Hello, Alice!
print(greet("Bob", "Hey"))       # Hey, Bob!

# *args and **kwargs
def summarize(*args, **kwargs):
    print(f"Positional: {args}")
    print(f"Keyword: {kwargs}")

summarize(1, 2, 3, name="Alice", age=30)

# Lambda functions
square = lambda x: x ** 2
nums = [1, 2, 3, 4, 5]
squared = list(map(square, nums))
print(squared)  # [1, 4, 9, 16, 25]

# Filter
evens = list(filter(lambda x: x % 2 == 0, nums))
print(evens)  # [2, 4]

# Decorator
def timer(func):
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.time()-start:.4f}s")
        return result
    return wrapper

@timer
def slow_function():
    import time
    time.sleep(0.1)
    return "Done"

slow_function()`,
        codeLanguage: "python",
      },
      {
        id: "py-5",
        title: "Object-Oriented Programming",
        duration: "40 min",
        content: `## OOP in Python

Object-Oriented Programming (OOP) is a paradigm that organizes code around objects — instances of classes that contain data (attributes) and behavior (methods).

### Core OOP Principles

1. **Encapsulation**: Bundling data and methods within classes
2. **Inheritance**: Creating new classes from existing ones
3. **Polymorphism**: Different classes responding to the same interface
4. **Abstraction**: Hiding complex implementation details

### Python OOP Features

- Classes defined with \`class\` keyword
- \`__init__\` constructor method
- \`self\` reference to current instance
- Private attributes with \`_\` or \`__\` prefix (convention)
- Property decorators for getters/setters
- Class methods and static methods
- Multiple inheritance support`,
        codeExample: `# Basic class
class Dog:
    species = "Canis familiaris"  # class attribute

    def __init__(self, name: str, age: int):
        self.name = name      # instance attribute
        self.age = age
        self._ tricks = []    # "private" attribute

    def speak(self) -> str:
        return f"{self.name} says Woof!"

    def learn_trick(self, trick: str):
        self._tricks.append(trick)

    def show_tricks(self):
        return f"{self.name} knows: {', '.join(self._tricks)}"

# Inheritance
class GuideDog(Dog):
    def __init__(self, name: str, age: int, owner: str):
        super().__init__(name, age)
        self.owner = owner

    def guide(self):
        return f"{self.name} is guiding {self.owner}"

# Usage
buddy = GuideDog("Buddy", 3, "Alice")
buddy.learn_trick("sit")
buddy.learn_trick("stay")
print(buddy.speak())       # Buddy says Woof!
print(buddy.show_tricks()) # Buddy knows: sit, stay
print(buddy.guide())       # Buddy is guiding Alice

# Property decorator
class Temperature:
    def __init__(self, celsius: float):
        self._celsius = celsius

    @property
    def fahrenheit(self) -> float:
        return self._celsius * 9/5 + 32

    @fahrenheit.setter
    def fahrenheit(self, value: float):
        self._celsius = (value - 32) * 5/9

t = Temperature(100)
print(t.fahrenheit)  # 212.0
t.fahrenheit = 32
print(t._celsius)    # 0.0`,
        codeLanguage: "python",
      },
    ],
  },
  {
    id: "javascript-mastery",
    title: "JavaScript & TypeScript Mastery",
    description: "From ES6+ fundamentals to advanced TypeScript. Master modern JS for web development.",
    icon: "⚡",
    color: "from-amber-500 to-orange-600",
    category: "coding",
    lessons: [
      {
        id: "js-1",
        title: "JavaScript Fundamentals & ES6+",
        duration: "30 min",
        content: `## Modern JavaScript (ES6+)

JavaScript is the language of the web. Modern JavaScript (ES6+) introduced powerful features that make code more concise and expressive.

### Key ES6+ Features
- **let/const**: Block-scoped variable declarations
- **Arrow functions**: Concise function syntax
- **Template literals**: String interpolation with backticks
- **Destructuring**: Extract values from objects/arrays
- **Spread/Rest**: Expand or collect elements
- **Promises/async-await**: Asynchronous programming
- **Modules**: import/export syntax
- **Classes**: OOP syntax sugar

### Variables: var vs let vs const

- \`var\`: Function-scoped, hoisted (avoid in modern code)
- \`let\`: Block-scoped, can be reassigned
- \`const\`: Block-scoped, cannot be reassigned (but objects/arrays are mutable)`,
        codeExample: `// Modern JavaScript
const name = "webArt Learner";
const age = 25;

// Arrow functions
const greet = (name) => \`Hello, \${name}!\`;
console.log(greet("Alice")); // Hello, Alice!

// Destructuring
const user = { name: "Bob", age: 30, city: "NYC" };
const { name: userName, age: userAge, ...rest } = user;
console.log(userName); // Bob
console.log(rest);    // { city: 'NYC' }

// Array destructuring
const [first, second, ...others] = [1, 2, 3, 4, 5];
console.log(first, second, others); // 1 2 [3, 4, 5]

// Spread operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 }; // { a: 1, b: 2, c: 3 }

// Optional chaining & nullish coalescing
const data = { user: { address: { city: "NYC" } } };
console.log(data?.user?.address?.city);  // NYC
console.log(data?.user?.phone ?? "N/A"); // N/A`,
        codeLanguage: "javascript",
      },
      {
        id: "js-2",
        title: "Asynchronous JavaScript",
        duration: "35 min",
        content: `## Async Programming in JavaScript

Asynchronous programming is essential for web development — it allows your code to handle network requests, file operations, and timers without blocking the main thread.

### The Event Loop

JavaScript is single-threaded but non-blocking thanks to the event loop. It uses a callback queue to manage async operations.

### Three Patterns
1. **Callbacks**: The original pattern (can lead to callback hell)
2. **Promises**: Cleaner chaining with .then()/.catch()
3. **Async/Await**: Syntactic sugar over promises (most readable)

### Key APIs
- \`setTimeout\` / \`setInterval\`: Timers
- \`fetch\`: HTTP requests
- \`Promise.all\`: Parallel execution
- \`Promise.race\`: First to resolve`,
        codeExample: `// Promise
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: "Alice", email: "alice@example.com" });
      } else {
        reject(new Error("Invalid user ID"));
      }
    }, 1000);
  });
}

// Promise chaining
fetchUser(1)
  .then(user => {
    console.log(user.name);
    return fetchUser(2);
  })
  .catch(err => console.error(err));

// Async/Await (recommended)
async function loadUserData() {
  try {
    const user = await fetchUser(1);
    console.log(user.name); // Alice

    // Parallel requests
    const [user1, user2, user3] = await Promise.all([
      fetchUser(1),
      fetchUser(2),
      fetchUser(3),
    ]);
    console.log(\`Loaded \${[user1, user2, user3].length} users\`);
  } catch (error) {
    console.error("Failed:", error);
  }
}

// Fetch API
async function getPosts() {
  try {
    const res = await fetch("https://api.example.com/posts");
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Fetch failed:", err);
  }
}`,
        codeLanguage: "javascript",
      },
      {
        id: "js-3",
        title: "TypeScript Essentials",
        duration: "30 min",
        content: `## TypeScript Fundamentals

TypeScript adds static typing to JavaScript, catching errors at compile time and improving developer experience with better IDE support.

### Why TypeScript?
- **Type safety**: Catch bugs before runtime
- **Better IDE support**: Autocompletion, refactoring, inline docs
- **Self-documenting**: Types serve as documentation
- **Ecosystem**: Adopted by React, Next.js, Node.js, Angular

### Core Type System
- **Primitive types**: string, number, boolean, null, undefined
- **Object types**: interfaces, type aliases
- **Union types**: \`string | number\`
- **Generic types**: \`Array<T>\`, \`Promise<T>\`
- **Utility types**: Partial, Required, Pick, Omit, Record`,
        codeExample: `// Basic types
let name: string = "Alice";
let age: number = 30;
let isActive: boolean = true;

// Interface
interface User {
  id: number;
  name: string;
  email: string;
  age?: number; // optional
  readonly createdAt: Date;
}

// Type alias
type Status = "active" | "inactive" | "banned";
type ID = string | number;

// Generics
function firstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const num = firstElement([1, 2, 3]); // number
const str = firstElement(["a", "b"]); // string

// Generic interface
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

type UserResponse = ApiResponse<User>;

// Utility types
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

type PartialTodo = Partial<Todo>;
type TodoPreview = Pick<Todo, "id" | "title">;
type TodoCreate = Omit<Todo, "id">;`,
        codeLanguage: "typescript",
      },
    ],
  },
  {
    id: "react-nextjs",
    title: "React & Next.js Full Stack",
    description: "Build modern web apps with React 19 and Next.js 16. Components, hooks, server actions, and more.",
    icon: "⚛️",
    color: "from-cyan-500 to-blue-600",
    category: "coding",
    lessons: [
      {
        id: "react-1",
        title: "React Components & JSX",
        duration: "30 min",
        content: `## React Components

React is a JavaScript library for building user interfaces through composable components. Each component manages its own state and renders UI based on that state.

### Component Types
- **Functional Components**: Modern approach using functions (preferred)
- **Class Components**: Legacy OOP-based components

### JSX
JSX is a syntax extension that lets you write HTML-like code in JavaScript. It compiles to React.createElement() calls under the hood.

### Key Concepts
- **Props**: Data passed from parent to child (read-only)
- **State**: Internal data managed by the component
- **Rendering**: React efficiently updates the DOM using a virtual DOM
- **Events**: Synthetic events that work cross-browser`,
        codeExample: `// Functional Component with TypeScript
interface GreetingProps {
  name: string;
  age?: number;
  onGreet?: () => void;
}

function Greeting({ name, age, onGreet }: GreetingProps) {
  return (
    <div className="greeting">
      <h2>Hello, {name}!</h2>
      {age && <p>You are {age} years old.</p>}
      {onGreet && (
        <button onClick={onGreet}>Say Hi</button>
      )}
    </div>
  );
}

// Component composition
function App() {
  const users = [
    { id: 1, name: "Alice", role: "Developer" },
    { id: 2, name: "Bob", role: "Designer" },
  ];

  return (
    <main>
      <h1>Team Members</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <Greeting name={user.name} />
            <span>{user.role}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}`,
        codeLanguage: "tsx",
      },
      {
        id: "react-2",
        title: "React Hooks Deep Dive",
        duration: "35 min",
        content: `## React Hooks

Hooks let you use state and other React features in functional components. They were introduced in React 16.8 and have become the standard way to write React.

### Built-in Hooks
- **useState**: Manage component state
- **useEffect**: Side effects (data fetching, subscriptions)
- **useRef**: Mutable references that persist across renders
- **useMemo**: Memoize expensive computations
- **useCallback**: Memoize functions
- **useContext**: Access context values
- **useReducer**: Complex state logic

### Rules of Hooks
1. Only call hooks at the top level (not in loops, conditions, or nested functions)
2. Only call hooks from React function components or custom hooks`,
        codeExample: `import { useState, useEffect, useMemo, useCallback } from 'react';

// useState + useEffect
function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        setLoading(true);
        const res = await fetch(\`/api/users/\${userId}\`);
        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [userId]); // re-run when userId changes

  // useMemo - expensive computation
  const sortedPosts = useMemo(() => {
    return user?.posts?.sort((a, b) =>
      b.likes - a.likes
    );
  }, [user?.posts]);

  // useCallback - memoized function
  const handleLike = useCallback((postId: string) => {
    setUser(prev => ({
      ...prev,
      posts: prev.posts.map(p =>
        p.id === postId ? { ...p, likes: p.likes + 1 } : p
      ),
    }));
  }, []);

  if (loading) return <div>Loading...</div>;
  return <div>{user.name}'s Profile</div>;
}

// Custom hook
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}`,
        codeLanguage: "tsx",
      },
    ],
  },
  // ========== ETHICAL HACKING COURSES ==========
  {
    id: "ethical-hacking-intro",
    title: "Ethical Hacking Fundamentals",
    description: "Learn the foundations of ethical hacking, cybersecurity principles, and the hacker mindset. Start your journey into offensive security.",
    icon: "🔒",
    color: "from-red-500 to-rose-600",
    category: "hacking",
    lessons: [
      {
        id: "eh-1",
        title: "What is Ethical Hacking?",
        duration: "20 min",
        content: `## Introduction to Ethical Hacking

Ethical hacking (also called penetration testing or white-hat hacking) is the practice of deliberately probing computer systems, networks, and applications for security vulnerabilities — with explicit permission from the owner.

### Ethical vs Unethical Hacking

| Aspect | Ethical Hacker | Malicious Hacker |
|--------|---------------|------------------|
| Permission | Explicit authorization | No authorization |
| Goal | Find & fix vulnerabilities | Exploit for personal gain |
| Methodology | Documented & legal | Often illegal |
| Disclosure | Responsible disclosure | Concealment |

### Legal Framework

**Always obtain written permission** before testing any system. Key legal concepts:
- **Authorization**: Written permission from the system owner
- **Scope**: Clearly defined boundaries of what you can test
- **Rules of Engagement**: Agreed-upon methods and timeline
- **Responsible Disclosure**: Reporting findings through proper channels

### Career Path
- **Certifications**: CEH, OSCP, PNPT, CompTIA Pentest+
- **Roles**: Penetration Tester, Security Analyst, Bug Bounty Hunter
- **Salary Range**: $70,000 - $160,000+ depending on experience`,
        codeExample: `# Ethical Hacking Methodology (5 Phases)

# Phase 1: Reconnaissance
# Gather information about the target
# - Passive: OSINT, WHOIS, DNS, Google Dorking
# - Active: Port scanning, network mapping

# Phase 2: Scanning
# Identify open ports, services, vulnerabilities
# Tools: Nmap, Nessus, OpenVAS

# Example: Using nmap (with authorization only!)
# nmap -sV -sC -O target.com

# Phase 3: Gaining Access
# Exploit identified vulnerabilities
# Tools: Metasploit, Burp Suite, custom scripts

# Phase 4: Maintaining Access
# Establish persistence (in authorized pentests)
# Tools: Reverse shells, backdoors, rootkits

# Phase 5: Covering Tracks / Reporting
# Clean up and document findings
# - Professional report with CVSS scores
# - Remediation recommendations
# - Proof of concepts

# IMPORTANT: Only perform these steps on systems
# you have explicit written permission to test!`,
        codeLanguage: "python",
      },
      {
        id: "eh-2",
        title: "Linux for Hackers",
        duration: "35 min",
        content: `## Linux for Security Professionals

Linux is the operating system of choice for ethical hackers and security professionals. Most servers, security tools, and exploitation frameworks run on Linux.

### Why Linux for Hacking?
- **Open source**: Full control over the system
- **Tool availability**: Kali Linux, Parrot OS come pre-loaded with tools
- **Server dominance**: 96.3% of top 1M servers run Linux
- **Scripting power**: Bash, Python for automation

### Essential Linux Commands

Master these commands for security work:
- **Networking**: ifconfig, ip, netstat, ss, tcpdump, nmap
- **File operations**: find, grep, awk, sed, chmod
- **Process management**: ps, top, kill, strace
- **Package management**: apt, yum, pacman

### Kali Linux
The most popular penetration testing distribution, containing 600+ pre-installed security tools. Always use in a VM or live USB — never as your daily driver.`,
        codeExample: `#!/bin/bash
# Network Reconnaissance Script (Educational)
# ONLY USE ON SYSTEMS YOU HAVE PERMISSION TO TEST

# 1. Network Interface Information
echo "=== Network Interfaces ==="
ip addr show

# 2. Active Connections
echo "\\n=== Active Connections ==="
ss -tulpn

# 3. DNS Lookup
echo "\\n=== DNS Information ==="
dig example.com ANY

# 4. Whois Lookup
echo "\\n=== WHOIS Information ==="
whois example.com 2>/dev/null | head -20

# 5. Traceroute
echo "\\n=== Traceroute ==="
traceroute -m 15 example.com 2>/dev/null | head -20

# 6. Port Scan with netcat
echo "\\n=== Checking Common Ports ==="
for port in 21 22 80 443 3306 8080; do
  (echo >/dev/tcp/example.com/$port) 2>/dev/null && \\
    echo "Port $port: OPEN" || \\
    echo "Port $port: CLOSED"
done

# 7. Finding SUID files (privilege escalation vectors)
echo "\\n=== SUID Files ==="
find / -perm -4000 -type f 2>/dev/null | head -10`,
        codeLanguage: "bash",
      },
      {
        id: "eh-3",
        title: "Network Security & Nmap",
        duration: "40 min",
        content: `## Network Security Fundamentals

Understanding networking is crucial for ethical hacking. Most attacks target network-layer vulnerabilities.

### Network Layers (OSI Model)
1. **Physical**: Cables, signals, hardware
2. **Data Link**: MAC addresses, switches, ARP
3. **Network**: IP addresses, routers, ICMP
4. **Transport**: TCP/UDP, ports, firewalls
5. **Session**: Connections, sockets
6. **Presentation**: Encryption, compression
7. **Application**: HTTP, DNS, SMTP, FTP

### Key Protocols for Hackers
- **TCP**: Connection-oriented, reliable (3-way handshake)
- **UDP**: Connectionless, fast (DNS, DHCP)
- **HTTP/HTTPS**: Web traffic (port 80/443)
- **DNS**: Domain name resolution (port 53)
- **SSH**: Secure shell (port 22)
- **FTP**: File transfer (port 21)

### Nmap — The Network Scanner
Nmap is the most important scanning tool in a hacker's toolkit. It discovers hosts, open ports, running services, and OS fingerprints.`,
        codeExample: `# Nmap Scanning Techniques (Educational)
# ALWAYS USE WITH PROPER AUTHORIZATION

# Basic host discovery
nmap -sn 192.168.1.0/24

# Port scanning
nmap -p 1-1000 target.com       # Top 1000 ports
nmap -p- target.com             # All 65535 ports
nmap -p 22,80,443 target.com    # Specific ports

# Service version detection
nmap -sV target.com

# OS detection
nmap -O target.com

# Aggressive scan (combines multiple techniques)
nmap -A target.com

# Stealth SYN scan
nmap -sS target.com

# UDP scan
nmap -sU --top-ports 100 target.com

# Vulnerability scanning (with nmap scripts)
nmap --script vuln target.com

# Output formats
nmap -oN scan.txt target.com    # Normal output
nmap -oX scan.xml target.com    # XML output
nmap -oG scan.gnmap target.com  # Grepable output

# Firewall/IDS evasion
nmap -f target.com              # Fragmented packets
nmap -D RND:10 target.com       # Decoy scan
nmap --data-length 25 target.com # Append random data`,
        codeLanguage: "bash",
      },
      {
        id: "eh-4",
        title: "Web Application Security",
        duration: "45 min",
        content: `## Web Application Security

Web applications are the most common attack target. Understanding web vulnerabilities is essential for any ethical hacker.

### OWASP Top 10 (2021)
1. **Broken Access Control**: Unauthorized access to resources
2. **Cryptographic Failures**: Sensitive data exposure
3. **Injection**: SQL, NoSQL, OS, LDAP injection
4. **Insecure Design**: Flawed architecture/design
5. **Security Misconfiguration**: Default configs, open cloud storage
6. **Vulnerable Components**: Using outdated libraries
7. **Auth Failures**: Weak passwords, session management
8. **Data Integrity Failures**: Insecure deserialization
9. **Logging Failures**: Insufficient monitoring/logging
10. **SSRF**: Server-Side Request Forgery

### Common Web Attacks
- **SQL Injection**: Injecting malicious SQL through input fields
- **XSS (Cross-Site Scripting)**: Injecting client-side scripts
- **CSRF (Cross-Site Request Forgery)**: Forcing users to perform actions
- **SSRF**: Making the server send requests to internal resources`,
        codeExample: `# SQL Injection Examples (Educational - for defense!)

# Vulnerable code (NEVER write this):
# query = f"SELECT * FROM users WHERE email = '{user_input}'"

# Attack payload:
# ' OR '1'='1' --   (bypasses authentication)

# Secure code using parameterized queries:
import sqlite3

def get_user(email: str) -> dict | None:
    """Safely query user by email"""
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()

    # SAFE: Parameterized query prevents SQL injection
    cursor.execute(
        "SELECT id, name, email FROM users WHERE email = ?",
        (email,)
    )
    user = cursor.fetchone()
    conn.close()
    return user

# XSS Prevention
def sanitize_input(user_input: str) -> str:
    """Escape HTML to prevent XSS"""
    import html
    return html.escape(user_input)

# CSRF Protection Pattern
def verify_csrf_token(session_token: str, request_token: str) -> bool:
    """Verify CSRF token matches session"""
    import secrets
    return secrets.compare_digest(session_token, request_token)

# Security Headers for Web Apps
SECURITY_HEADERS = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-XSS-Protection": "1; mode=block",
    "Content-Security-Policy": "default-src 'self'",
    "Strict-Transport-Security": "max-age=31536000",
}`,
        codeLanguage: "python",
      },
      {
        id: "eh-5",
        title: "Python for Pentesting",
        duration: "40 min",
        content: `## Python for Penetration Testing

Python is the go-to language for writing custom security tools, automating reconnaissance, and developing exploits. Its extensive standard library and third-party packages make it perfect for security work.

### Essential Security Libraries
- **requests**: HTTP requests & web interaction
- **scapy**: Packet manipulation
- **socket**: Low-level network programming
- **cryptography**: Encryption & hashing
- **paramiko**: SSH connections
- **beautifulsoup4**: HTML parsing
- **sqlite3**: Database interaction

### Common Use Cases
- Port scanners
- Directory brute-forcers
- Subdomain enumerators
- Exploit development
- Report generators
- CTF challenge solvers

### Legal Reminder
Always ensure you have proper authorization before running any security tool against a target. Unauthorized scanning or exploitation is illegal.`,
        codeExample: `#!/usr/bin/env python3
"""
Port Scanner - Educational Purpose Only
Only scan systems you have permission to test!
"""

import socket
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime

def scan_port(target: str, port: int, timeout: float = 1.0) -> tuple:
    """Scan a single port"""
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(timeout)
        result = sock.connect_ex((target, port))
        sock.close()
        if result == 0:
            try:
                service = socket.getservbyport(port)
            except OSError:
                service = "unknown"
            return (port, True, service)
        return (port, False, "")
    except Exception:
        return (port, False, "")

def port_scanner(target: str, start: int = 1, end: int = 1024):
    """Scan range of ports on target"""
    print(f"Scanning {target} from port {start} to {end}")
    print(f"Started at: {datetime.now()}")

    open_ports = []
    with ThreadPoolExecutor(max_workers=100) as executor:
        futures = [
            executor.submit(scan_port, target, port)
            for port in range(start, end + 1)
        ]
        for future in futures:
            port, is_open, service = future.result()
            if is_open:
                open_ports.append((port, service))
                print(f"  [OPEN] Port {port}: {service}")

    print(f"\\nScan complete. Found {len(open_ports)} open ports.")
    return open_ports

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python scanner.py <target_ip>")
        sys.exit(1)
    port_scanner(sys.argv[1])`,
        codeLanguage: "python",
      },
    ],
  },
  {
    id: "bug-bounty",
    title: "Bug Bounty Hunting",
    description: "Learn how to find and responsibly report security vulnerabilities for rewards. Real-world methodology and tips.",
    icon: "🎯",
    color: "from-purple-500 to-violet-600",
    category: "hacking",
    lessons: [
      {
        id: "bb-1",
        title: "Getting Started with Bug Bounties",
        duration: "25 min",
        content: `## Bug Bounty Hunting

Bug bounty programs reward security researchers for finding and responsibly disclosing vulnerabilities in organizations' systems. It's a legitimate and lucrative career path.

### Major Bug Bounty Platforms
- **HackerOne**: Largest platform, 3000+ programs
- **Bugcrowd**: Second largest, great for beginners
- **Intigriti**: European-focused, good payouts
- **Synack**: Invite-only, higher payouts

### Bounty Categories
- **Critical**: RCE, SQL Injection, Auth Bypass ($5,000 - $100,000+)
- **High**: XSS (stored), Privilege Escalation ($1,000 - $25,000)
- **Medium**: XSS (reflected), CSRF, IDOR ($500 - $5,000)
- **Low**: Information Disclosure, Open Redirect ($100 - $1,000)

### Getting Started
1. Choose a platform and create a profile
2. Read program scope and rules carefully
3. Start with low-hanging fruit (subdomain takeover, info disclosure)
4. Build a methodology and document everything
5. Write clear, professional reports`,
        codeExample: `# Bug Bounty Reconnaissance Workflow

# 1. Subdomain Enumeration
# Tools: subfinder, amass, findomain
# subfinder -d target.com -o subs.txt

# 2. Live Domain Verification
# Tools: httpx, httprobe
# cat subs.txt | httpx -status-code -title

# 3. Screenshotting
# Tools: aquatone, eyewitness
# cat alive.txt | aquatone

# 4. Directory/File Discovery
# Tools: ffuf, gobuster, feroxbuster
# ffuf -u https://target.com/FUZZ -w wordlist.txt

# 5. Parameter Discovery
# Tools: arjun, paramspider
# python3 arjun -u https://target.com/api/endpoint

# 6. Vulnerability Scanning
# Tools: nikto, nuclei
# nuclei -u https://target.com -t cves/

# 7. Manual Testing Checklists
checklists = {
    "Authentication": [
        "Default credentials",
        "Brute force protection",
        "Password reset flaws",
        "Session management",
        "Multi-factor bypass",
    ],
    "Authorization": [
        "IDOR (Insecure Direct Object Reference)",
        "Privilege escalation",
        "API endpoint access control",
        "Admin panel exposure",
    ],
    "Injection": [
        "SQL injection (all parameters)",
        "XSS (reflected, stored, DOM)",
        "SSRF",
        "Command injection",
        "Template injection",
    ],
}`,
        codeLanguage: "python",
      },
      {
        id: "bb-2",
        title: "Writing Professional Bug Reports",
        duration: "20 min",
        content: `## Writing Impactful Bug Reports

A great bug report is the difference between getting paid and getting marked as duplicate/not applicable. Your report should be clear, reproducible, and demonstrate impact.

### Report Structure

1. **Title**: Concise, descriptive (e.g., "Stored XSS in /profile endpoint allows account takeover")
2. **Severity**: Critical/High/Medium/Low with justification
3. **Description**: What the vulnerability is and where
4. **Steps to Reproduce**: Numbered, clear steps
5. **Proof of Concept**: Screenshots, videos, HTTP requests
6. **Impact**: What an attacker could do
7. **Remediation**: How to fix it

### Tips for Higher Payouts
- **Show business impact**: How does this affect revenue/reputation?
- **Chain vulnerabilities**: Combine low-severity bugs for higher impact
- **Provide working exploit**: Code/POC that demonstrates the attack
- **Be responsive**: Reply to triager questions quickly
- **Be professional**: Polite, clear communication`,
        codeExample: `# Bug Report Template (Markdown)

"""
## [HIGH] Stored XSS in User Profile Bio

### Description
A stored cross-site scripting vulnerability exists in the
user profile biography field at /settings/profile. The
application does not sanitize user input before rendering
it in the DOM, allowing an attacker to inject arbitrary
JavaScript that executes when other users view the profile.

### Steps to Reproduce
1. Log in to the application
2. Navigate to Settings > Profile
3. In the "Bio" field, enter:
   <img src=x onerror="alert(document.cookie)">
4. Click "Save Profile"
5. Navigate to /users/{your_username}
6. Observe the JavaScript alert executing

### Impact
An attacker can:
- Steal session tokens of users who view the profile
- Perform actions on behalf of authenticated users
- Redirect users to phishing pages
- Potentially achieve account takeover

### Remediation
- Implement server-side input sanitization
- Use Content Security Policy (CSP) headers
- Apply context-aware output encoding
- Use a templating engine that auto-escapes

### Environment
- Browser: Chrome 120.0
- OS: Kali Linux 2024
- URL: https://target.com/settings/profile
"""`,
        codeLanguage: "python",
      },
    ],
  },
]

export function getCoursesByCategory(category: "coding" | "hacking") {
  return courses.filter((c) => c.category === category)
}

export function getCourseById(id: string) {
  return courses.find((c) => c.id === id)
}