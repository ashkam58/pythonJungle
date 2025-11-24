
import { Module } from './types';
import basicsPrintImg from './img/Gemini_Generated_Image_ncd0enncd0enncd0.png';

export const CURRICULUM: Module[] = [
  {
    id: 'intro',
    title: 'First Coding Lesson',
    lessons: [
      {
        id: 'intro-python',
        title: 'Introduction to Python',
        content: `
# Welcome to the Jungle! dYO'dY??

Python is a high-level programming language invented by **Guido van Rossum** in 1991. It's like the "English of programming": low barrier to entry and beginner-friendly!

### Why Python?
*   **Simple Syntax:** Reads like a storybook.
*   **Cross-platform:** Runs on your treehouse PC, Mac, or Linux without changes.
*   **Powerful:** Used for Web Dev, AI, and Data Science.

### What you'll drill today
* Quick typing practice with \`print()\` so you stop making syntax slips.
* Moving both **text** and **numbers** in and out of Python.
* Combining strings with operators and repeating patterns.
* Re-using variables so you can change values without fear.

The mascot of Python is a snake, which fits perfectly in our jungle! Let's get started.
        `,
        quiz: {
          question: "Who invented Python?",
          options: ["Elon Musk", "Guido van Rossum", "Steve Jobs", "Bill Gates"],
          correctAnswer: 1
        }
      },
      {
        id: 'syntax-typing',
        title: 'Typing Warm-Up: Syntax',
        content: `
# Keep Your Fingers Moving

The fastest way to reduce beginner bugs is to type the same shapes over and over.

### Mini rules to memorize
* Parentheses always wrap function arguments: \`print("hi")\`
* Colons \`:\` are followed by an indented block (4 spaces is perfect).
* Comments start with \`#\` and go to the end of the line.

Copy these two tiny scripts until they feel automatic:
\`\`\`python
print("jungle ready")
print("no typos, no drama")
\`\`\`
\`\`\`python
if True:
    print("indented line is part of the block")
\`\`\`
        `,
        quiz: {
          question: "Which symbol starts a comment in Python?",
          options: ["#", "//", ";", "--"],
          correctAnswer: 0
        },
        difficultyChallenges: {
          Easy: {
            description: "Type two print lines exactly as shown above. Do not add extra spaces.",
            starterCode: "# Type the two print lines exactly\n",
            expectedOutputDescription: "Should print two lines: jungle ready / no typos, no drama"
          },
          Medium: {
            description: "Re-type the if-block example so indentation is correct.",
            starterCode: "# Type the if True block from the lesson\n",
            expectedOutputDescription: "Should print one indented line with no IndentationError."
          },
          Hard: {
            description: "Type a 4-line script: set name='Asha', print name, set tribe='River', then print name + ' from ' + tribe.",
            starterCode: "# Re-type the 4-line script with no typos\n",
            expectedOutputDescription: "Should output two lines with the combined string in the second line."
          }
        }
      },
      {
        id: 'print-input',
        title: 'Print and Input',
        content: `
# Talking to the Computer dY?o

To make the computer (or our jungle parrot) speak, we use the \`print()\` function.

\`\`\`python
print("Hello Jungle!")
\`\`\`

To listen to the user, we use \`input()\`.

\`\`\`python
name = input("What is your name explorer? ")
print("Welcome " + name)
\`\`\`

### Quick drills
* Type \`print("roar!")\` five times to feel the rhythm.
* Change the message slightly each time to avoid copy-paste: "roar 1", "roar 2"...
        `,
        image: basicsPrintImg,
        imageAlt: "Jungle explorer learning Python print basics on a glowing laptop",
        challenge: {
          description: "Write a program that prints 'Hello Python Snake' to the console.",
          starterCode: "# Write your code below\n",
          expectedOutputDescription: "The output must be exactly: Hello Python Snake"
        },
        quiz: {
          question: "Which function asks the user for text input?",
          options: ["ask()", "input()", "read()", "scan()"],
          correctAnswer: 1
        },
        difficultyChallenges: {
          Easy: {
            description: "Use print() to say 'Hello Explorer!' exactly once.",
            starterCode: "# Use print below\n",
            expectedOutputDescription: "Output exactly: Hello Explorer!"
          },
          Medium: {
            description: "Ask for the explorer's name, then print 'Welcome, <name>'.",
            starterCode: "name = input(\"Name: \")\n# Print the welcome line\n",
            expectedOutputDescription: "If name is Zoe, output 'Welcome, Zoe'."
          },
          Hard: {
            description: "Ask for a quest item, then print it in uppercase three times on one line separated by spaces.",
            starterCode: "item = input(\"Item: \")\n# Build your shout string here\n",
            expectedOutputDescription: "If item is map, output: MAP MAP MAP"
          }
        }
      },
      {
        id: 'variables',
        title: 'What Are Variables',
        content: `
# Jungle Backpacks (Variables) dYZ'

Variables are like containers or backpacks where we store data. Good names describe what they carry.

### Naming rules
* Lowercase with underscores works best: \`fruit_count\`, \`player_health\`
* Must start with a letter or underscore (no numbers first)
* Case sensitive: \`score\` is different from \`Score\`

\`\`\`python
fruit_count = 5
explorer_name = "Jane"
\`\`\`

You can change what's inside the variable at any time! Python also has shorthand for updating numbers:

\`\`\`python
fruit_count += 3  # same as fruit_count = fruit_count + 3
\`\`\`
        `,
        challenge: {
          description: "Create a variable named 'bananas' and assign it the value 10, then print it.",
          starterCode: "# Create your variable here\n",
          expectedOutputDescription: "Define a variable named 'bananas' with integer value 10 and print 10."
        },
        quiz: {
          question: "Which of these is a valid Python variable name?",
          options: ["2cool", "my-var", "fruit_count", "class"],
          correctAnswer: 2
        },
        difficultyChallenges: {
          Easy: {
            description: "Create `bananas = 10` and `name = \"Luna\"`. Print both.",
            starterCode: "# Create two variables\n",
            expectedOutputDescription: "Two lines: 10 then Luna."
          },
          Medium: {
            description: "Start `water = 2`, then add 3 using +=. Print the final value.",
            starterCode: "water = 2\n# Increase water here\n",
            expectedOutputDescription: "Should print 5."
          },
          Hard: {
            description: "Track supplies: `rope = 20`, `used = 7`. Update rope, then print `We have 13 meters left` using an f-string.",
            starterCode: "rope = 20\nused = 7\n# Update rope and print the message\n",
            expectedOutputDescription: "Final line exactly: We have 13 meters left"
          }
        }
      },
      {
        id: 'numbers-ops',
        title: 'Numbers and Math',
        content: `
# Number Operations

Python handles integers and decimals (floats). Common operators:
* \`+\` add, \`-\` subtract, \`*\` multiply
* \`/\` divide (always float), \`//\` floor divide, \`%\` remainder, \`**\` power

Order of operations follows PEMDAS, so use parentheses when in doubt.
\`\`\`python
hours = 2 + 1.5
seconds = hours * 60 * 60
print(seconds)
\`\`\`
        `,
        challenge: {
          description: "Compute the total minutes in 3 hours and 25 minutes, store it in total_minutes, then print it.",
          starterCode: "# Calculate total minutes\n",
          expectedOutputDescription: "Should print 205."
        },
        quiz: {
          question: "What does the // operator do?",
          options: ["Regular division returning a float", "Gives the remainder of a division", "Floor division that drops the decimal", "Raises numbers to a power"],
          correctAnswer: 2
        },
        difficultyChallenges: {
          Easy: {
            description: "Add two numbers: set `total = 7 + 5` and print it.",
            starterCode: "# Do the math\n",
            expectedOutputDescription: "Print 12."
          },
          Medium: {
            description: "You climbed 3 hills of 120 meters each. Compute total height in meters, then convert to kilometers (divide by 1000) and print both.",
            starterCode: "# Calculate totals\n",
            expectedOutputDescription: "Print 360 then 0.36 on separate lines."
          },
          Hard: {
            description: "Convert 10,000 seconds into minutes and leftover seconds using // and %. Print 'Minutes: X' and 'Seconds: Y'.",
            starterCode: "seconds = 10000\n# Compute minutes and remainder\n",
            expectedOutputDescription: "Minutes should be 166 and seconds should be 40."
          }
        }
      },
      {
        id: 'strings-basics',
        title: 'Strings and Characters',
        content: `
# Words as Data

Strings hold text. Use quotes around them and remember they are ordered collections of characters.

\`\`\`python
animal = "panther"
sound = 'growl'
print(len(animal))  # length is 7
print(animal[0])    # first letter
\`\`\`

Escapes help you add special characters: \`\\n\` for newline, \`\\t\` for tab.
        `,
        challenge: {
          description: "Create `greeting = \"Hello\"` and `target = \"Python\"`, then print them on one line separated by a space.",
          starterCode: "# Build the greeting\n",
          expectedOutputDescription: "Should print: Hello Python"
        },
        quiz: {
          question: "What does len('jungle') return?",
          options: ["5", "6", "7", "8"],
          correctAnswer: 1
        },
        difficultyChallenges: {
          Easy: {
            description: "Set `word = \"banana\"` and print its length using len().",
            starterCode: "# Create word and print its length\n",
            expectedOutputDescription: "Should print 6."
          },
          Medium: {
            description: "Create `first = \"River\"` and `second = \"Stone\"`. Build `full = first + \" \" + second` and print it.",
            starterCode: "# Build the full name\n",
            expectedOutputDescription: "Should print: River Stone"
          },
          Hard: {
            description: "Given `phrase = \"python jungle\"`, print the uppercase version and then print only the first 6 characters using slicing.",
            starterCode: "phrase = \"python jungle\"\n# Print uppercase and the slice\n",
            expectedOutputDescription: "Line 1: PYTHON JUNGLE. Line 2: python"
          }
        }
      },
      {
        id: 'string-operators',
        title: 'String Operators and Repetition',
        content: `
# Combine and Repeat

Use \`+\` to concatenate and \`*\` to repeat text.
\`\`\`python
echo = "hey" + " " + "there"
cheer = "go!" * 3  # 'go!go!go!'
\`\`\`
F-strings make readable sentences:
\`\`\`python
name = "Lea"
score = 12
print(f"\${name} scored \${score} points")
\`\`\`
        `,
        challenge: {
          description: "Create a chant that repeats 'PYTHON ' four times using the * operator, then print it.",
          starterCode: "# Build the chant\n",
          expectedOutputDescription: "Should print: PYTHON PYTHON PYTHON PYTHON "
        },
        quiz: {
          question: "What is the result of 'ha' * 3?",
          options: ["ha3", "hahaha", "ha ha ha", "ha*ha*ha"],
          correctAnswer: 1
        },
        difficultyChallenges: {
          Easy: {
            description: 'Combine `animal = "tiger"` and `sound = "roar"` into one string with a space and print it.',
            starterCode: 'animal = "tiger"\nsound = "roar"\n# Combine and print\n',
            expectedOutputDescription: "Should print: tiger roar"
          },
          Medium: {
            description: "Repeat the word 'jump ' 5 times using * and print the result.",
            starterCode: "# Create the jump string\n",
            expectedOutputDescription: "Should print: jump jump jump jump jump "
          },
          Hard: {
            description: 'Create `creature = "python"` and `trees = 8`. Print: "The python swings across 8 trees" using an f-string.',
            starterCode: "# Build the f-string\n",
            expectedOutputDescription: "Exact output: The python swings across 8 trees"
          }
        }
      },
      {
        id: 'repetition-drills',
        title: 'Repetitive Drills',
        content: `
# Muscle Memory Builder

The goal is to repeat tiny instructions until they are boringly easy.

### Drill ideas
* Type \`print("code")\` ten times without copy-paste.
* Reassign the same variable three times: \`count = 1\`, then \`count = 2\`, then \`count = 3\`.
* Alternate between a string and number in the same script to reduce context switching.
        `,
        quiz: {
          question: "Which operator updates a variable while keeping its current value involved?",
          options: ["+", "*", "+=", "="],
          correctAnswer: 2
        },
        difficultyChallenges: {
          Easy: {
            description: "Print the word 'practice' on three separate lines using three print statements.",
            starterCode: "# Type three print statements\n",
            expectedOutputDescription: "Should print practice on three lines."
          },
          Medium: {
            description: "Create `level = 1`, print it, update to 2 with =, print it again, then update to 5 using += 3 and print.",
            starterCode: "# Build the level drill\n",
            expectedOutputDescription: "Should print 1 then 2 then 5 on separate lines."
          },
          Hard: {
            description: 'Mix strings and numbers: set `name = "Sky"`, `coins = 4`. Print a message, add 6 coins with +=, and print an updated message using f-strings both times.',
            starterCode: "# Practice updating and printing\n",
            expectedOutputDescription: "Two lines: first with 4 coins, second with 10 coins."
          }
        }
      }
    ]
  },
  {
    id: 'conditionals',
    title: 'Conditionals',
    lessons: [
      {
        id: 'if-basics',
        title: 'IF Basics',
        content: `
# Fork in the Road 🛤️

Sometimes you need to make a decision. If there is a lion, run! Else, walk.

\`\`\`python
animal = "lion"
if animal == "lion":
    print("Run!")
else:
    print("Walk peacefully.")
        \`\`\`
        `,
        challenge: {
          description: "Write an if statement checking if x is greater than 5. If true, print 'Big'.",
          starterCode: "x = 10\n# Write your if statement below\n",
          expectedOutputDescription: "It should print 'Big' because x is 10."
        },
        quiz: {
          question: "Which keyword starts a basic conditional in Python?",
          options: ["when", "if", "case", "switch"],
          correctAnswer: 1
        }
      },
      {
        id: 'logical-ops',
        title: 'Logical Operations',
        content: `
# Jungle Logic 🧠

Logical operators help us combine conditions.

*   \`and\`: Both must be true. (Has map AND has flashlight)
*   \`or\`: At least one must be true. (Has bananas OR has apples)
*   \`not\`: Reverses the result. (NOT raining)

\`\`\`python
is_hungry = True
has_food = False

if is_hungry and not has_food:
    print("Go find coconuts!")
\`\`\`
        `,
        quiz: {
          question: "Which operator returns True only if BOTH statements are true?",
          options: ["or", "not", "and", "maybe"],
          correctAnswer: 2
        }
      },
      {
        id: 'nesting-chaining',
        title: 'Nesting and Chaining',
        content: `
# Deep inside the Cave (Nesting) 🦇

You can put an \`if\` statement inside another \`if\` statement. This is called **nesting**.

\`\`\`python
weather = "rainy"
gear = "umbrella"

if weather == "rainy":
    if gear == "umbrella":
        print("You stay dry.")
    else:
        print("You get wet!")
\`\`\`

You can also chain conditions using \`elif\` (else if).
        `,
        challenge: {
          description: "Check if `score` is > 90 (print 'A'), > 80 (print 'B'), else print 'C'.",
          starterCode: "score = 85\n# Write your if/elif/else chain\n",
          expectedOutputDescription: "Print 'B' because score is 85."
        }
      },
      {
        id: 'pattern-matching',
        title: 'Pattern Matching',
        content: `
# Matching Totems (Switch/Match) 🗿

Python 3.10+ introduced \`match\` and \`case\`, which is cleaner than many \`elif\`s.

\`\`\`python
status = 404
match status:
    case 200:
        print("OK")
    case 404:
        print("Not Found")
    case _:
        print("Unknown")
\`\`\`
        `,
        challenge: {
            description: "Use match/case to check variable `animal`. If 'snake' print 'hiss', if 'lion' print 'roar', else print 'silent'.",
            starterCode: "animal = 'lion'\n",
            expectedOutputDescription: "Print 'roar'."
        }
      },
      {
        id: 'cond-practice',
        title: 'Practice: Jungle Ranger',
        content: `
# Ranger Test 🤠

Time to prove your logic skills!

**Scenario:**
You are programming a gate for the Jungle Park.
*   Entry is free if age is under 5.
*   Entry is $10 if age is between 5 and 18.
*   Entry is $20 if age is over 18.
        `,
        challenge: {
            description: "Write logic to print the price based on `age`. Use if/elif/else.",
            starterCode: "age = 12\n# Write your logic\n",
            expectedOutputDescription: "Print '$10' for age 12."
        },
        difficultyChallenges: {
            Easy: {
                description: "Write a simple logic: If `age` is less than 5, print 'Free'. Otherwise, print 'Pay'.",
                starterCode: "age = 4\n# If age < 5 print 'Free', else print 'Pay'\n",
                expectedOutputDescription: "Print 'Free' or 'Pay' correctly."
            },
            Medium: {
                description: "Write logic: Age < 5 is Free, 5-18 is $10, >18 is $20.",
                starterCode: "age = 12\n# Write your if/elif/else logic\n",
                expectedOutputDescription: "Print correct price string."
            },
            Hard: {
                description: "Complex pricing: Age < 5 Free. 5-18 is $10 (but $5 on 'Wednesday'). >18 is $20. Check `day` variable too.",
                starterCode: "age = 12\nday = 'Wednesday'\n# Nested logic required\n",
                expectedOutputDescription: "Print correct price considering day discount."
            }
        }
      },
      {
        id: 'cond-practice-2',
        title: 'Practice: Password Gate',
        content: `
# Security Check 🔒

The jungle temple needs a password checker.

**Rules:**
1. Password must be "OpenSesame".
2. If correct, print "Access Granted".
3. If it is "SesameOpen", print "Close but wrong!".
4. Otherwise, print "Access Denied".
        `,
        challenge: {
            description: "Write the password logic for variable `attempt`.",
            starterCode: "attempt = '12345'\n# Write your if/elif/else logic\n",
            expectedOutputDescription: "Print the correct message based on the rules."
        },
        difficultyChallenges: {
            Easy: {
                description: "Check if `attempt` is equal to 'OpenSesame'. If so print 'Access Granted'.",
                starterCode: "attempt = 'OpenSesame'\n# Write a simple if statement\n",
                expectedOutputDescription: "Print 'Access Granted'."
            },
            Medium: {
                description: "Check 'OpenSesame' (Access Granted), 'SesameOpen' (Close!), else (Denied).",
                starterCode: "attempt = 'SesameOpen'\n# Write if/elif/else\n",
                expectedOutputDescription: "Print correct message."
            },
            Hard: {
                description: "Strict mode: Password must be 'OpenSesame' AND `is_admin` must be True. If password wrong print 'Wrong', if not admin print 'User level low'.",
                starterCode: "attempt = 'OpenSesame'\nis_admin = False\n# Use 'and' logic and nested ifs\n",
                expectedOutputDescription: "Print precise error or success message."
            }
        }
      }
    ]
  },
  {
    id: 'loops',
    title: 'for and while Loops',
    lessons: [
      {
        id: 'for-loop',
        title: 'for Loop',
        content: `
# Walking the Path (for Loops) 👣

Loops let us repeat things! A \`for\` loop is great for iterating over a sequence.

\`\`\`python
for step in range(3):
    print("Step", step)
\`\`\`
        `,
        challenge: {
            description: "Loop through the range 0 to 4 and print each number.",
            starterCode: "# Write a loop using range(5)\n",
            expectedOutputDescription: "Print numbers 0, 1, 2, 3, 4 on separate lines."
        },
        quiz: {
            question: "How many times does range(3) loop in a for loop?",
            options: ["2 times", "3 times (0,1,2)", "4 times (0-3)", "1 time"],
            correctAnswer: 1
        }
      },
      {
        id: 'range-func',
        title: 'range Function',
        content: `
# The Range Finder 🔭

The \`range()\` function is super powerful.
*   \`range(5)\`: 0, 1, 2, 3, 4
*   \`range(2, 6)\`: 2, 3, 4, 5
*   \`range(0, 10, 2)\`: 0, 2, 4, 6, 8 (Step by 2)

\`\`\`python
# Counting down!
for i in range(5, 0, -1):
    print(i)
\`\`\`
        `,
        quiz: {
            question: "What does range(1, 4) produce?",
            options: ["1, 2, 3, 4", "1, 2, 3", "0, 1, 2, 3", "2, 3, 4"],
            correctAnswer: 1
        }
      },
      {
        id: 'common-scripts',
        title: 'Common Scripts',
        content: `
# Gathering Supplies (Accumulators) 🧺

A common pattern is counting or summing things up.

\`\`\`python
total_bananas = 0
for day in range(5):
    total_bananas = total_bananas + 2 # Find 2 a day

print(total_bananas)
\`\`\`
        `,
        challenge: {
            description: "Calculate the sum of numbers from 1 to 10 (inclusive) using a loop.",
            starterCode: "total = 0\n# Loop from 1 to 10 (remember range stops early!)\n# Add to total\nprint(total)",
            expectedOutputDescription: "Print 55."
        }
      },
      {
        id: 'while-loop',
        title: 'while Loop',
        content: `
# Wait for the Rain (while Loops) 🌧️

A \`while\` loop runs as long as a condition is true. 

\`\`\`python
rain_level = 0
while rain_level < 5:
    print("Raining...")
    rain_level += 1
\`\`\`

**Warning:** If the condition never becomes False, you get an **Infinite Loop**! ♾️
        `,
         quiz: {
          question: "What happens if the while condition never becomes False?",
          options: ["The code stops immediately", "Infinite Loop", "Syntax Error", "Computer explodes"],
          correctAnswer: 1
        }
      },
      {
        id: 'break-continue',
        title: 'break, continue, else',
        content: `
# Dodging Obstacles 🏃

*   \`break\`: Exits the loop immediately (Run away!).
*   \`continue\`: Skips the rest of the current loop and starts the next one (Jump over obstacle).

\`\`\`python
for food in ["apple", "rotten banana", "mango"]:
    if food == "rotten banana":
        continue # Don't eat it!
    print("Yum, " + food)
\`\`\`
        `,
        challenge: {
            description: "Loop from 1 to 10. If number is 5, break the loop. Print the numbers.",
            starterCode: "# Loop here\n",
            expectedOutputDescription: "Print 1, 2, 3, 4 then stop."
        }
      },
      {
        id: 'code-review',
        title: 'Code Review',
        content: `
# Spot the Bug 🐞

Code review is an important skill. Look at this code:

\`\`\`python
x = 0
while x < 5:
    print(x)
    # x is never increased! Infinite loop!
\`\`\`

Always check your exit conditions!
        `,
        quiz: {
            question: "In a while loop, what must you ensure happens inside the loop?",
            options: ["The condition eventually becomes False", "You print something", "You use a break statement", "Nothing"],
            correctAnswer: 0
        }
      },
      {
        id: 'nested-loops',
        title: 'Nested Loops',
        content: `
# Grid Search (Loops inside Loops) 🕸️

You can put a loop inside another loop. This is useful for grids or coordinates.

\`\`\`python
for x in range(3):
    for y in range(2):
        print(f"Coordinate {x}, {y}")
\`\`\`
        `,
        challenge: {
            description: "Use nested loops to print '*' 3 times on 2 separate lines.",
            starterCode: "# Outer loop runs 2 times, inner loop runs 3 times printing '*'\n",
            expectedOutputDescription: "Should print 6 asterisks total, spread over lines."
        }
      },
      {
        id: 'loop-practice-easy',
        title: 'Practice: Simple Steps',
        content: `
# Warming Up 🏃‍♂️

Let's start with a simple drill to build muscle memory.

**Task:**
Print the word "Jump!" 5 times using a loop.
        `,
        challenge: {
            description: "Use a for loop and range(5) to print 'Jump!'.",
            starterCode: "# Write your loop here\n",
            expectedOutputDescription: "Output 'Jump!' 5 times on separate lines."
        }
      },
      {
        id: 'loop-practice-medium',
        title: 'Practice: Even Hunter',
        content: `
# Stepping Stones 🪨

Only step on the safe stones (even numbers).

**Task:**
Print only the **even** numbers from 0 to 20 (inclusive).
        `,
        challenge: {
            description: "Loop from 0 to 20. If num % 2 == 0, print it.",
            starterCode: "# Loop through range(21)\n",
            expectedOutputDescription: "Print 0, 2, 4, ... 20."
        }
      },
      {
        id: 'loop-practice-hard',
        title: 'Practice: Jungle Pyramid',
        content: `
# Building a Shelter ⛺

We need a pyramid shape for our roof.

**Task:**
Use nested loops to print this pattern:
\`\`\`
*
**
***
****
\`\`\`
        `,
        challenge: {
            description: "Use nested loops (or string multiplication) to print the pyramid pattern up to 4 stars.",
            starterCode: "# Write your loops\n",
            expectedOutputDescription: "Print the triangle pattern shown."
        }
      },
      {
        id: 'loop-practice',
        title: 'Practice: Loop Master',
        content: `
# Climbing the Tallest Tree 🌳

Time to practice your loops!

**Task:**
Find the first number divisible by 7 between 20 and 50.
        `,
        challenge: {
            description: "Iterate from 20 to 50. If number % 7 == 0, print it and break.",
            starterCode: "# Write your loop\n",
            expectedOutputDescription: "Should print 21."
        },
        difficultyChallenges: {
            Easy: {
                description: "Print numbers 20, 21, 22... up to 25.",
                starterCode: "# Loop range(20, 26)\n",
                expectedOutputDescription: "Print 20 through 25."
            },
            Medium: {
                description: "Find first number > 20 divisible by 7. Print it and break.",
                starterCode: "for i in range(20, 50):\n    # check divisibility\n",
                expectedOutputDescription: "Print 21."
            },
            Hard: {
                description: "Find ALL prime numbers between 10 and 30.",
                starterCode: "for num in range(10, 31):\n    # Check if num is prime (nested loop needed)\n",
                expectedOutputDescription: "Print 11, 13, 17, 19, 23, 29."
            }
        }
      }
    ]
  },
  {
    id: 'lists',
    title: 'Lists',
    lessons: [
       {
        id: 'intro-lists',
        title: 'Introduction to Lists',
        content: `
# The Inventory List 📜

Lists are ordered collections of items. You can mix data types!

\`\`\`python
backpack = ["map", "compass", "water"]
numbers = [1, 5, 10, 20]
mixed = ["Jane", 25, True]
\`\`\`

Access items using index (starts at 0):
\`\`\`python
print(backpack[0]) # map
\`\`\`
        `,
        challenge: {
            description: "Create a list named `animals` containing 'snake' and 'monkey'.",
            starterCode: "# Create list here\n",
            expectedOutputDescription: "Define variable animals as a list with those two strings."
        },
        quiz: {
            question: "What is the index of the first item in a Python list?",
            options: ["0", "1", "-1", "first"],
            correctAnswer: 0
        }
      },
      {
        id: 'list-methods-1',
        title: 'List Methods 1',
        content: `
# Packing Up 🎒

*   \`.append(item)\`: Adds to the end.
*   \`.insert(index, item)\`: Adds at a specific spot.

\`\`\`python
supplies = ["tent"]
supplies.append("food") 
# supplies is now ["tent", "food"]
\`\`\`
        `,
        challenge: {
            description: "Create a list `items` with 'A'. Append 'B' to it.",
            starterCode: "items = ['A']\n# Append 'B'\n",
            expectedOutputDescription: "items list should contain ['A', 'B']"
        }
      },
      {
        id: 'list-methods-2',
        title: 'List Methods 2',
        content: `
# Lightening the Load 🗑️

*   \`.remove(value)\`: Removes the first matching item.
*   \`.pop(index)\`: Removes item at index (default is last).

\`\`\`python
bag = ["rock", "gold", "rock"]
bag.remove("rock") # Removes first rock only
gem = bag.pop() # Removes and returns 'gold' (if it was last)
\`\`\`
        `,
        quiz: {
            question: "What does .pop() do without arguments?",
            options: ["Removes the first item", "Removes the last item", "Removes random item", "Does nothing"],
            correctAnswer: 1
        }
      },
      {
        id: 'list-output',
        title: 'List Output',
        content: `
# Slicing the Vines 🌿

You can get a chunk of a list using **slicing**.
Syntax: \`list[start:stop:step]\`

\`\`\`python
nums = [0, 1, 2, 3, 4, 5]
print(nums[1:4]) # [1, 2, 3] (Stop index is exclusive!)
print(nums[::-1]) # [5, 4, 3, 2, 1, 0] (Reverse!)
\`\`\`
        `,
        challenge: {
            description: "Print the first 3 items of the list `letters`.",
            starterCode: "letters = ['a', 'b', 'c', 'd', 'e']\n# Print slice\n",
            expectedOutputDescription: "Output: ['a', 'b', 'c']"
        }
      },
      {
        id: 'list-string-conv',
        title: 'List and String Conversion',
        content: `
# Secret Messages 🧩

*   \`.split(separator)\`: String -> List
*   \`.join(list)\`: List -> String

\`\`\`python
sentence = "Hello Jungle World"
words = sentence.split(" ") 
# ['Hello', 'Jungle', 'World']

new_sentence = "-".join(words)
# "Hello-Jungle-World"
\`\`\`
        `,
        challenge: {
            description: "Split the string `data` by comma into a list named `parts`.",
            starterCode: "data = 'apple,banana,cherry'\n# Create parts list\n",
            expectedOutputDescription: "parts should be ['apple', 'banana', 'cherry']"
        }
      },
      {
        id: 'list-methods-3',
        title: 'List Methods 3',
        content: `
# Where is it? 🔍

*   \`.index(value)\`: Returns the index of the first item found.
*   \`.count(value)\`: How many times does it appear?
*   \`.clear()\`: Removes everything!

\`\`\`python
treasures = ["gold", "silver", "gold"]
print(treasures.count("gold")) # 2
print(treasures.index("silver")) # 1
\`\`\`
        `,
        quiz: {
            question: "What happens if .index() doesn't find the item?",
            options: ["Returns -1", "Returns None", "Throws an Error", "Returns 0"],
            correctAnswer: 2
        }
      },
      {
        id: 'list-comp',
        title: 'List Comprehension',
        content: `
# Jungle Magic (Comprehensions) ✨

A short-cut to create lists from other lists.
Syntax: \`[expression for item in list]\`

\`\`\`python
nums = [1, 2, 3]
doubled = [n * 2 for n in nums] 
# [2, 4, 6]
\`\`\`
        `,
        challenge: {
            description: "Use comprehension to create a list `squares` containing squares of 0, 1, 2, 3.",
            starterCode: "# Use range(4) and list comprehension\n",
            expectedOutputDescription: "squares should be [0, 1, 4, 9]"
        }
      },
      {
        id: 'list-sort',
        title: 'List Sorting',
        content: `
# Organizing the Camp ⛺

*   \`.sort()\` modifies the list in-place.
*   \`sorted(list)\` returns a new sorted list.

\`\`\`python
scores = [50, 10, 90]
scores.sort() 
# scores is now [10, 50, 90]
\`\`\`
        `,
        challenge: {
            description: "Sort the `prices` list in descending order (highest first).",
            starterCode: "prices = [5, 12, 3, 20]\n# Sort it reverse\n",
            expectedOutputDescription: "prices should be [20, 12, 5, 3]"
        }
      },
      {
        id: 'list-practice',
        title: 'Practice: Lists',
        content: `
# Inventory Check 📦

Practice your list skills!

**Task:**
You have a list of numbers. You want to keep only the numbers greater than 10.
        `,
        challenge: {
             description: "Create a list [5, 15, 2, 20]. Use a loop or comprehension to print only numbers > 10.",
             starterCode: "nums = [5, 15, 2, 20]\n# Write your code\n",
             expectedOutputDescription: "Print 15 and 20."
        },
        difficultyChallenges: {
            Easy: {
                description: "Print the last item of the list `items`.",
                starterCode: "items = ['sword', 'shield', 'potion']\n# Print last item\n",
                expectedOutputDescription: "Print 'potion'."
            },
            Medium: {
                description: "Create a list [5, 15, 2, 20]. Print only numbers > 10.",
                starterCode: "nums = [5, 15, 2, 20]\n# Write your code\n",
                expectedOutputDescription: "Print 15 and 20."
            },
            Hard: {
                description: "Given a list of words, create a new list with only words that have more than 4 letters, then sort them.",
                starterCode: "words = ['ant', 'spider', 'bee', 'dragonfly']\n# Create list and sort\n",
                expectedOutputDescription: "Result: ['dragonfly', 'spider']"
            }
        }
      }
    ]
  },
  {
      id: 'functions',
      title: 'Functions',
      lessons: [
          {
              id: 'funcs-no-params',
              title: 'Functions without Parameters',
              content: `
# Creating Spells (Functions) 🪄

Functions are reusable blocks of code. You define them with \`def\`.

\`\`\`python
def say_hello():
    print("Jambo!")

say_hello() # Call the function
\`\`\`
              `,
              challenge: {
                  description: "Define a function `roar` that prints 'ROAR!' call it once.",
                  starterCode: "# Define and call roar\n",
                  expectedOutputDescription: "Output: ROAR!"
              },
              quiz: {
                  question: "How do you call a function named climb with no parameters?",
                  options: ["call climb", "climb", "climb()", "call(climb)"],
                  correctAnswer: 2
              }
          },
          {
              id: 'funcs-params',
              title: 'Functions with Parameters',
              content: `
# Passing Supplies 🤲

You can pass data into functions. These are called **arguments**.

\`\`\`python
def greet(name):
    print("Hello " + name)

greet("Tarzan")
\`\`\`
              `,
              challenge: {
                  description: "Define `double_it(x)` that prints x multiplied by 2. Call it with 10.",
                  starterCode: "# Define double_it\n",
                  expectedOutputDescription: "Output: 20"
              }
          },
          {
              id: 'local-global',
              title: 'Local and Global Variables',
              content: `
# Whose Territory? (Scope) 🗺️

*   **Global:** Defined outside functions. Everyone can see it.
*   **Local:** Defined inside a function. Only that function can see it.

\`\`\`python
tree = "Baobab" # Global

def climb():
    height = 50 # Local
    print(tree) # Works
    
# print(height) # ERROR! Height is local to climb()
\`\`\`
              `,
              quiz: {
                  question: "Can a function verify a global variable?",
                  options: ["Yes, read-only by default", "No, never", "Yes, but it deletes it", "Only if it is an integer"],
                  correctAnswer: 0
              }
          },
          {
              id: 'funcs-1',
              title: 'Functions 1',
              content: `
# Bringing it Back 🪃

Use \`return\` to send a value back from a function.

\`\`\`python
def add(a, b):
    return a + b

result = add(5, 3)
print(result) # 8
\`\`\`
              `,
              challenge: {
                  description: "Write function `square(n)` that returns n * n. Print square(4).",
                  starterCode: "# Define function\n",
                  expectedOutputDescription: "Output: 16"
              }
          },
          {
              id: 'funcs-2',
              title: 'Functions 2',
              content: `
# Multi-Tool Functions 🛠️

You can return multiple values or have complex logic.

\`\`\`python
def get_coords():
    return 10, 20

x, y = get_coords()
\`\`\`
              `,
              challenge: {
                  description: "Create a function `area(l, w)` returning l * w. Calculate area(5, 5).",
                  starterCode: "l = 5\nw = 5\n",
                  expectedOutputDescription: "Return 25."
              }
          },
          {
            id: 'funcs-3',
            title: 'Functions 3',
            content: `
# Default Settings ⚙️

You can set default values for parameters.

\`\`\`python
def make_coffee(sugar=True):
    if sugar:
        print("Sweet coffee")
    else:
        print("Black coffee")

make_coffee() # Sweet
make_coffee(False) # Black
\`\`\`
            `,
            quiz: {
                question: "Where must default parameters be placed?",
                options: ["Before non-default parameters", "After non-default parameters", "Anywhere", "Nowhere"],
                correctAnswer: 1
            }
          },
          {
             id: 'func-practice',
             title: 'Practice: Functions',
             content: `
# The Tool Maker 🔨

Make a useful tool for the jungle.

**Task:**
Create a function \`convert_distance(miles)\` that returns kilometers (miles * 1.6).
             `,
             challenge: {
                 description: "Implement `convert_distance(miles)` and print the result for 10 miles.",
                 starterCode: "# Define function\n",
                 expectedOutputDescription: "Should print 16.0"
             },
             difficultyChallenges: {
                 Easy: {
                    description: "Write a function `say_hi` that prints 'Hi'. Call it.",
                    starterCode: "def say_hi():\n    pass\n",
                    expectedOutputDescription: "Print 'Hi'"
                 },
                 Medium: {
                    description: "Create a function `convert_distance(miles)` that returns kilometers (miles * 1.6).",
                    starterCode: "def convert_distance(miles):\n    return miles * 1.6\n",
                    expectedOutputDescription: "Return correct value."
                 },
                 Hard: {
                    description: "Create `calculate_trip(miles, mode)` where mode 'walk' is 3mph, 'run' is 6mph. Return hours needed.",
                    starterCode: "def calculate_trip(miles, mode):\n    # logic\n    pass\n",
                    expectedOutputDescription: "Return correct float hours."
                 }
             }
          }
      ]
  },
  {
      id: 'mini-projects',
      title: 'Mini Projects',
      lessons: [
          {
              id: 'mini-project-1',
              title: 'Mini Project: Jungle Escape',
              content: `
# The Great Jungle Escape 🏰

Put it all together! You need to write a text adventure function.

**Task:**
1.  Define a function \`adventure()\`.
2.  Ask user "Left or Right?".
3.  If "Left", print "You found a river!".
4.  If "Right", print "You fell in a pit!".
5.  Else, print "Lost...".

Good luck explorer!
              `,
              challenge: {
                  description: "Implement the adventure game logic described above.",
                  starterCode: "def adventure():\n    # Use input() and if/else\n    pass\n\nadventure()",
                  expectedOutputDescription: "Interactive behavior based on input strings 'Left' or 'Right'."
              }
          }
      ]
  }
];
