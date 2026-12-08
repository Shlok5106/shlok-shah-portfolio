export const projectsData = [
  {
    id: "fake-review-detection",
    title: "Fake Review Detection",
    category: "Machine Learning / NLP",
    year: "2026",
    role: "ML Engineer",
    featured: true,
    outcome: "A Python pipeline that cleans review text and compares three classifiers to judge whether a review is genuine.",
    why: "Online stores are flooded with spam and deceptive reviews, so checking authenticity by hand does not scale.",
    whatIDid: "Cleaned the data and removed duplicates, normalized text with NLTK (lowercase, stopwords, stemming), turned it into TF-IDF features, joined text and numeric features in a scikit-learn ColumnTransformer, then trained and compared Naive Bayes, Random Forest and XGBoost using classification reports and confusion matrices. Tuned TF-IDF max_features and n-grams to balance accuracy and compute cost.",
    stack: ["Python", "Jupyter", "Pandas", "NumPy", "scikit-learn", "NLTK", "TF-IDF", "XGBoost"],
    technologies: ["Python", "scikit-learn", "NLTK", "Pandas", "NumPy", "Jupyter", "Machine Learning"],
    result: "Case study available",
    models: [
      { name: "Naive Bayes", accuracy: "Baseline Model" },
      { name: "Random Forest", accuracy: "Evaluated" },
      { name: "XGBoost", accuracy: "Evaluated" }
    ],
    learned: "NLP preprocessing, sklearn pipelines, reading classification metrics.",
    visualType: "pipeline",
    githubUrl: null,
    liveUrl: null,
    terminal: {
      title: "PIPELINE SPEC // NLTK + SCIKIT-LEARN",
      rightLabel: "JUPYTER NOTEBOOK",
      lines: [
        { type: "command", text: "$ python train_pipeline.py --dataset=reviews.csv" },
        { type: "menu", text: "[01 / INGEST] Raw reviews -> [02 / NLTK] Stemming -> [03 / TF-IDF] Vectorizer" },
        { type: "executing", text: "> Executing: ColumnTransformer.fit_transform(X_train)" },
        { type: "success", text: ">> Success: Built (1, 2)-gram TF-IDF feature matrix" },
        { type: "detail", text: ">> Comparing: Naive Bayes, Random Forest, XGBoost" }
      ],
      footerTags: ["SCIKIT-LEARN PIPELINE", "GROUND-TRUTH VALIDATION"]
    },
    faq: [
      {
        q: "How does the pipeline handle preprocessing?",
        a: "Raw text undergoes lowercase conversion, punctuation stripping, NLTK stopword pruning, and stem normalization before TF-IDF vectorization."
      },
      {
        q: "Why compare three separate algorithms?",
        a: "Naive Bayes provides a fast probabilistic baseline, while Random Forest and XGBoost evaluate non-linear feature interactions."
      }
    ]
  },

  {
    id: "credit-card-dashboard",
    title: "Credit Card Usage Dashboard",
    category: "Power BI / Data Analytics",
    year: "2025",
    role: "BI & Data Analyst",
    featured: true,
    outcome: "An interactive Power BI dashboard that turns raw card transactions into spending, limit and risk views.",
    why: "Spending trends and limit usage are hard to see in raw spreadsheets.",
    whatIDid: "Cleaned the source data, wrote custom measures, designed the layout with KPI cards, category breakdowns, expiry timeline slicers, credit limit distribution and dark-web exposure indicators, and published the report.",
    stack: ["Power BI", "Data Preparation", "Pandas", "DAX"],
    technologies: ["Power BI", "Data Analysis", "Python", "Pandas", "SQL"],
    result: "Interactive report available",
    learned: "Relational dimensional modeling, DAX measure creation, executive report hierarchy.",
    visualType: "dashboard",
    githubUrl: null,
    liveUrl: null,
    terminal: {
      title: "POWER BI // FINANCIAL TELEMETRY",
      rightLabel: "DAX ENGINE",
      lines: [
        { type: "command", text: "$ dax-studio evaluate --model=CreditCardModel.pbit" },
        { type: "menu", text: "[KPIs] Spend Velocity | Risk Exposure | Limit Utilization" },
        { type: "executing", text: "> Executing: CALCULATE([Total Spend], ALLEXCEPT('Cards', 'Category'))" },
        { type: "success", text: ">> Success: Star schema relationship matrix refreshed" },
        { type: "detail", text: ">> Telemetry: Slicers synced for Travel, Bills & Retail" }
      ],
      footerTags: ["ETL VIA PYTHON PANDAS", "INTERACTIVE CROSS-FILTER"]
    },
    faq: [
      {
        q: "What data processing was done before Power BI?",
        a: "Raw CSV records were cleaned in Python Pandas to standardize datetimes and normalize numeric transaction values."
      },
      {
        q: "What key metrics are highlighted?",
        a: "Total spend volume, credit limit utilization rates, category distributions (Travel, Bills, Retail), and anomaly risk exposure."
      }
    ]
  },

  {
    id: "smart-parking-system",
    title: "Smart Parking System",
    category: "IoT / Embedded",
    year: "2025",
    role: "Embedded Developer",
    featured: true,
    outcome: "A working hardware prototype that shows each parking bay as FREE or OCCUPIED in real time.",
    why: "Drivers lose time hunting for spots in crowded lots because nobody can see live vacancy.",
    whatIDid: "Wired ultrasonic and infrared sensors, wrote the C/C++ microcontroller logic that decides occupancy from distance thresholds, drove LED indicators, and tested bays live.",
    stack: ["Microcontroller", "Ultrasonic Sensors", "IR Sensors", "LEDs", "C/C++"],
    technologies: ["C", "C++", "IoT", "Embedded Systems", "Computer Architecture"],
    result: "Hardware prototype verified",
    learned: "Microcontroller IO pin programming, sensor debounce timing, hardware threshold calibration.",
    visualType: "schematic",
    githubUrl: null,
    liveUrl: null,
    terminal: {
      title: "CIRCUIT LOGIC // HC-SR04 & IR SENSOR",
      rightLabel: "EMBEDDED C++",
      lines: [
        { type: "command", text: "$ avr-gcc -Wall -Os -mmcu=atmega328p -o parking.hex main.cpp" },
        { type: "menu", text: "[BAY 01] Ultrasonic Echo | [BAY 02] IR Proximity Pair" },
        { type: "executing", text: "> Executing: read_sensor_distance(PIN_TRIGGER, PIN_ECHO)" },
        { type: "success", text: ">> Success: Distance < 35cm -> Trigger OCCUPIED (LED RED)" },
        { type: "detail", text: ">> Debounce: 150ms signal stabilization confirmed" }
      ],
      footerTags: ["REAL-TIME BAY SENSING", "HARDWARE THRESHOLD CALIBRATED"]
    },
    faq: [
      {
        q: "How is bay occupancy determined?",
        a: "Ultrasonic echo time calculates distance; readings below the bay threshold continuously flag the bay as OCCUPIED via red LED."
      },
      {
        q: "What hardware was used?",
        a: "Microcontroller board, HC-SR04 ultrasonic sensors, IR proximity pairs, and two-state status LEDs."
      }
    ]
  },

  {
    id: "smart-expense-tracker",
    title: "Smart Expense Tracker",
    category: "Web / PHP",
    year: "2024",
    role: "Full-Stack Developer",
    featured: false,
    outcome: "A responsive expense tracker for logging and categorizing daily spending with budget tracking.",
    why: "Personal spending is difficult to manage without simple categorical tracking and visual budget limits.",
    whatIDid: "Designed the responsive UI, wrote client-side JavaScript validation, and built the PHP backend for CRUD expense logging across Food, Travel, Bills, and Entertainment.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "SQL", "CRUD"],
    result: "Case study available",
    learned: "PHP relational database queries, asynchronous JavaScript validation, session state.",
    visualType: "code",
    githubUrl: null,
    liveUrl: null,
    terminal: {
      title: "EXPENSE LEDGER // DUAL-LAYER VALIDATION",
      rightLabel: "PHP + MYSQL",
      lines: [
        { type: "command", text: "$ php -S localhost:8000 -t public/" },
        { type: "menu", text: "[POST /api/expenses] Food | Commute | Bills | Entertainment" },
        { type: "executing", text: "> Executing: INSERT INTO expenses (category, amount, logged_at) VALUES (?, ?, NOW())" },
        { type: "success", text: ">> Success: Transaction committed, category budget evaluated" },
        { type: "detail", text: ">> Validation: Client-side JS sanitize & Server PDO bound" }
      ],
      footerTags: ["PERSISTENT SQL RECORDING", "RESPONSIVE CLIENT UI"]
    }
  },

  {
    id: "reminder-mobile-app",
    title: "Reminder Mobile App",
    category: "Android / Java",
    year: "2025",
    role: "Android Developer",
    featured: false,
    outcome: "A native Android task manager with Today, Urgent, All and Completed counters, quick entry, and local storage.",
    why: "Quick task capture with clear urgency grouping prevents missed deadlines on mobile devices.",
    whatIDid: "Wrote the XML layouts (activity_main.xml), implemented the Java activity lifecycle logic (MainActivity.java), and configured local persistence via SharedPreferences.",
    stack: ["Java", "Android SDK", "Android Studio", "XML", "SharedPreferences", "ConstraintLayout"],
    technologies: ["Java", "OOP", "Mobile Engineering", "XML"],
    result: "Case study available",
    learned: "Android activity lifecycle, ConstraintLayout responsive sizing, local key-value storage.",
    visualType: "code",
    githubUrl: null,
    liveUrl: null,
    terminal: {
      title: "ANDROID SDK // CONSTRAINT LAYOUT",
      rightLabel: "JAVA 17",
      lines: [
        { type: "command", text: "$ ./gradlew assembleDebug && adb install app-debug.apk" },
        { type: "menu", text: "[COUNTERS] Today: 3 | Urgent: 1 | Completed: 14" },
        { type: "executing", text: "> Executing: SharedPreferences.Editor.putStringSet(\"tasks\", taskSet).apply()" },
        { type: "success", text: ">> Success: Task reminder registered with AlarmManager" },
        { type: "detail", text: ">> Lifecycle: MainActivity state restored on orientation change" }
      ],
      footerTags: ["DATE & TIME PICKER DIALOG", "NATIVE ACTIVITY LIFECYCLE"]
    }
  },

  {
    id: "library-management-system",
    title: "Library Management System",
    category: "Python / OOP",
    year: "2024",
    role: "Python Developer",
    featured: false,
    outcome: "A console app for a small library: add, modify, delete, search, list, issue and return books, backed by CSV files.",
    why: "Small libraries need reliable book and member inventory tracking without heavyweight database servers.",
    whatIDid: "Designed the modular OOP classes (Book.py, Members.py), wrote file I/O operations against persistent CSV files, and built the terminal menu loop.",
    stack: ["Python 3", "OOP", "File I/O", "CSV"],
    technologies: ["Python", "OOP", "Data Structures"],
    result: "Case study available",
    learned: "Object-oriented program architecture, file stream error handling, modular Python packages.",
    visualType: "code",
    githubUrl: null,
    liveUrl: null,
    terminal: {
      title: "PYTHON OOP // TERMINAL SHELL",
      rightLabel: "CLI MENU",
      lines: [
        { type: "command", text: "$ python main.py" },
        { type: "menu", text: "[1] List Books | [2] Issue Book | [3] Return | [4] Add Book" },
        { type: "executing", text: "> Executing: Library.issue_book(book_id=\"B104\", member_id=\"M201\")" },
        { type: "success", text: ">> Success: Updated availability to False in memory catalog" },
        { type: "detail", text: ">> CSV sync: records.csv updated atomically via file I/O" }
      ],
      footerTags: ["MODULAR CLASS ARCHITECTURE", "PERSISTENT CSV STORAGE"]
    }
  }
];
