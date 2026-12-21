from labase import history, geography, marvel, anime, football, randoms
import random

def play(questions):
    score = 0
    for q in questions:
        options = [q.sug1, q.sug2, q.sug3]
        points={q.difficulty: 1 if q.difficulty == "Easy" else 3 if q.difficulty == "Medium" else 5}

        print("\n" + q.question)
        print("1. " + q.sug1)
        print("2. " + q.sug2)
        print("3. " + q.sug3)

        choice = input("Enter your answer (1-3): ").strip()
        while choice not in ("1", "2", "3"):
            choice = input("Please enter 1, 2 or 3: ").strip()

        if options[int(choice) - 1] == q.correct:
            print("Correct!")
            score += points[q.difficulty]
        else:
            print("Incorrect! The correct answer is: " + q.correct)
    return score



categories = {"1": history, "2": geography, "3": marvel,
              "4": anime, "5": football, "6": randoms}

name = input("Hello, welcome to the quiz game! Please enter your name: ")
print("Please select a category from the following options:")
print("1. History")
print("2. Geography")
print("3. Marvel")
print("4. Anime")
print("5. Football")
print("6. Randoms")

category = input("Your choice (1-6): ").strip()
while category not in categories:
    category = input("Please enter a number from 1 to 6: ").strip()

num=int(input("Enter the number of questions you want to answer (10-20-50): "))

questions = categories[category].copy()
random.shuffle(questions)          # add "import random" at the top of the file
questions = questions[:num]         # ask only the specified number of questions

score = play(questions)
print(f"Thank you {name}, your final score is {score}/{len(questions)}")