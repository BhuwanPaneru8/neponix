import { callout, type DigitalTopicSpec, list, opt, p, step, table, whyWrong } from "./helpers.js";

/**
 * Programming, Web Dev & Digital Skills — 16 bilingual topic modules.
 * Practical foundations in Python, Web (HTML/CSS/JS), C/SQL/Git, Number Systems, and Office/Security.
 */
export const OPEN_PROGRAMMING_TOPICS: DigitalTopicSpec[] = [
  // ── Python Unit 1: Fundamentals ────────────────────────────────────────────
  {
    parentCode: "prog-py-basics",
    code: "prog-py-t1-variables-types-io",
    titleNe: "पाइथन चल (Variables), डेटा प्रकार र Input/Output",
    titleEn: "Python Variables, Data Types & Type Casting",
    prefix: "Programming Python 1: Variables & Types",
    lessonNe: [
      p(
        "पाइथन (Python) सरल, इन्टरप्रेटेड (Interpreted) र उच्च–स्तरीय भाषा हो जहाँ चलको प्रकार स्वचालित रूपमा चिनीन्छ (*Dynamic typing*):",
      ),
      table(
        ["डेटा प्रकार", "उदाहरण", "प्रमुख विशेषता"],
        [
          ["`int` / `float`", "`age = 17`, `gpa = 3.85`", "पूर्णांक र दशमलव संख्या (`//` पूर्णांक भाग, `**` घात)"],
          [
            "`str` (String)",
            "`name = 'Neponix'`",
            "अपरिवर्तनीय अक्षर शृङ्खला; `+` ले जोड्छ र `len(s)` ले लम्बाइ दिन्छ",
          ],
          ["`bool`", "`passed = True`", "केवल `True` वा `False` (`T`/`F` ठुलो अक्षरमा!)"],
        ],
        "पाइथनका आधारभूत डेटा प्रकार",
      ),
      p(
        "प्रयोगकर्ताबाट मान लिने **`input()` ले सधैँ स्ट्रिङ (`str`)** दिन्छ — हिसाब गर्न `int(input())` वा `float(input())` मा बदलिनुपर्छ।",
      ),
    ],
    lessonEn: [
      p(
        "Python infers variable types automatically at runtime (`x = 10` $\\to$ `int`). Remember that **`input()` always returns a string (`str`)**, so wrap numeric inputs in `int(...)` or `float(...)` before doing arithmetic:",
      ),
      list([
        "**Integer division (`//`) vs Float division (`/`):** `7 / 2 == 3.5`, whereas `7 // 2 == 3`, and modulo `7 % 2 == 1`.",
        '**f-strings:** `f"Score: {score}/100"` embeds expressions cleanly inside printed strings.',
        "**Naming rule:** Letters, digits, and `_` only; cannot begin with a digit or match keywords (`for`, `if`, `class`).",
      ]),
    ],
    noteNe: [
      callout(
        "commonMistake",
        'पाइथनमा `int("5") + 3 == 8`, तर `"5" + 3` ले `TypeError` दिन्छ किनकि स्ट्रिङ र संख्या सिधै जोडिँदैनन्।',
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        'Python `==` compares equality while `=` assigns a value; `"5" * 3` repeats `"555"`, whereas `"5" + 3` raises a `TypeError`.',
      ),
    ],
    exampleNe: [
      p("प्रयोगकर्ताको नाम र उमेर सोधेर अर्को वर्ष कति वर्ष हुने देखाउने ३ हरफको पाइथन कोड लेख्नुहोस्।"),
      step(1, '`name = input("नाम: ")`'),
      step(2, '`age = int(input("उमेर: "))`'),
      step(3, '`print(f"नमस्ते {name}, अर्को वर्ष तपाईं {age + 1} वर्ष हुनुहुनेछ।")`'),
    ],
    exampleEn: [
      p("Predict the output of `a = 17; print(a // 5, a % 5)`."),
      step(1, "`17 // 5` returns the integer quotient **`3`**."),
      step(2, "`17 % 5` returns the remainder **`2`**. Output: `3 2`."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("पाइथनमा अभिव्यक्ति `15 // 4 + 2 ** 3` को नतिजा कति आउँछ ?")],
      en: [p("Evaluate the Python expression: `15 // 4 + 2 ** 3`")],
      answer: {
        type: "numeric",
        value: 11,
        tolerance: 0,
        explanation: {
          ne: [p("`15 // 4 = 3` (पूर्णांक भाग) र `2 ** 3 = 8` (घात), जोडफल `3 + 8 = 11`।")],
          en: [p("Floor division `15 // 4` gives `3`, exponent `2 ** 3` gives `8`, sum = `11`.")],
        },
      },
    },
  },
  {
    parentCode: "prog-py-basics",
    code: "prog-py-t2-conditionals-loops",
    titleNe: "पाइथन Conditions (if/elif/else) र Loops (for/while)",
    titleEn: "Python Conditionals (if/elif/else) & Loops (for/while)",
    prefix: "Programming Python 2: Conditionals & Loops",
    lessonNe: [
      p("पाइथनमा कोष्ठक `{}` को सट्टा **४ स्पेसको अनुच्छेद (Indentation)** ले कोड ब्लक छुट्याउँछ:"),
      list([
        "**`if / elif / else`:** क्रमशः सर्त जाँचेर मिल्ने पहिलो शाखा मात्र चलाउँछ (`and`, `or`, `not` प्रयोग)।",
        "**`for` लुप:** निश्चित संख्या वा सूचीमा चल्छ — `range(start, stop, step)` मा **`stop` संख्या समावेश हुँदैन** (`range(1, 5)` $\\to$ `1, 2, 3, 4`)।",
        "**`break` र `continue`:** `break` ले लुप तुरुन्तै बन्द गर्छ; `continue` ले चालु चरण मात्र छोडेर अर्को चरणमा जान्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "Python relies on clean **indentation (4 spaces)** rather than braces. Choose **`for`** loops when iterating items or fixed counts, and **`while`** loops when waiting for a dynamic condition:",
      ),
      table(
        ["Construct", "Behaviour", "Gotcha to Remember"],
        [
          [
            "`if / elif / else`",
            "Evaluates top-down; runs first matching branch",
            "Ends every header with colon `:`",
          ],
          [
            "`for i in range(a, b)`",
            "Yields `a, a+1, ..., b-1`",
            "Stop value `b` is **exclusive** (`range(3)` $\\to$ `0,1,2`)",
          ],
          [
            "`break` / `continue`",
            "Exit loop completely / skip current iteration",
            "Ensure `while` loop variable updates to avoid infinite loop",
          ],
        ],
        "Control Flow Essentials",
      ),
    ],
    noteNe: [p("असीमित लुप (Infinite loop) बाट बच्न `while` लुप भित्र काउन्टर (`i += 1`) बढाउन कहिल्यै नबिर्सनुहोस्।")],
    noteEn: [
      p("Always remember `range(1, 6)` produces `1, 2, 3, 4, 5` (5 items)—the upper limit `6` is excluded."),
    ],
    exampleNe: [
      p("$1$ देखि $50$ सम्मका जोर संख्या मात्र जोड्ने लुप लेख्नुहोस्।"),
      step(1, "`total = 0`"),
      step(2, "`for n in range(2, 51, 2): total += n`"),
      step(3, "`print(total)` $\\implies$ `650`।"),
    ],
    exampleEn: [
      p("Trace the output: `s = 0` followed by `for x in range(1, 5): s += x`."),
      step(1, "`range(1, 5)` yields `1, 2, 3, 4`."),
      step(2, "`s = 1 + 2 + 3 + 4 = 10`."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("कोड चल्दा `total` को अन्तिम मान कति हुन्छ ? `total = 0; for i in range(1, 6, 2): total += i`")],
      en: [
        p(
          "What is the final value of `total` after running: `total = 0; for i in range(1, 6, 2): total += i`?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 9,
        tolerance: 0,
        explanation: {
          ne: [p("`range(1, 6, 2)` ले `1, 3, 5` दिन्छ, जसको योग `1 + 3 + 5 = 9` हुन्छ।")],
          en: [p("`range(1, 6, 2)` yields `1, 3, 5`; sum = `1 + 3 + 5 = 9`.")],
        },
      },
    },
  },
  {
    parentCode: "prog-py-basics",
    code: "prog-py-t3-functions-lists-dicts",
    titleNe: "पाइथन Functions, Lists र Dictionaries (डेटा संरचना)",
    titleEn: "Python Functions, Lists, Dictionaries & Sets",
    prefix: "Programming Python 3: Functions, Lists & Dicts",
    lessonNe: [
      p(
        "दोहोरिने कोडलाई पुनः प्रयोग गर्न **`def` फलन (Function)** र डेटा व्यवस्थित गर्न पाइथनका ४ संरचना प्रयोग हुन्छन्:",
      ),
      table(
        ["संरचना", "उदाहरण", "प्रमुख गुण"],
        [
          [
            "`list` (क्रमबद्ध, परिवर्तनशील)",
            "`marks = [80, 92, 75]`",
            "`append()`, slicing `marks[0:2]`, 0-indexed",
          ],
          ["`tuple` (अपरिवर्तनीय)", "`pt = (27.7, 85.3)`", "एक पटक बनाएपछि सदस्य बदल्न मिल्दैन (तेज र सुरक्षित)"],
          [
            "`dict` (Key → Value जोडा)",
            "`user = {'name': 'Asha', 'role': 'student'}`",
            "अद्वितीय key बाट तुरुन्त खोज (`user.get('role')`)",
          ],
          ["`set` (दोहोरो नहुने)", "`tags = {'see', 'math'}`", "सबै दोहोरिएका मान स्वतः हट्छन्"],
        ],
        "पाइथन डेटा संरचना तुलना",
      ),
    ],
    lessonEn: [
      p(
        "Group reusable logic in **`def` functions** (always `return` values cleanly instead of only printing), and choose the right collection:",
      ),
      list([
        "**`list` (`[...]`):** Ordered, mutable sequence (`nums.append(5)`, `nums[-1]` gives last item).",
        "**`tuple` (`(...)`):** Ordered, **immutable** sequence—ideal for coordinates or fixed records.",
        "**`dict` (`{k: v}`):** Fast $O(1)$ key-value lookup (`prices.get('pen', 0)` avoids `KeyError`).",
        "**`set` (`{...}`):** Unordered unique elements supporting math union `|` and intersection `&`.",
      ]),
    ],
    noteNe: [
      p("`return` बिनाको फलनले स्वतः **`None`** फर्काउँछ; खाली डिक्सनरी `{}` हो भने खाली सेट `set()` बाट बनाइन्छ।"),
    ],
    noteEn: [
      p(
        "Danger trap: `{}` creates an empty **dict**, NOT an empty set! Always use **`set()`** for an empty set.",
      ),
    ],
    exampleNe: [
      p("सूचीमा सबैभन्दा ठुलो अंक र औसत निकाल्ने फलन लेख्नुहोस्।"),
      step(1, "`def stats(nums): return max(nums), sum(nums) / len(nums)`"),
      step(2, "`hi, avg = stats([70, 80, 90])` $\\implies$ `hi = 90, avg = 80.0`।"),
    ],
    exampleEn: [
      p("Deduplicate `[2, 4, 2, 7, 4, 9]` and count unique items in Python."),
      step(1, "Convert list to set: `unique = set([2, 4, 2, 7, 4, 9])` $\\to$ `{2, 4, 7, 9}`."),
      step(2, "`len(unique) == 4`."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("कोड `nums = [10, 20, 30, 20]; print(len(set(nums)))` को आउटपुट कति हुन्छ ?")],
      en: [p("What does `nums = [10, 20, 30, 20]; print(len(set(nums)))` print?")],
      answer: {
        type: "numeric",
        value: 3,
        tolerance: 0,
        explanation: {
          ne: [p("सेटले दोहोरिएको `20` हटाई `{10, 20, 30}` बनाउँछ जसको लम्बाइ `3` हुन्छ।")],
          en: [p("Converting to a `set` removes duplicate `20`, leaving 3 unique values (`10, 20, 30`).")],
        },
      },
    },
  },

  // ── Python Unit 2: Files, Exceptions & OOP ─────────────────────────────────
  {
    parentCode: "prog-py-applied",
    code: "prog-py-t4-files-exceptions-oop",
    titleNe: "पाइथन फाइल ह्यान्डलिङ, Error Handling र OOP आधारभूत",
    titleEn: "File I/O (`with open`), Try/Except & Classes (OOP)",
    prefix: "Programming Python 4: Files, Exceptions & OOP",
    lessonNe: [
      list([
        "**फाइल सुरक्षित खोल्ने:** `with open('notes.txt', 'r', encoding='utf-8') as f:` ले काम सकिएपछि फाइल आफैँ बन्द गर्छ (`'w'` लेख्ने, `'a'` थप्ने)।",
        "**त्रुटि व्यवस्थापन:** `try: ... except ValueError:` ले प्रयोगकर्ताले गलत टाइप गर्दा प्रोग्राम क्र्यास हुन दिँदैन।",
        "**OOP (Class & Object):** `class Student:` नक्सा (Blueprint) हो जहाँ `__init__(self, name)` ले हरेक नयाँ **Object** को प्रारम्भिक गुण सेट गर्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "Write resilient, structured Python programs with safe file closing, exception guards, and simple Object-Oriented blueprints:",
      ),
      list([
        "**Context manager (`with open(...)`):** Automatically closes file handles even if an error occurs (`'r'` read, `'w'` overwrite, `'a'` append).",
        "**`try / except`:** Catch anticipated failures (`ZeroDivisionError`, `ValueError`, `FileNotFoundError`) gracefully instead of catching bare `Exception` blindly.",
        "**`class` & `self`:** Bundle data + behaviour cleanly: `class Learner: def __init__(self, name): self.name = name`.",
      ]),
    ],
    noteNe: [
      p(
        "फाइल मोड **`'w'`** ले पुरानो सम्पूर्ण सामग्री मेटाएर नया लेख्छ; पुरानो जोगाएर अन्त्यमा थप्न **`'a'` (Append)** प्रयोग गर्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Opening an existing file in `'w'` mode **erases its previous contents immediately**—use `'a'` when appending logs or records.",
      ),
    ],
    exampleNe: [
      p("सुरक्षित भाग फलन (ZeroDivisionError रोक्ने) बनाउनुहोस्।"),
      step(1, "`try: return a / b`"),
      step(2, "`except ZeroDivisionError: return None`।"),
    ],
    exampleEn: [
      p(
        "Trace `class Book`: `b = Book('Science', 350)` where `__init__(self, title, price)` stores attributes.",
      ),
      step(1, "`b.title` equals `'Science'` and `b.price` equals `350` inside instance `b`."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("अवस्थित फाइलको पुरानो डेटा नमेटाई अन्त्यमा नयाँ हरफ थप्न `open()` मा कुन मोड प्रयोग गरिन्छ ?")],
      en: [
        p(
          "Which file mode in Python `open(path, mode)` appends new lines at the end without erasing existing file content?",
        ),
      ],
      options: [
        opt("a", "'r'", "'r' (Read)"),
        opt("b", "'w'", "'w' (Write)"),
        opt("c", "'a'", "'a' (Append)"),
        opt("d", "'x'", "'x' (Exclusive create)"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: { ne: "'r' पढ्न मात्र प्रयोग हुन्छ, लेख्न मिल्दैन।", en: "'r' is read-only." },
          b: { ne: "'w' ले पुरानो सामग्री मेटाउँछ (Truncate गर्छ)।", en: "'w' wipes existing contents first." },
          d: { ne: "'x' फाइल पहिले नै भए Error दिन्छ।", en: "'x' fails if the file already exists." },
        }),
        explanation: {
          ne: [p("**`'a'` (Append)** मोडले पुरानो डेटा सुरक्षित राखी अन्त्यबाट नयाँ लेख्छ।")],
          en: [p("`'a'` opens for writing while preserving existing content and adding at the end.")],
        },
      },
    },
  },

  // ── Web Development: HTML, CSS & JavaScript ────────────────────────────────
  {
    parentCode: "prog-web-core",
    code: "prog-web-t1-semantic-html5-forms-seo",
    titleNe: "Semantic HTML5, फारम (Forms) र SEO संरचना",
    titleEn: "Semantic HTML5 Tags, Forms, Accessibility & Meta SEO",
    prefix: "Programming Web 1: Semantic HTML5 & Forms",
    lessonNe: [
      p(
        "आधुनिक वेबसाइटमा केवल `<div>` मात्र नराखी अर्थपूर्ण (**Semantic**) ट्याग प्रयोग गर्दा गुगल SEO र स्क्रीन–रिडर दुवै बलियो हुन्छन्:",
      ),
      table(
        ["ट्याग", "भूमिका", "SEO / पहुँच फाइदा"],
        [
          [
            "`<header>`, `<nav>`, `<main>`",
            "पृष्ठको शीर्ष, मेनु र मुख्य सामग्री",
            "खोज इन्जिनले मुख्य विषयवस्तु तुरुन्त चिन्छ",
          ],
          ["`<article>`, `<section>`, `<footer>`", "स्वतन्त्र पाठ, खण्ड र पुछार", "पृष्ठको तार्किक ढाँचा स्पष्ट"],
          [
            "`<title>`, `<meta name='description'>`",
            "ब्राउजर ट्याब र गुगल खोज विवरण",
            "क्लिक–दर (CTR) र र्‍याङ्किङ बढाउँछ",
          ],
          ["`<label for='...'>` + `<input>`", "प्रयोगकर्ता फारम इनपुट", "मोबाइल र अपाङ्गता मैत्री फारम"],
        ],
        "Semantic HTML5 मुख्य ट्यागहरू",
      ),
    ],
    lessonEn: [
      p("**Semantic HTML5** communicates page structure to both search engines and screen readers:"),
      list([
        "**Landmark tags:** `<header>`, `<nav>`, `<main>` (only one per page!), `<article>`, `<section>`, `<aside>`, `<footer>`.",
        "**Single `<h1>` hierarchy:** Put one clear `<h1>` per page, followed sequentially by `<h2>`, `<h3>` without skipping levels.",
        '**Media & Links:** Always write descriptive `alt="..."` on `<img>` and meaningful anchor text (never bare *click here*).',
      ]),
    ],
    noteNe: [p("एउटा वेबपेजमा **`<main>` र `<h1>`** एउटै मात्र मुख्य विषयका लागि राख्नु SEO को उत्कृष्ट अभ्यास हो।")],
    noteEn: [
      p(
        'Pair every `<input id="email">` with a matching `<label for="email">` so clicking the label focuses the input reliably.',
      ),
    ],
    exampleNe: [
      p("पहुँच र SEO दुवैका दृष्टिले छवि राख्ने सही HTML ट्याग कुन हो ?"),
      step(
        1,
        '`<img src="nepal-map.webp" alt="Map of Nepal showing seven provinces" width="800" height="450" />`।',
      ),
    ],
    exampleEn: [
      p('Convert generic `<div class="top">` + `<div class="post">` into semantic HTML5.'),
      step(
        1,
        "Wrap top bar in `<header><nav>...</nav></header>` and post body inside `<main><article>...</article></main>`.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "दृष्टिविहीन प्रयोगकर्ताका स्क्रीन–रिडर र गुगल इमेज SEO का लागि `<img>` ट्यागमा कुन एट्रिब्युट अनिवार्य मानिन्छ ?",
        ),
      ],
      en: [
        p(
          "Which attribute on an `<img>` element is essential for both screen-reader accessibility and image SEO?",
        ),
      ],
      options: [
        opt("a", "style", "style"),
        opt("b", "alt", "alt"),
        opt("c", "onclick", "onclick"),
        opt("d", "placeholder", "placeholder"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "'style' रङ/आकारका लागि मात्र हो।", en: "'style' sets CSS styling only." },
          c: { ne: "'onclick' जाभास्क्रिप्ट इभेन्ट हो।", en: "'onclick' is an inline JS event handler." },
          d: { ne: "'placeholder' इनपुट बक्समा मात्र लाग्छ।", en: "'placeholder' belongs to form inputs." },
        }),
        explanation: {
          ne: [p("`alt` (Alternative text) ले तस्बिर नखुलेमा वा स्क्रीन–रिडर र खोज बोटलाई तस्बिरको अर्थ बताउँछ।")],
          en: [
            p(
              "The `alt` attribute provides accessible text description for assistive tools and search engines.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "prog-web-core",
    code: "prog-web-t2-css-flexbox-grid-responsive",
    titleNe: "आधुनिक CSS: Box Model, Flexbox, Grid र Responsive डिजाइन",
    titleEn: "Modern CSS: Box Model, Flexbox, Grid & Responsive Design",
    prefix: "Programming Web 2: CSS Flexbox & Grid",
    lessonNe: [
      p(
        "हरेक HTML तत्व एक बाकस हो: **Content $\\to$ Padding (भित्र खाली) $\\to$ Border $\\to$ Margin (बाहिर दूरी)**। आधुनिक लेआउटका २ बलिया उपकरण:",
      ),
      list([
        "**CSS Flexbox (१–आयामिक — हरफ वा स्तम्भ):** `display: flex; justify-content: space-between; align-items: center; gap: 1rem;`।",
        "**CSS Grid (२–आयामिक — तालिका/कार्ड ग्रिड):** `display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem;` — मिडिया क्वेरी बिना नै मोबाइलमा अटाउँछ!",
        "**`box-sizing: border-box;`:** प्याडिङ र बोर्डरले बाकसको चौडाइ अनपेक्षित रूपमा बढाउन रोक्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "Understand the **CSS Box Model** (`box-sizing: border-box` keeps declared widths exact) and pair the two modern layout systems:",
      ),
      table(
        ["Layout System", "Best Use Case", "Core Properties"],
        [
          [
            "**Flexbox** (`1D`)",
            "Navbars, button rows, centering icons",
            "`justify-content` (main axis), `align-items` (cross axis), `flex-wrap`",
          ],
          [
            "**CSS Grid** (`2D`)",
            "Course cards, dashboards, page shells",
            "`grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))`, `gap`",
          ],
          [
            "**Media Queries**",
            "Tablet/desktop breakpoints over mobile base",
            "`@media (min-width: 768px) { ... }`",
          ],
        ],
        "Modern Responsive CSS Toolkit",
      ),
    ],
    noteNe: [
      p(
        "मोबाइल–प्रथम (Mobile-first) CSS लेख्दा आधारभूत स्टाइल सानो स्क्रिनका लागि राखेर `@media (min-width: 768px)` बाट ठुलो स्क्रिन थपिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Remember Flexbox axes: in default `flex-direction: row`, `justify-content` aligns horizontally while `align-items` aligns vertically.",
      ),
    ],
    exampleNe: [
      p("कुनै कार्डलाई स्क्रिनको ठ्याक्कै बिचमा (तेर्सो र ठाडो दुवै) ल्याउने ३ हरफको Flexbox कोड लेख्नुहोस्।"),
      step(1, "`display: flex;`"),
      step(2, "`justify-content: center; align-items: center; min-height: 100vh;`।"),
    ],
    exampleEn: [
      p(
        "A `div` has `box-sizing: border-box; width: 200px; padding: 20px; border: 5px solid black;`. What is its total rendered outer width?",
      ),
      step(
        1,
        "With `border-box`, padding and border fit *inside* the specified width $\\implies$ total width stays **200px**.",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [
        p(
          "यदि बक्समा `box-sizing: border-box; width: 300px; padding: 20px; border: 5px solid;` छ भने ब्राउजरमा त्यसको कुल चौडाइ (px मा) कति हुन्छ ?",
        ),
      ],
      en: [
        p(
          "Given `box-sizing: border-box; width: 300px; padding: 20px; border: 5px solid #000;`, what is the total outer width in px?",
        ),
      ],
      answer: {
        type: "numeric",
        value: 300,
        tolerance: 0,
        unit: "px",
        explanation: {
          ne: [
            p(
              "`border-box` मा padding र border `width: 300px` भित्रै समावेश हुने हुँदा बाहिरी चौडाइ ठीक `300px` नै रहन्छ।",
            ),
          ],
          en: [
            p("`border-box` includes padding and border inside `width: 300px`, keeping total width 300px."),
          ],
        },
      },
    },
  },
  {
    parentCode: "prog-web-core",
    code: "prog-web-t3-javascript-dom-async",
    titleNe: "JavaScript मूल अवधारणा, DOM र Async / Fetch API",
    titleEn: "JavaScript Essentials: const/let, DOM Events & Async Fetch",
    prefix: "Programming Web 3: JavaScript & DOM",
    lessonNe: [
      p("जाभास्क्रिप्ट (JavaScript) ले वेबपेजलाई अन्तरक्रियात्मक बनाउँछ:"),
      list([
        "**`const` र `let` (`var` नराख्ने):** नबदलिने मानमा `const`, बदलिने मानमा `let`। तुलनामा सधैँ **कडाइ समानता `===`** प्रयोग गर्ने (`5 === '5'` $\\to$ `false`)।",
        "**DOM हेरफेर:** `document.querySelector('#btn')`, `addEventListener('click', ...)` र सुरक्षित पाठका लागि `textContent` (`innerHTML` ले XSS जोखिम निम्त्याउन सक्छ)।",
        "**Array विधि:** `map()` (रूपान्तरण), `filter()` (छान्ने), `reduce()` (एकमुष्ट मान)।",
        "**`async / await` र `fetch()`:** सर्भरबाट JSON डेटा तानेर `res.ok` जाँची `await res.json()` गर्ने।",
      ]),
    ],
    lessonEn: [
      p("Write bug-free modern JavaScript (ES2022+) for browsers and Node:"),
      list([
        "**Prefer `const`, use `===`:** Avoid `var` hoisting surprises and loose `==` coercion (`0 == ''` is true with `==`, safely `false` with `===`).",
        "**XSS-safe DOM updates:** Set user text via `el.textContent = text`, never raw `el.innerHTML` with untrusted strings.",
        "**Async HTTP calls:** Wrap `const res = await fetch(url); if (!res.ok) throw ...; const data = await res.json();` inside `try/catch`.",
      ]),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "प्रयोगकर्ताले टाइप गरेको पाठ सिधै `.innerHTML` मा नराख्नुहोस् (XSS हमला रोक्न `.textContent` प्रयोग गर्नुहोस्)।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Always check `res.ok` after `await fetch(url)` because `fetch` only rejects on network errors—HTTP `404` or `500` still resolve normally!",
      ),
    ],
    exampleNe: [
      p("`[1, 2, 3, 4, 5]` बाट केवल जोर संख्या छानेर वर्ग गर्ने १ हरफको JS कोड लेख्नुहोस्।"),
      step(1, "`[1, 2, 3, 4, 5].filter((n) => n % 2 === 0).map((n) => n * n)` $\\implies$ `[4, 16]`।"),
    ],
    exampleEn: [
      p("Predict `[10, 25, 40].filter(x => x > 15).length`."),
      step(1, "`25` and `40` pass `x > 15` $\\implies$ length = `2`."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "JavaScript मा प्रयोगकर्ताले पठाएको साधारण पाठ (Plain text) लाई XSS सुरक्षा खतरा बिना वेबपेजमा देखाउन कुन गुण प्रयोग गर्नुपर्छ ?",
        ),
      ],
      en: [
        p(
          "Which DOM property inserts plain user-provided strings without executing injected HTML `<script>` tags (preventing XSS)?",
        ),
      ],
      options: [
        opt("a", "innerHTML", "element.innerHTML"),
        opt("b", "textContent", "element.textContent"),
        opt("c", "document.write", "document.write()"),
        opt("d", "eval", "eval()"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "innerHTML ले स्क्रिप्ट ट्याग पचाएर XSS जोखिम निम्त्याउन सक्छ।",
            en: "innerHTML parses raw markup and introduces XSS risk.",
          },
          c: {
            ne: "document.write ले पेज नै मेटाउन सक्छ र असुरक्षित छ।",
            en: "document.write overwrites the document and allows injection.",
          },
          d: { ne: "eval ले स्ट्रिङलाई कोडझैँ चलाउने गम्भीर सुरक्षा खतरा गर्छ।", en: "eval executes arbitrary code." },
        }),
        explanation: {
          ne: [p("`textContent` ले `<` र `>` लाई साधारण अक्षरझैँ देखाउने हुँदा HTML injection / XSS पूर्णतः रोक्छ।")],
          en: [p("`textContent` treats all input strictly as plain text, escaping tags automatically.")],
        },
      },
    },
  },

  // ── C Programming, SQL, Git & Number Systems ───────────────────────────────
  {
    parentCode: "prog-core-dev",
    code: "prog-core-t1-c-loops-arrays-pointers",
    titleNe: "C प्रोग्रामिङ: ढाँचा, Loops, Arrays र Pointers",
    titleEn: "C Programming Foundations: Loops, Arrays & Pointers",
    prefix: "Programming Core 1: C Language & Pointers",
    lessonNe: [
      p(
        "प्रणाली विकास (OS, Embedded) र नेपालका त्रिभुवन/काठमाडौँ/पोखरा विश्वविद्यालयका परीक्षाको आधारस्तम्भ **C भाषा** का मुख्य बुँदा:",
      ),
      list([
        '**संरचना:** `#include <stdio.h>` + `int main() { ... return 0; }` (`%d` पूर्णांक, `%f` दशमलव, `%s` स्ट्रिङ, `scanf("%d", &n)` मा **ठेगाना `&`** अनिवार्य)।',
        "**Arrays:** एउटै प्रकारका डेटा (०-इन्डेक्स: `a[0] .. a[n-1]`)। स्ट्रिङको अन्त्यमा सधैँ Null अक्षर `'\\0'` रहन्छ।",
        "**Pointers (`*` र `&`):** अर्को चलको **स्मृति ठेगाना (Memory address)** राख्ने चल (`int *p = &x;` $\\implies$ `*p` ले `x` को मान दिन्छ)।",
      ]),
    ],
    lessonEn: [
      p(
        "C combines low-level hardware control with compact syntax (core to Nepal IOE, BSc CSIT, BCA, and NEB curricula):",
      ),
      table(
        ["Symbol / Concept", "Meaning", "Example"],
        [
          ["`&x` (Address-of)", "Memory address where `x` lives", '`scanf("%d", &n);`'],
          ["`int *p = &x;`", "Pointer variable storing address of `x`", "`*p = 20;` updates `x` directly"],
          ["`a[i]` vs `*(a + i)`", "Array indexing equals pointer offset", "Index runs `0` to `n - 1`"],
          ["`struct Student { ... };`", "Groups heterogeneous fields into 1 record", "`s1.roll = 12;`"],
        ],
        "C Language Core Reference",
      ),
    ],
    noteNe: [
      callout(
        "commonMistake",
        '`scanf("%d", x)` मा `&` छुटाएमा प्रोग्राम क्र्यास (Segmentation fault) हुन्छ; साथै `int a[5]` मा `a[5]` पहुँच गर्नु सीमा बाहिर हो (अन्तिम तत्व `a[4]`)!',
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Never forget `&` on scalar variables inside `scanf` (`&n`), and keep array access within `0` to `n - 1` (never `a[n]`).",
      ),
    ],
    exampleNe: [
      p("यदि `int x = 15, *p = &x; *p = *p + 5;` चलाइएमा `x` को मान कति हुन्छ ?"),
      step(1, "`p` ले `x` को ठेगाना देखाउँछ, त्यसैले `*p` नै `x` हो।"),
      step(2, "`*p = 15 + 5 = 20` $\\implies$ `x` को मान **`20`** हुन्छ।"),
    ],
    exampleEn: [
      p("Write a C snippet to swap two integers `a` and `b` via pointers (`void swap(int *x, int *y)`)."),
      step(
        1,
        "`int t = *x; *x = *y; *y = t;` swaps the caller's values directly in memory (Call by Reference).",
      ),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p('C कोड `int a = 10, *p = &a; *p = 25; printf("%d", a);` ले कति छाप्छ ?')],
      en: [p('What integer does this C code print? `int a = 10, *p = &a; *p = 25; printf("%d", a);`')],
      answer: {
        type: "numeric",
        value: 25,
        tolerance: 0,
        explanation: {
          ne: [p("पोइन्टर `p` ले `a` को ठेगाना राखेको हुँदा `*p = 25` ले `a` लाई सिधै `25` बनाउँछ।")],
          en: [p("`p` points to `a`, so dereferencing `*p = 25` modifies `a` directly to `25`.")],
        },
      },
    },
  },
  {
    parentCode: "prog-core-dev",
    code: "prog-core-t2-sql-relational-databases",
    titleNe: "SQL र रिलेसनल डाटाबेस (SELECT, JOIN, Primary/Foreign Key)",
    titleEn: "SQL Queries, Primary/Foreign Keys & JOINs",
    prefix: "Programming Core 2: SQL & Databases",
    lessonNe: [
      p(
        "आधुनिक वेब/बैंकिङ सफ्टवेयरले डेटा **तालिका (Tables)** मा राख्छन् जहाँ **Primary Key** ले प्रत्येक पङ्क्ति (Row) अद्वितीय बनाउँछ र **Foreign Key** ले दुई तालिका जोड्छ।",
      ),
      table(
        ["SQL कमाण्ड", "उद्देश्य", "उदाहरण"],
        [
          [
            "`SELECT ... FROM ... WHERE`",
            "डेटा खोज्ने र छान्ने",
            "`SELECT name, score FROM students WHERE grade = 10;`",
          ],
          [
            "`ORDER BY / GROUP BY`",
            "क्रम मिलाउने र समूह सारांश (`COUNT`, `AVG`)",
            "`SELECT subject, AVG(marks) FROM results GROUP BY subject;`",
          ],
          [
            "`INNER JOIN ... ON`",
            "दुई तालिका मिलाएर हेर्ने",
            "`SELECT s.name, m.score FROM students s JOIN marks m ON s.id = m.student_id;`",
          ],
          [
            "`INSERT / UPDATE / DELETE`",
            "डेटा थप्ने, सच्याउने, मेटाउने",
            "`UPDATE students SET active = true WHERE id = 5;`",
          ],
        ],
        "SQL का प्रमुख कमाण्डहरू",
      ),
    ],
    lessonEn: [
      p(
        "**Relational Databases (PostgreSQL, MySQL)** store entities in tables linked cleanly through **Primary Keys** (unique row identifier) and **Foreign Keys** (cross-table reference):",
      ),
      list([
        "**`WHERE` vs `HAVING`:** `WHERE` filters individual rows *before* grouping; `HAVING` filters grouped totals *after* `GROUP BY` (e.g., `HAVING COUNT(*) > 5`).",
        "**`INNER JOIN` vs `LEFT JOIN`:** `INNER JOIN` returns matching rows in both tables; `LEFT JOIN` keeps *all* rows from the left table even with no match on the right.",
        "**Safety rule:** Never write `UPDATE` or `DELETE` without a `WHERE` clause (unless intentionally wiping/updating every row!).",
      ]),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "प्रयोगकर्ताको इनपुट सिधै SQL स्ट्रिङमा नजोड्नुहोस् — सधैँ **Parameterized queries (`$1, $2`)** प्रयोग गरी **SQL Injection** रोक्नुहोस्।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Always use parameterized queries (`$1`, `?`) in backend code—string concatenation opens critical **SQL Injection** vulnerabilities.",
      ),
    ],
    exampleNe: [
      p("कक्षा १० मा `80` भन्दा बढी अङ्क ल्याउने विद्यार्थीको नाम घट्दो अङ्क क्रममा हेर्ने SQL लेख्नुहोस्।"),
      step(1, "`SELECT name, score FROM students WHERE grade = 10 AND score > 80 ORDER BY score DESC;`"),
    ],
    exampleEn: [
      p("Count how many learners live in each district (showing only districts with at least 10 learners)."),
      step(1, "`SELECT district, COUNT(*) AS learners FROM users GROUP BY district HAVING COUNT(*) >= 10;`"),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("SQL मा `GROUP BY` गरेपछि समूहकृत नतिजा (जस्तै `COUNT(*) > 5`) छान्न कुन क्लज प्रयोग गरिन्छ ?")],
      en: [
        p(
          "In SQL, which clause filters aggregated groups *after* a `GROUP BY` clause (e.g., filtering `COUNT(*) > 5`)?",
        ),
      ],
      options: [
        opt("a", "WHERE", "WHERE"),
        opt("b", "HAVING", "HAVING"),
        opt("c", "ORDER BY", "ORDER BY"),
        opt("d", "DISTINCT", "DISTINCT"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'WHERE' ले GROUP BY भन्दा अगाडि व्यक्तिगत पङ्क्ति मात्र छान्छ।",
            en: "'WHERE' filters rows *before* grouping and cannot inspect aggregates.",
          },
          c: { ne: "'ORDER BY' ले क्रम मात्र मिलाउँछ, छान्दैन।", en: "'ORDER BY' sorts rows." },
          d: { ne: "'DISTINCT' ले दोहोरो मान हटाउँछ।", en: "'DISTINCT' deduplicates results." },
        }),
        explanation: {
          ne: [p("`HAVING` क्लज `GROUP BY` सँग समूहमा आधारित सर्त (`COUNT`, `SUM`, `AVG`) लगाउन प्रयोग हुन्छ।")],
          en: [p("`HAVING` filters aggregated group results generated by `GROUP BY`.")],
        },
      },
    },
  },
  {
    parentCode: "prog-core-dev",
    code: "prog-core-t3-binary-hex-number-systems",
    titleNe: "बाइनरी, अक्टल, दशमलव र हेक्साडेसिमल रूपान्तरण",
    titleEn: "Binary, Octal, Decimal & Hexadecimal Conversions",
    prefix: "Programming Core 3: Number Systems",
    lessonNe: [
      p(
        "कम्प्युटरले भित्रि रूपमा **बाइनरी (आधार २: `0, 1`)**, मेमोरी ठेगाना र CSS रङ (`#FF5733`) का लागि **हेक्साडेसिमल (आधार १६: `0–9, A–F`)** र अनुमति/सिस्टममा **अक्टल (आधार ८: `0–7`)** प्रयोग गर्छ:",
      ),
      table(
        ["प्रणाली (Base)", "अंकहरू", "दशमलव १८ को रूप"],
        [
          ["दशमलव (Base 10)", "$0–9$", "`18`"],
          ["बाइनरी (Base 2)", "$0, 1$", "`10010` ($16 + 2$)"],
          ["अक्टल (Base 8)", "$0–7$", "`22` ($2\\times 8 + 2$)"],
          ["हेक्साडेसिमल (Base 16)", "$0–9, A(10)..F(15)$", "`12` ($1\\times 16 + 2$)"],
        ],
        "संख्या प्रणाली तुलना तालिका",
      ),
    ],
    lessonEn: [
      p(
        "Convert effortlessly between **Decimal ($10$)**, **Binary ($2$)**, **Octal ($8$)**, and **Hexadecimal ($16$ where `A=10, B=11, C=12, D=13, E=14, F=15`)**:",
      ),
      list([
        "**Decimal $\\to$ Binary:** Repeatedly divide by `2` and read **remainders bottom-to-top** (or sum powers of two: $128, 64, 32, 16, 8, 4, 2, 1$).",
        "**Binary $\\to$ Hexadecimal:** Group bits in **fours from right** (`1111` = `F` = $15$, `1010` = `A` = $10$).",
        "**Binary $\\to$ Octal:** Group bits in **threes from right** (`111` = $7$).",
      ]),
    ],
    noteNe: [
      p(
        "१ बाइट = **८ बिट** ($0$ देखि $255$, अर्थात् `00` देखि `FF` हेक्साडेसिमल)। CSS रङ `#FF0000` को अर्थ पूरा रातो ($255$), शून्य हरियो, शून्य निलो हो!",
      ),
    ],
    noteEn: [
      p(
        "Powers of two shortcut ($64, 32, 16, 8, 4, 2, 1$): $42 = 32 + 8 + 2 \\implies$ binary `101010` in 3 seconds without dividing!",
      ),
    ],
    exampleNe: [
      p("दशमलव संख्या $(45)_{10}$ लाई बाइनरी र हेक्साडेसिमलमा बदल्नुहोस्।"),
      step(1, "$45 = 32 + 8 + 4 + 1 \\implies$ बाइनरी **$(101101)_2$**।"),
      step(2, "चार–चार बिट छुट्टाउँदा `0010` ($2$) र `1101` ($13 = D$) $\\implies$ हेक्साडेसिमल **$(2D)_{16}$**।"),
    ],
    exampleEn: [
      p("Convert Hexadecimal `3F` into Decimal."),
      step(1, "`3F` $= 3 \\times 16^1 + 15 \\times 16^0 = 48 + 15 = 63$."),
    ],
    practice: {
      questionType: "numeric",
      marks: 1,
      ne: [p("बाइनरी संख्या $(11010)_2$ को दशमलव (Decimal) मान कति हुन्छ ?")],
      en: [p("Convert the binary number $(11010)_2$ to Decimal.")],
      answer: {
        type: "numeric",
        value: 26,
        tolerance: 0,
        explanation: {
          ne: [p("$1\\times 16 + 1\\times 8 + 0\\times 4 + 1\\times 2 + 0\\times 1 = 16 + 8 + 2 = 26$।")],
          en: [p("$16 + 8 + 0 + 2 + 0 = 26$.")],
        },
      },
    },
  },
  {
    parentCode: "prog-core-dev",
    code: "prog-core-t4-git-version-control-cli",
    titleNe: "Git, GitHub र टर्मिनल (CLI) आधारभूत अभ्यास",
    titleEn: "Git Version Control, Branching & Essential CLI Workflow",
    prefix: "Programming Core 4: Git & Terminal CLI",
    lessonNe: [
      p(
        "**Git** ले कोडका हरेक परिवर्तनहरूको सुरक्षित इतिहास (Version history) राख्छ जसले टोलीमा सँगै काम गर्न सजिलो बनाउँछ:",
      ),
      table(
        ["कमाण्ड", "काम"],
        [
          ["`git status` / `git diff`", "बदलिएका फाइल र ठ्याक्कै परिवर्तन हेर्न"],
          ['`git add <file>` → `git commit -m "..."`', "परिवर्तन स्टेज गरी स्थायी इतिहासमा सेभ गर्न"],
          ["`git checkout -b feature-login`", "मुख्य (`main`) कोड नबिगारी नयाँ शाखामा काम गर्न"],
          ["`git pull` / `git push`", "GitHub सर्भरबाट ताजा कोड तान्न / पठाउन"],
        ],
        "दैनिक प्रयोग हुने Git कमाण्डहरू",
      ),
    ],
    lessonEn: [
      p("Master the clean daily Git + CLI workflow used by software engineering teams globally:"),
      list([
        "**Inspect before acting:** Always check `git status` and `git diff` before staging changes.",
        "**Work on feature branches:** Create `git switch -c feat/...`, make focused commits with clear *why*-messages, and merge back via Pull Request.",
        "**Never commit secrets:** Keep `.env` files, passwords, and API keys listed inside `.gitignore`.",
      ]),
    ],
    noteNe: [
      p(
        "**टर्मिनल आधारभूत:** `pwd` (हालको फोल्डर), `ls` (फाइल सूची), `cd` (फोल्डर परिवर्तन), `mkdir` (नयाँ फोल्डर), र `rm` प्रयोग गर्दा दोहोर्‍याएर पाथ जाँच्नुहोस्!",
      ),
    ],
    noteEn: [
      p(
        "Never run destructive `git push --force` or `git reset --hard` on shared `main` branches unless specifically intended—it rewrites team history.",
      ),
    ],
    exampleNe: [
      p("`main` शाखा सुरक्षित राखी नयाँ पेज बनाउने सही Git क्रम लेख्नुहोस्।"),
      step(1, "`git switch -c feat/about-page`"),
      step(2, 'कोड लेखेर `git add src/about.tsx` अनि `git commit -m "Add responsive about page"`।'),
    ],
    exampleEn: [
      p("Which file prevents private `.env` secrets and `node_modules/` from being tracked by Git?"),
      step(1, "Add `.env` and `node_modules/` lines inside the repository's **`.gitignore`** file."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("Git मा हालको कार्यरत डाइरेक्टरीका कुन फाइल बदलिएका वा अनट्र्याक गरिएका छन् भनी जाँच्न कुन कमाण्ड चलाइन्छ ?"),
      ],
      en: [p("Which Git command shows modified, staged, and untracked files in your working directory?")],
      options: [
        opt("a", "git commit", "git commit"),
        opt("b", "git status", "git status"),
        opt("c", "git clone", "git clone"),
        opt("d", "git init", "git init"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'git commit' ले स्टेज भएका परिवर्तन इतिहासमा रेकर्ड गर्छ।",
            en: "'git commit' records a snapshot of staged files.",
          },
          c: {
            ne: "'git clone' ले रिमोट रिपोजिटरी डाउनलोड गर्छ।",
            en: "'git clone' copies a remote repository.",
          },
          d: {
            ne: "'git init' ले नयाँ Git रिपोजिटरी सुरु गर्छ।",
            en: "'git init' initialises a brand-new repository.",
          },
        }),
        explanation: {
          ne: [p("`git status` ले तुरुन्तै हालको शाखा र बदलिएका/स्टेज्ड फाइलको अवस्था देखाउँछ।")],
          en: [p("`git status` inspects current branch and working-tree/staging changes.")],
        },
      },
    },
  },

  // ── Office Productivity & Digital Safety ───────────────────────────────────
  {
    parentCode: "prog-office-core",
    code: "prog-office-t1-excel-spreadsheets-formulas",
    titleNe: "Excel / Google Sheets सूत्रहरू (SUM, IF, VLOOKUP, Pivot)",
    titleEn: "Excel & Spreadsheets Mastery: SUM, IF, VLOOKUP & Absolute Cells",
    prefix: "Office Skills 1: Excel & Spreadsheets",
    lessonNe: [
      p("कार्यालय, लेखा र विद्यालयको नतिजा तयार पार्न Excel/Google Sheets का अत्यावश्यक सूत्रहरू (सधैँ `=` बाट सुरु):"),
      table(
        ["सूत्र", "प्रयोग", "उदाहरण"],
        [
          ["`=SUM(A1:A10)` / `=AVERAGE(...)`", "योगफल र औसत", "सबै विद्यार्थीको अङ्क औसत"],
          ['`=COUNTIF(B2:B20, ">=40")`', "सर्त मिल्ने कोठा गन्न", "पास भएका विद्यार्थी संख्या"],
          ['`=IF(C2>=35, "Pass", "Fail")`', "तार्किक नतिजा", "अङ्कअनुसार स्वतः ग्रेड/नतिजा"],
          [
            "`$A$1` (Absolute Reference)",
            "सूत्र कपी गर्दा कोठा ठेगाना स्थिर राख्न",
            "सबै सामानमा एउटै कर दर (`$D$1`) गुणन गर्न",
          ],
        ],
        "कार्यालय र विद्यालयका प्रमुख Excel सूत्र",
      ),
    ],
    lessonEn: [
      p(
        "Save hours on budgets, school mark-sheets, and office inventories with four essential spreadsheet tools:",
      ),
      list([
        "**Relative (`A1`) vs Absolute (`$A$1`) reference:** Lock shared tax/discount rate cells with `$` (`F4` shortcut) before dragging a formula down a column.",
        '**Conditional logic:** `=IF(score>=80, "Distinction", "Pass")` and `=SUMIF(category, "Rent", amount)`.',
        "**Lookup & Pivot Tables:** `VLOOKUP` / `XLOOKUP` fetches prices by item code cleanly; **Pivot Tables** summarise thousands of rows by category in three clicks.",
      ]),
    ],
    noteNe: [
      callout(
        "commonMistake",
        "सबै पङ्क्तिमा कर वा छुट दर एउटै कोठा `B1` बाट लिँदा **`$B$1`** नराखे सूत्र तल तान्दा `B2, B3...` सरेर हिसाब बिग्रन्छ!",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        "Without `$` locking (`$B$1`), dragging `=A2*B1` down shifts `B1` to `B2, B3...` causing zero or `#VALUE!` errors.",
      ),
    ],
    exampleNe: [
      p('कोठा `B2` मा अङ्क छ भने `35` वा बढी ल्याए `"Pass"` अन्यथा `"Fail"` देखाउने Excel सूत्र लेख्नुहोस्।'),
      step(1, '`=IF(B2>=35, "Pass", "Fail")`'),
    ],
    exampleEn: [
      p('Sum only expenses marked `"Books"` in column A (`A2:A50`) with amounts in `C2:C50`.'),
      step(1, '`=SUMIF(A2:A50, "Books", C2:C50)`'),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("Excel मा सूत्र तल कपी गर्दा कर दर रहेको कोठा `D2` नबदली स्थिर राख्न कुन चिह्न सहित लेखिन्छ ?")],
      en: [
        p(
          "How do you write cell `D2` as an absolute reference in Excel so dragging a formula keeps pointing to `D2`?",
        ),
      ],
      options: [
        opt("a", "&D&2", "&D&2"),
        opt("b", "$D$2", "$D$2"),
        opt("c", "#D#2", "#D#2"),
        opt("d", "@D@2", "@D@2"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "'&' पाठ जोड्न प्रयोग हुन्छ, कोठा लक गर्न होइन।", en: "'&' concatenates strings." },
          c: { ne: "'#' त्रुटि र ढाँचा प्रतीक हो।", en: "'#' marks errors or formats." },
          d: { ne: "'@' सेल लक चिह्न होइन।", en: "'@' does not lock cell references." },
        }),
        explanation: {
          ne: [p("डलर चिह्न `$` ले स्तम्भ र पङ्क्ति लक गर्छ (`$D$2`)।")],
          en: [p("The `$` prefix locks both column and row (`$D$2`) during autofill.")],
        },
      },
    },
  },
  {
    parentCode: "prog-office-core",
    code: "prog-office-t2-cyber-hygiene-nepali-typing",
    titleNe: "दैनिक अनलाइन सुरक्षा (2FA, पासवर्ड), युनिकोड टाइपिङ र ब्याकअप",
    titleEn: "Everyday Cyber Hygiene, 2FA, Backups & Nepali Unicode",
    prefix: "Office Skills 2: Digital Safety & Unicode",
    lessonNe: [
      list([
        "**पासवर्ड र 2FA:** कम्तीमा १२ अक्षरको **Passphrase** + **Two-Factor Authentication** (कहिले पनि अरूसँग **OTP** वा बैंकिङ पिन साझा नगर्ने)।",
        "**३–२–१ ब्याकअप नियम:** महत्त्वपूर्ण कागजातका **३ प्रति**, **२ अलग माध्यम** (ल्यापटप + ड्राइभ/पेनड्राइभ), कम्तीमा **१ सुरक्षित अफसाइट/क्लाउड** मा।",
        "**नेपाली युनिकोड (UTF-8) vs प्रिती (Preeti):** वेब, सरकारी फारम र SEO खोजमा सधैँ **युनिकोड (Romanized / Traditional)** प्रयोग गर्ने — प्रिती फन्ट बिनाको मोबाइलमा युनिकोड सजिलै पढिन्छ।",
      ]),
    ],
    lessonEn: [
      list([
        "**Zero-Trust OTP Habit:** Banks, eSewa/Khalti, and government portals **never** phone asking for your OTP, PIN, or password.",
        "**Passphrases & Password Managers:** Prefer 3–4 unrelated words (`Momo-River-Clock-74`) unique per site instead of reusing birthdays.",
        "**Unicode vs Legacy Preeti Font:** Always type web documents, blogs, and forms in **Nepali Unicode (UTF-8)** so search engines index them and every smartphone renders text cleanly without font installs.",
      ]),
    ],
    noteNe: [
      p(
        "सार्वजनिक Wi-Fi मा कहिल्यै मोबाइल बैंकिङ वा संवेदनशील लगइन नगर्नुहोस्; `https://` र डोमेन हिज्जे ध्यानपूर्वक जाँच्नुहोस्।",
      ),
    ],
    noteEn: [
      p(
        "Verify exact website domain spelling (`https://...`) before logging in to catch lookalike phishing pages.",
      ),
    ],
    exampleNe: [
      p("आफूले लेखेको नेपाली प्रतिवेदन गुगल सर्च र मोबाइलमा सबैले पढ्न मिल्ने बनाउन कुन फन्ट प्रणाली ठीक हुन्छ ?"),
      step(
        1,
        "**नेपाली युनिकोड (Unicode)** — प्रिती (Preeti) फन्ट इन्स्टल नभएको फोनमा अनर्थ अक्षर देखिन्छ र गुगलले नेपाली अर्थ बुझ्दैन।",
      ),
    ],
    exampleEn: [
      p("Why is `Momo#Cloud!Everest29` dramatically safer than `kathmandu123`?"),
      step(
        1,
        "Length + mixed character sets defeat dictionary/brute-force cracking within practical timelines.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p("नेपाली सामग्री वेबसाइटमा प्रकाशन गर्दा गुगल खोज (SEO) र सबै मोबाइलमा बिना झन्झट पढिन कुन प्रणाली आवश्यक छ ?"),
      ],
      en: [
        p(
          "Which text encoding system ensures Nepali content displays accurately across every phone and is indexed properly by Google Search?",
        ),
      ],
      options: [
        opt("a", "Preeti Legacy ASCII Font", "Preeti legacy font"),
        opt("b", "Kantipur Legacy Font", "Kantipur legacy font"),
        opt("c", "Nepali Unicode (UTF-8)", "Nepali Unicode (UTF-8)"),
        opt("d", "GIF Image text", "Scanning text as a GIF"),
      ],
      answer: {
        type: "mcq",
        correct: "c",
        whyWrong: whyWrong({
          a: {
            ne: "प्रिती फन्ट इन्स्टल नभएको यन्त्रमा रोमन अक्षर मात्र देखिन्छ।",
            en: "Preeti breaks on devices lacking the local TTF font and indexes poorly.",
          },
          b: {
            ne: "कान्तिपुर पनि लेगेसी फन्ट भएकाले सर्वव्यापी हुँदैन।",
            en: "Kantipur is also a non-Unicode legacy font.",
          },
          d: {
            ne: "तस्बिरभित्रको पाठ खोज इन्जिनले सजिलै अनुक्रमणिका गर्दैन।",
            en: "Rasterised text isn't directly searchable web text.",
          },
        }),
        explanation: {
          ne: [
            p(
              "**नेपाली युनिकोड (UTF-8)** सर्वव्यापी मानक भएकाले सबै ब्राउजर, मोबाइल र खोज इन्जिनले शुद्ध देवनागरी पाठका रूपमा चिन्छन्।",
            ),
          ],
          en: [
            p(
              "**Nepali Unicode (UTF-8)** renders natively on every device and lets search engines index exact Nepali keywords.",
            ),
          ],
        },
      },
    },
  },
  {
    parentCode: "prog-py-applied",
    code: "prog-py-t5-json-modules-apis",
    titleNe: "पाइथन Modules, JSON डेटा र Web APIs प्रयोग",
    titleEn: "Python Modules, JSON Parsing & Consuming Web APIs",
    prefix: "Programming Python 5: Modules, JSON & APIs",
    lessonNe: [
      p(
        "वास्तविक सफ्टवेयर बनाउँदा अन्य प्रोग्रामरले बनाएका लाइब्रेरी (**Modules**: `math`, `random`, `datetime`, `json`) आयात र वेब सर्भरसँग **JSON** ढाँचामा डेटा साटासाट गरिन्छ:",
      ),
      list([
        "**`import` विधि:** `import math` वा `from datetime import date` — कोड सफा र छिटो राख्छ।",
        "**JSON रूपान्तरण:** पाइथन `dict` लाई JSON स्ट्रिङमा बदल्न `json.dumps(data)` र JSON पाठलाई पाइथनमा ल्याउन `json.loads(text)` प्रयोग गरिन्छ।",
      ]),
    ],
    lessonEn: [
      p(
        "Modern Python applications reuse built-in standard modules (`json`, `math`, `datetime`, `pathlib`) and talk to web APIs using **JSON** (*JavaScript Object Notation*):",
      ),
      table(
        ["Operation", "Python Function", "Result"],
        [
          [
            "Python `dict/list` $\\to$ JSON string",
            "`json.dumps(obj)`",
            "Valid JSON text (`true`/`false`/`null`)",
          ],
          [
            "JSON string $\\to$ Python `dict/list`",
            "`json.loads(text)`",
            "Queryable Python objects (`data['name']`)",
          ],
          ["Current timestamp", "`datetime.now().isoformat()`", "ISO-8601 date-time string"],
        ],
        "Python Modules & JSON Quick Reference",
      ),
    ],
    noteNe: [
      p(
        "JSON मा सधैँ **Double quotes `\"...\"`** र सानो अक्षरमा **`true` / `false` / `null`** प्रयोग हुन्छ (पाइथनमा झैँ `'...'` वा `True`/`None` मिल्दैन)।",
      ),
    ],
    noteEn: [
      callout(
        "commonMistake",
        'Strict JSON requires **double quotes** (`"key": "val"`), lowercase booleans (`true`/`false`), and zero trailing commas after the last item.',
      ),
    ],
    exampleNe: [
      p(
        "`import json; raw = '{\"score\": 95, \"pass\": true}'; d = json.loads(raw)` चलाउँदा `d['pass']` को मान के आउँछ ?",
      ),
      step(1, "`json.loads()` ले JSON को `true` लाई पाइथनको `bool` **`True`** मा रूपान्तरण गर्छ।"),
    ],
    exampleEn: [
      p("Check validity of JSON snippet `{'name': 'Neponix', 'free': true}`."),
      step(
        1,
        "Invalid as raw JSON because `'name'` and `'Neponix'` use **single quotes** instead of double quotes `\"...\"`.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [p("पाइथनमा JSON ढाँचाको स्ट्रिङ (text) लाई पुनः पाइथन Dictionary/List मा बदल्न कुन फलन प्रयोग गरिन्छ ?")],
      en: [
        p("Which `json` module function parses a JSON-formatted string into a Python dictionary or list?"),
      ],
      options: [
        opt("a", "json.dumps()", "json.dumps()"),
        opt("b", "json.loads()", "json.loads()"),
        opt("c", "json.stringify()", "json.stringify()"),
        opt("d", "json.encode()", "json.encode()"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "'dumps()' ले पाइथन डेटा बाट JSON स्ट्रिङ बनाउँछ (विपरीत)।",
            en: "'dumps()' serialises Python objects into a JSON string.",
          },
          c: { ne: "'stringify' JavaScript को फलन हो।", en: "'JSON.stringify' belongs to JavaScript." },
          d: { ne: "पाइथनको मानक विधि 'loads' हो।", en: "Python standard library uses 'loads'." },
        }),
        explanation: {
          ne: [p("**`json.loads()`** (load string) ले JSON पाठ पढेरे पाइथन डिक्सनरी/लिस्ट बनाउँछ।")],
          en: [p("`json.loads()` ('load string') deserialises JSON text into native Python types.")],
        },
      },
    },
  },
  {
    parentCode: "prog-web-core",
    code: "prog-web-t4-devtools-http-deployment",
    titleNe: "HTTP Status Codes, Browser DevTools र वेबसाइट होस्टिङ",
    titleEn: "HTTP Status Codes, Browser DevTools & Static Hosting",
    prefix: "Programming Web 4: HTTP, DevTools & Deploy",
    lessonNe: [
      p("वेब एप्लिकेसन डिबग गर्न र इन्टरनेटमा लाइभ गर्न **HTTP स्थिति कोड** र **DevTools (F12)** जान्नैपर्छ:"),
      table(
        ["HTTP कोड", "अर्थ", "सामान्य कारण"],
        [
          ["**200 OK / 201 Created**", "सफल अनुरोध", "पृष्ठ/API डेटा ठीकसँग प्राप्त वा सिर्जना"],
          ["**301 / 302 Redirect**", "स्थायी / अस्थायी रीडाइरेक्ट", "`http://` बाट सुरक्षित `https://` मा सार्दा"],
          [
            "**401 / 403 / 404**",
            "प्रमाणीकरण / अनुमति / नभेटिएको",
            "लगइन नभएको (401), अधिकार नभएको (403), गलत URL (404)",
          ],
          ["**500 / 502 / 503**", "सर्भर त्रुटि", "ब्याकएन्ड कोड क्र्यास वा डाटाबेस अवरोध"],
        ],
        "प्रमुख HTTP Status Codes",
      ),
    ],
    lessonEn: [
      p(
        "Diagnose broken pages and APIs rapidly using Chrome/Firefox **DevTools (`F12`)** (`Network`, `Console`, `Elements` tabs) and standard HTTP status classes:",
      ),
      list([
        "**`2xx` (Success):** `200 OK`, `201 Created`, `204 No Content`.",
        "**`4xx` (Client / Auth Errors):** `400 Bad Request` (invalid input), `401 Unauthorized` (login required), `403 Forbidden` (insufficient role), `404 Not Found`.",
        "**`5xx` (Server Failure):** `500 Internal Server Error` (backend bug or DB failure). Always inspect the `Network` response payload cleanly.",
      ]),
    ],
    noteNe: [
      p(
        "**DevTools Network ट्याब** मा रातो रङको अनुरोध क्लिक गरी `Status` र `Preview/Response` हेर्दा फ्रन्टएन्ड vs ब्याकएन्ड समस्या तुरुन्त छुट्टिन्छ।",
      ),
    ],
    noteEn: [
      p(
        "Static sites built with Vite (`dist/`) can be served free over HTTPS with GitHub Pages, Cloudflare Pages, or Nginx with clean `Cache-Control` headers.",
      ),
    ],
    exampleNe: [
      p("विद्यार्थी खाताले Admin पृष्ठ खोल्न खोज्दा सर्भरले कुन HTTP स्थिति कोड पठाउनु उपयुक्त हुन्छ ?"),
      step(
        1,
        "प्रयोगकर्ता लगइन भए पनि अनुमति (Permission) नपुगेको अवस्थामा **`403 Forbidden`** पठाइन्छ (लगइन नै नगरे **`401`**)।",
      ),
    ],
    exampleEn: [
      p("Compare `GET`, `POST`, `PATCH`, and `DELETE` REST HTTP verbs."),
      step(
        1,
        "`GET` reads safely; `POST` creates new resources; `PATCH` updates partial fields; `DELETE` removes a resource.",
      ),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "लगइन गरिसकेको साधारण प्रयोगकर्ताले Admin मात्रको सुरक्षित मार्ग (Endpoint) खोल्न खोज्दा सर्भरले कुन HTTP कोड फर्काउँछ ?",
        ),
      ],
      en: [
        p(
          "Which HTTP status code indicates an authenticated user lacks permission to access an Admin-only resource?",
        ),
      ],
      options: [
        opt("a", "200 OK", "200 OK"),
        opt("b", "403 Forbidden", "403 Forbidden"),
        opt("c", "404 Not Found", "404 Not Found"),
        opt("d", "301 Moved Permanently", "301 Moved Permanently"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: { ne: "200 ले सफल अनुमति बुझाउँछ।", en: "200 means success." },
          c: { ne: "404 संसाधन नै अस्तित्वमा नहुँदा हो।", en: "404 means route/resource does not exist." },
          d: { ne: "301 URL स्थानान्तरणका लागि हो।", en: "301 is a permanent redirect." },
        }),
        explanation: {
          ne: [p("लगइन छ तर अधिकार (Role/Permission) पुग्दैन भने मानक कोड **`403 Forbidden`** हो।")],
          en: [p("Authenticated users without sufficient permissions receive **`403 Forbidden`**.")],
        },
      },
    },
  },
  {
    parentCode: "prog-core-dev",
    code: "prog-core-t5-searching-sorting-bigo",
    titleNe: "डेटा संरचना र एल्गोरिदम: Binary Search, Sorting र Big-O",
    titleEn: "Searching, Sorting Algorithms & Big-O Time Complexity",
    prefix: "Programming Core 5: Searching, Sorting & Big-O",
    lessonNe: [
      p("ठुलो डेटासेटमा कोड कति छिटो चल्छ भनी **Big-O (Time Complexity)** ले नाप्छ:"),
      table(
        ["एल्गोरिदम", "औसत समय जटिलता", "आवश्यक सर्त / उपयोग"],
        [
          ["Linear Search", "$O(n)$", "कुनै पनि सूचीमा एक–एक गरी खोज्ने"],
          ["**Binary Search**", "**$O(\\log_2 n)$**", "**क्रमबद्ध (Sorted) सूची** मात्र; हरेक चरणमा आधा काट्छ"],
          ["Bubble / Insertion Sort", "$O(n^2)$", "साना सूची वा सिक्नका लागि सरल क्रमबद्ध विधि"],
          ["Merge Sort / Quicksort", "$O(n \\log n)$", "लाखौँ डेटा छिटो मिलाउन वास्तविक सफ्टवेयरमा प्रयोग"],
        ],
        "प्रमुख खोज र क्रमबद्ध एल्गोरिदम",
      ),
    ],
    lessonEn: [
      p("**Big-O notation** measures how runtime scales as input size $n$ grows to millions of records:"),
      list([
        "**$O(1)$ Constant:** Array index lookup `arr[5]` or Hash/Dict key lookup.",
        "**$O(\\log n)$ Logarithmic (Binary Search):** On a **sorted** list of $1,000,000$ names, finds a target in **at most $20$ comparisons** by halving the range each step!",
        "**$O(n \\log n)$ (Merge Sort / Timsort)** crushes $O(n^2)$ Bubble Sort cleanly for large arrays.",
      ]),
    ],
    noteNe: [p("क्रमबद्ध नभएको (Unsorted) एरेमा **Binary Search** चल्दैन — पहिले क्रमबद्ध गर्नु अनिवार्य छ!")],
    noteEn: [
      callout(
        "commonMistake",
        "Never run **Binary Search** on an unsorted array—mid-point elimination only holds when values are sorted.",
      ),
    ],
    exampleNe: [
      p("यदि $1,024$ क्रमागत विद्यार्थी रोल नम्बरहरू छन् भने Binary Search ले अधिकतम कति तुलनामा कुनै रोल नम्बर भेटाउँछ ?"),
      step(
        1,
        "$2^{10} = 1,024 \\implies \\log_2(1024) + 1 \\approx 11$ तुलनाभित्रै पक्का परिणाम दिन्छ (Linear मा १,०२४ पटक लाग्थ्यो!)।",
      ),
    ],
    exampleEn: [
      p("Identify the Big-O complexity of two nested `for` loops each running `n` times."),
      step(1, "`n * n = n^2` operations $\\implies$ **$O(n^2)$ (Quadratic time)**."),
    ],
    practice: {
      questionType: "mcq",
      marks: 1,
      ne: [
        p(
          "क्रमबद्ध (Sorted) गरिएको एरेमा लक्ष्य खोज्ने **Binary Search** एल्गोरिदमको समय जटिलता (Time Complexity) कति हुन्छ ?",
        ),
      ],
      en: [
        p("What is the worst-case time complexity of **Binary Search** on a sorted array of $n$ elements?"),
      ],
      options: [
        opt("a", "$O(1)$", "O(1)"),
        opt("b", "$O(\\log n)$", "O(log n)"),
        opt("c", "$O(n)$", "O(n)"),
        opt("d", "$O(n^2)$", "O(n^2)"),
      ],
      answer: {
        type: "mcq",
        correct: "b",
        whyWrong: whyWrong({
          a: {
            ne: "$O(1)$ एरेको ज्ञात इन्डेक्स पढ्दा मात्र हुन्छ।",
            en: "$O(1)$ is direct index lookup, not searching.",
          },
          c: { ne: "$O(n)$ त Linear Search हो।", en: "$O(n)$ is Linear Search." },
          d: {
            ne: "$O(n^2)$ nested लुप जस्तै Bubble sort मा हुन्छ।",
            en: "$O(n^2)$ applies to quadratic nested loops.",
          },
        }),
        explanation: {
          ne: [p("हरेक चरणमा खोज दायरा आधा घटाउँदै जाने हुनाले Binary Search को जटिलता $O(\\log n)$ हुन्छ।")],
          en: [p("Halving the remaining search window at each comparison yields $O(\\log n)$.")],
        },
      },
    },
  },
];
