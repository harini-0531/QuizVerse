
const quizLibrary = [
    {
        domain: "Programming",
        icon: "bi-code-slash",
        color: "violet",
        topics: [
            {
                name: "Java",
                level: "Easy",
                icon: "bi-cup-hot",
                questions: [
                    { question: "Which keyword is used to create a class in Java?", options: ["function", "class", "define", "struct"], answer: 1 },
                    { question: "Which method is the entry point of a Java application?", options: ["start()", "run()", "main()", "init()"], answer: 2 },
                    { question: "Which data type stores true or false values?", options: ["int", "String", "boolean", "char"], answer: 2 },
                    { question: "Which keyword creates an object in Java?", options: ["new", "this", "static", "void"], answer: 0 },
                    { question: "Which company originally developed Java?", options: ["Microsoft", "Sun Microsystems", "Google", "IBM"], answer: 1 }
                ]
            },
            {
                name: "Python",
                level: "Easy",
                icon: "bi-terminal",
                questions: [
                    { question: "Which symbol is used for comments in Python?", options: ["//", "#", "/*", "<!--"], answer: 1 },
                    { question: "Which function displays output in Python?", options: ["echo()", "display()", "print()", "write()"], answer: 2 },
                    { question: "Which data type stores a sequence of characters?", options: ["int", "str", "bool", "float"], answer: 1 },
                    { question: "Which keyword defines a function in Python?", options: ["function", "func", "define", "def"], answer: 3 },
                    { question: "Which collection stores key-value pairs?", options: ["List", "Tuple", "Dictionary", "Set"], answer: 2 }
                ]
            },
            {
                name: "C Programming",
                level: "Medium",
                icon: "bi-file-code",
                questions: [
                    { question: "Who developed the C programming language?", options: ["James Gosling", "Dennis Ritchie", "Guido van Rossum", "Bjarne Stroustrup"], answer: 1 },
                    { question: "Which function is used to display output in C?", options: ["print()", "cout", "printf()", "display()"], answer: 2 },
                    { question: "Which header file is commonly used for printf()?", options: ["stdlib.h", "string.h", "stdio.h", "math.h"], answer: 2 },
                    { question: "Which symbol ends most statements in C?", options: [".", ":", ";", ","], answer: 2 },
                    { question: "Which data type stores whole numbers?", options: ["float", "int", "char", "double"], answer: 1 }
                ]
            },
            {
                name: "C++",
                level: "Hard",
                icon: "bi-braces",
                questions: [
                    { question: "C++ was developed by whom?", options: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Linus Torvalds"], answer: 1 },
                    { question: "Which feature allows the same function name with different parameters?", options: ["Inheritance", "Encapsulation", "Function overloading", "Abstraction"], answer: 2 },
                    { question: "Which operator is used with cout?", options: ["<<", ">>", "&&", "=="], answer: 0 },
                    { question: "Which keyword is used to define a class?", options: ["object", "class", "structonly", "create"], answer: 1 },
                    { question: "Which concept allows one class to acquire another class's properties?", options: ["Polymorphism", "Inheritance", "Compilation", "Looping"], answer: 1 }
                ]
            }
        ]
    },
    {
        domain: "Web Development",
        icon: "bi-globe",
        color: "blue",
        topics: [
            {
                name: "HTML",
                level: "Easy",
                icon: "bi-filetype-html",
                questions: [
                    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Management Language", "Home Tool Markup Language"], answer: 0 },
                    { question: "Which tag creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
                    { question: "Which tag is used for the largest heading?", options: ["<h6>", "<head>", "<h1>", "<heading>"], answer: 2 },
                    { question: "Which attribute provides alternative text for an image?", options: ["src", "title", "alt", "href"], answer: 2 },
                    { question: "Which tag creates an unordered list?", options: ["<ol>", "<ul>", "<li>", "<list>"], answer: 1 }
                ]
            },
            {
                name: "CSS",
                level: "Easy",
                icon: "bi-filetype-css",
                questions: [
                    { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style Sheets"], answer: 1 },
                    { question: "Which property changes text color?", options: ["font-color", "text-color", "color", "background"], answer: 2 },
                    { question: "Which symbol selects an element by ID?", options: [".", "#", "*", "&"], answer: 1 },
                    { question: "Which property controls the space inside an element's border?", options: ["margin", "padding", "outline", "gap"], answer: 1 },
                    { question: "Which CSS layout system is designed for one-dimensional layouts?", options: ["Grid", "Float", "Flexbox", "Position"], answer: 2 }
                ]
            },
            {
                name: "JavaScript",
                level: "Medium",
                icon: "bi-filetype-js",
                questions: [
                    { question: "Which keyword declares a block-scoped variable that can be reassigned?", options: ["const", "let", "static", "define"], answer: 1 },
                    { question: "Which method selects an element by its ID?", options: ["getElementById()", "queryAll()", "getClass()", "selectId()"], answer: 0 },
                    { question: "Which operator checks both value and type equality?", options: ["=", "==", "===", "!="], answer: 2 },
                    { question: "Which method adds an item to the end of an array?", options: ["pop()", "shift()", "push()", "unshift()"], answer: 2 },
                    { question: "Which keyword declares a constant?", options: ["let", "var", "const", "fixed"], answer: 2 }
                ]
            },
            {
                name: "React",
                level: "Hard",
                icon: "bi-atom",
                questions: [
                    { question: "What is React primarily used for?", options: ["Database management", "Building user interfaces", "Server hosting", "Operating systems"], answer: 1 },
                    { question: "Who developed React?", options: ["Google", "Microsoft", "Meta", "Amazon"], answer: 2 },
                    { question: "What is JSX?", options: ["A database", "A JavaScript syntax extension", "A CSS framework", "A server"], answer: 1 },
                    { question: "Which hook manages state in a functional component?", options: ["useEffect", "useState", "useRef", "useMemo"], answer: 1 },
                    { question: "What is a React component?", options: ["A reusable UI building block", "A database table", "A programming language", "A browser"], answer: 0 }
                ]
            }
        ]
    },
    {
        domain: "Database",
        icon: "bi-database",
        color: "green",
        topics: [
            {
                name: "SQL",
                level: "Easy",
                icon: "bi-database",
                questions: [
                    { question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Standard Quick Language"], answer: 0 },
                    { question: "Which command retrieves data from a table?", options: ["GET", "OPEN", "SELECT", "FETCHALL"], answer: 2 },
                    { question: "Which command inserts new records?", options: ["ADD", "INSERT", "UPDATE", "CREATE"], answer: 1 },
                    { question: "Which clause filters records?", options: ["ORDER BY", "GROUP BY", "WHERE", "SELECT"], answer: 2 },
                    { question: "Which key uniquely identifies each row?", options: ["Foreign key", "Primary key", "Duplicate key", "Default key"], answer: 1 }
                ]
            },
            {
                name: "MySQL",
                level: "Medium",
                icon: "bi-server",
                questions: [
                    { question: "What type of software is MySQL?", options: ["Operating system", "Relational database management system", "Web browser", "Text editor"], answer: 1 },
                    { question: "Which language is used to query MySQL?", options: ["HTML", "CSS", "SQL", "XML"], answer: 2 },
                    { question: "Which command creates a database?", options: ["MAKE DATABASE", "NEW DATABASE", "CREATE DATABASE", "ADD DATABASE"], answer: 2 },
                    { question: "Which command modifies existing records?", options: ["CHANGE", "UPDATE", "ALTER", "MODIFY ROW"], answer: 1 },
                    { question: "Which clause sorts query results?", options: ["SORT", "ORDER BY", "ARRANGE", "GROUP"], answer: 1 }
                ]
            },
            {
                name: "MongoDB",
                level: "Hard",
                icon: "bi-collection",
                questions: [
                    { question: "What type of database is MongoDB?", options: ["Relational", "Document-oriented NoSQL", "Graph-only", "Spreadsheet"], answer: 1 },
                    { question: "What format do MongoDB documents resemble?", options: ["HTML", "JSON", "CSS", "CSV"], answer: 1 },
                    { question: "What is a group of documents called in MongoDB?", options: ["Table", "Collection", "Row", "Sheet"], answer: 1 },
                    { question: "Which method inserts one document?", options: ["insertOne()", "addRow()", "createTable()", "putRecord()"], answer: 0 },
                    { question: "Which field is commonly used as a unique document identifier?", options: ["name", "idNumber", "_id", "keyValue"], answer: 2 }
                ]
            }
        ]
    },
    {
        domain: "Computer Science",
        icon: "bi-cpu",
        color: "orange",
        topics: [
            {
                name: "Data Structures",
                level: "Medium",
                icon: "bi-diagram-3",
                questions: [
                    { question: "Which data structure follows LIFO?", options: ["Queue", "Stack", "Array", "Linked List"], answer: 1 },
                    { question: "Which data structure follows FIFO?", options: ["Stack", "Tree", "Queue", "Graph"], answer: 2 },
                    { question: "Which data structure stores elements in indexed positions?", options: ["Array", "Graph", "Tree", "Stack only"], answer: 0 },
                    { question: "Which data structure consists of nodes connected by links?", options: ["Array", "Linked List", "Integer", "String"], answer: 1 },
                    { question: "Which structure has parent-child relationships?", options: ["Queue", "Stack", "Tree", "Array"], answer: 2 }
                ]
            },
            {
                name: "Operating Systems",
                level: "Hard",
                icon: "bi-pc-display",
                questions: [
                    { question: "What is the main role of an operating system?", options: ["Design websites", "Manage computer resources", "Create databases", "Edit images"], answer: 1 },
                    { question: "Which of these is an operating system?", options: ["MySQL", "Linux", "HTML", "React"], answer: 1 },
                    { question: "What is a process?", options: ["A program in execution", "A storage device", "A programming language", "A network cable"], answer: 0 },
                    { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Primary Utility", "Central Program User", "Control Processing Utility"], answer: 0 },
                    { question: "Which memory is generally volatile?", options: ["ROM", "Hard disk", "RAM", "SSD"], answer: 2 }
                ]
            },
            {
                name: "Computer Networks",
                level: "Medium",
                icon: "bi-router",
                questions: [
                    { question: "What does LAN stand for?", options: ["Large Area Network", "Local Area Network", "Long Access Network", "Linked Application Network"], answer: 1 },
                    { question: "Which protocol is commonly used to access web pages securely?", options: ["FTP", "HTTP", "HTTPS", "SMTP"], answer: 2 },
                    { question: "What does IP stand for?", options: ["Internet Protocol", "Internal Program", "Information Process", "Internet Provider"], answer: 0 },
                    { question: "Which device forwards data between different networks?", options: ["Keyboard", "Router", "Monitor", "Printer"], answer: 1 },
                    { question: "Which protocol is commonly used to send email?", options: ["SMTP", "HTTP", "FTP", "DHCP"], answer: 0 }
                ]
            }
        ]
    }
];
