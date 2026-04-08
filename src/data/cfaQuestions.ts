export interface Question {
  id: number;
  question: string;
  answer: string;
}

export interface Unit {
  id: string;
  title: string;
  icon: string;
  color: string;
  questions: Question[];
}

export const units: Unit[] = [
  {
    id: "extra",
    title: "Basic Computer Concepts",
    icon: "💻",
    color: "from-blue-500 to-indigo-600",
    questions: [
      {
        id: 1,
        question: "What is a computer? Explain its function in brief.",
        answer: `A computer is an electronic machine that takes raw facts and figures, processes them, and gives back useful information. At its simplest level, you can think of it as a very fast calculator that can also store pictures, music, and documents. It works by following a set of instructions called a program. Without these instructions, a computer is just a box of metal and plastic that cannot do anything on its own.

The function of a computer follows a simple cycle called the IPO cycle, which stands for Input, Process, and Output. First, you give the computer "Input" using tools like a keyboard or a mouse. This could be typing a letter or clicking a button. Second, the computer does the "Process" part. This is where it thinks and calculates the data you gave it. Third, it provides "Output," which is the result you see on a monitor or hear through speakers. Finally, it has a "Storage" function. This allows the computer to keep your work so you can come back to it later. Because of these functions, computers help us work faster, communicate with friends, and find information instantly.`
      },
      {
        id: 2,
        question: "Explain different types of computers on the basis of size and working principle.",
        answer: `Computers are classified in two main ways. Based on size, there are four types. First are Supercomputers, which are the largest and fastest, used for complex tasks like weather forecasting. Second are Mainframe computers, which are large and used by big companies or banks to handle huge amounts of data. Third are Minicomputers, which are smaller than mainframes but more powerful than personal computers. Fourth are Microcomputers, which are the ones we use daily, like laptops, tablets, and desktop PCs.

Based on the working principle, computers are divided into three types. The first is the Analog computer. These work with continuous data like temperature, pressure, or speed. An old-fashioned speedometer in a car is a simple example. The second is the Digital computer. These are the most common today. They work with discrete data, specifically the binary digits 0 and 1. Everything they do is based on counting digits. The third is the Hybrid computer. These are a mix of both analog and digital types. They are often used in hospitals (like heart rate monitors) or in large factories where they need to measure physical changes and then display them as digital numbers.`
      },
      {
        id: 3,
        question: "What do you mean by generation of computer? Explain the features of five generation computer.",
        answer: `In the world of technology, a "generation" refers to a major change or improvement in the hardware used to build computers. As generations pass, computers have become smaller, cheaper, faster, and more powerful.

The first generation (1940-1956) used vacuum tubes. They were huge, took up whole rooms, and created a lot of heat. The second generation (1956-1963) replaced tubes with transistors. This made them smaller and more reliable. The third generation (1964-1971) used Integrated Circuits (ICs), which are tiny chips that hold many transistors. This made computers much faster and allowed for the use of keyboards and monitors. The fourth generation (1971-present) uses Microprocessors. This technology put thousands of circuits onto a single silicon chip, leading to the birth of the personal computer and the laptop. The fifth generation (today and the future) is based on Artificial Intelligence (AI). These computers are designed to think, learn, and recognize voices, just like smartphones and robots do today. Each generation has moved us closer to machines that can "understand" human needs better.`
      },
      {
        id: 4,
        question: "Write any five application of computer.",
        answer: `Computers are used almost everywhere in our modern lives. Here are five major applications:

First, in Education, computers are a vital tool for learning. Students use them to research topics, watch educational videos, and join online classes. Teachers use them to create lessons and keep track of grades. Second, in Business, computers help manage daily work. They are used for keeping accounts, sending emails, creating presentations, and managing records of employees and customers. Third, in Healthcare, computers are used by doctors to monitor patients and diagnose diseases. Machines like MRI or CT scanners are run by computers. They also help hospitals keep digital records of every patient's medical history. Fourth, in Banking, computers make it possible for us to withdraw money from ATMs and use mobile apps to transfer funds. Banks use them to keep millions of accounts safe and accurate. Finally, in Entertainment, computers allow us to watch movies, listen to music, and play video games. They are also used by artists to create animations and special effects in films. In all these areas, computers save time and reduce errors.`
      },
      {
        id: 5,
        question: "What do you mean by computer architecture? Draw diagram of computer architecture and explain its parts.",
        answer: `Computer architecture is the plan or the basic design that explains how a computer's parts are connected and how they work together. It is like the blueprint of a house. Instead of walls and doors, it shows how data moves through the system.

The main parts of computer architecture are:

1. Input Unit: This is how we give instructions. Examples are the keyboard and mouse.

2. Central Processing Unit (CPU): This is called the "brain" of the computer. It has three sub-parts:
   • Control Unit (CU): It acts like a traffic policeman, directing the flow of data.
   • Arithmetic Logic Unit (ALU): It does all the math (plus, minus) and logical choices (yes/no).
   • Memory Unit: It holds data temporarily while you work.

3. Output Unit: This shows the results. Examples are the monitor and printer.

4. Storage Unit: This is the hard drive or SSD where files are kept forever until you delete them.

[Diagram: Imagine a box titled CPU in the center. To the left is an arrow from "Input Unit" pointing to the CPU. Inside the CPU box are three small boxes: ALU, CU, and Memory. To the right of the CPU is an arrow pointing to "Output Unit." Below the CPU is a double-headed arrow connecting to "Storage."]`
      },
      {
        id: 6,
        question: "What is system bus? Explain different types of bus.",
        answer: `In a computer, a "bus" is not a vehicle for people, but a pathway for data. A system bus is a set of tiny wires or electronic tracks on the motherboard that connects the CPU to other parts like memory and input/output devices. Without a bus, the different parts of the computer could not talk to each other.

There are three main types of buses that make up the system bus:

1. Data Bus: This path carries the actual data (like the words you type or the pixels of a photo) back and forth between the CPU, memory, and other devices. It is bi-directional, meaning data can move in both directions.

2. Address Bus: When the CPU needs to find a specific piece of information, it needs to know where it is located. The address bus carries the location (address) of the data. This bus only moves in one direction (from the CPU to other parts).

3. Control Bus: This bus carries signals or "commands" from the Control Unit. It tells the other parts whether it wants to "read" data or "write" data. It ensures that everything happens in the right order and at the right time.`
      },
      {
        id: 7,
        question: "Write difference between primary and secondary memory.",
        answer: `Memory is where the computer stores data, but it is divided into two main categories: Primary and Secondary.

Primary memory is the computer's "main memory." It is very fast and sits very close to the CPU. The most common type is RAM (Random Access Memory). Primary memory is "volatile," which means it only holds data while the computer is turned on. If you turn off the computer without saving, you will lose what is in RAM. It is also more expensive and usually has a smaller storage capacity (like 8GB or 16GB).

Secondary memory is "external memory" used for permanent storage. Examples include Hard Disks (HDD), Solid State Drives (SSD), and USB sticks. This memory is "non-volatile," meaning it keeps your files even when the power is turned off. It is much slower than primary memory, but it is much cheaper and can hold a huge amount of data (like 1TB or 2TB). In short, primary memory is the computer's "active thinking space," while secondary memory is the "bookshelf" where files are stored for the future.`
      },
      {
        id: 8,
        question: "Explain the different components of CPU.",
        answer: `The Central Processing Unit (CPU) is often called the brain of the computer because it does all the heavy lifting and thinking. It is made of three important parts that work together:

1. Arithmetic Logic Unit (ALU): This part performs all the calculations. "Arithmetic" refers to math operations like addition, subtraction, multiplication, and division. "Logic" refers to comparison operations, such as checking if one number is greater than another or if two things are equal. Every time you do math or a computer makes a decision, the ALU is working.

2. Control Unit (CU): This part manages the whole system. It does not process data itself; instead, it tells the rest of the computer what to do. It fetches instructions from the memory, decodes them to understand what is needed, and sends signals to the ALU and other parts to execute the task. It is like the manager of a factory.

3. Registers/Memory Unit: These are tiny, lightning-fast storage areas inside the CPU. They hold small pieces of data that the CPU needs immediately. Using registers is much faster than going all the way to the computer's main RAM, allowing the CPU to work at high speeds.`
      },
      {
        id: 9,
        question: "Write and explain parts of motherboard.",
        answer: `The motherboard is the large green circuit board inside the computer. It is the "spine" that connects all the different components together so they can communicate. Here are the key parts found on a motherboard:

1. CPU Slot (Socket): This is where the processor (the brain) is plugged in. It is the most important spot on the board.

2. RAM Slots: These long slots hold the memory sticks. Most motherboards have two or four of these.

3. Power Connector: This is where the motherboard gets electricity from the power supply unit. It distributes power to all other parts.

4. CMOS Battery: This is a small, round battery. It keeps a tiny bit of power flowing so the computer can remember the time, date, and basic settings even when it is unplugged.

5. Expansion Slots (PCIe): These are used to add extra features to the computer, such as a high-end graphics card for gaming or a sound card.

6. SATA Ports: These are the connectors used to plug in hard drives and SSDs using cables.

7. Rear Panel (I/O Ports): These are the ports you see on the outside of the case, like USB ports, the HDMI port for the monitor, and the jack for the internet cable.`
      }
    ]
  },
  {
    id: "unit3",
    title: "Computer Software",
    icon: "⚙️",
    color: "from-violet-500 to-purple-600",
    questions: [
      { id: 1, question: "Define software and explain its importance in a computer system.", answer: `Software is a set of instructions or programs that tell a computer what to do. Without software, a computer is just an expensive paperweight made of metal and plastic. Hardware is the physical body of the computer, while software is the "mind" that makes it useful. Software is important because it acts as the bridge between the user and the hardware. When you click a button, it is the software that translates your click into an action the hardware can perform. There are two main types: System Software (like the Operating System) runs the computer itself, and Application Software (like Microsoft Word or Chrome) lets you do specific tasks. Every task, from typing a document to playing a game, requires software. It makes the hardware come alive.` },
      { id: 2, question: "Differentiate between system software and application software.", answer: `System software is designed to manage and control the computer hardware, providing a platform for application software to run. Examples include Windows, macOS, and Linux. It starts running as soon as the computer is turned on and keeps running until it is shut down. Application software, on the other hand, is designed for the end-user to perform specific tasks. Examples include Microsoft Word, Google Chrome, and Photoshop. You open it when you need it and close it when you are done. In short, system software manages the machine, while application software serves the user. System software is essential for the computer to function; application software is optional and depends on what the user wants to do.` },
      { id: 3, question: "Explain the major functions of an operating system.", answer: `An Operating System (OS) is the most important system software. It has five major functions. First, Process Management: the OS handles the running of programs, deciding which task gets the CPU's attention and for how long. Second, Memory Management: it keeps track of every memory location, allocating RAM to programs that need it and freeing it when they are done. Third, File Management: it organizes data into files and folders on the hard drive, allowing you to create, delete, and search for them. Fourth, Device Management: it communicates with hardware devices like printers and keyboards through "drivers." Fifth, Security: it protects data by managing user accounts and passwords, ensuring unauthorized people cannot access the system. Together, these functions make the OS the "manager" of the entire computer.` },
      { id: 4, question: "Describe the types of operating systems.", answer: `Operating systems come in several types based on how they handle tasks. A Batch OS collects jobs into groups and processes them one after another without user interaction. A Time-Sharing OS allows multiple users to use the computer at the same time by giving each a small time slice. A Real-Time OS is designed for tasks that need immediate results, like in medical equipment or air traffic control. A Distributed OS manages a group of separate computers and makes them work as one system. A Network OS manages data, users, and security on a network. Finally, a Mobile OS (like Android or iOS) is designed specifically for smartphones and tablets, optimized for touch screens and battery life. Each type is designed for a specific environment and need.` },
      { id: 5, question: "Explain the concept of utility software with examples.", answer: `Utility software is a type of system software designed to help maintain and optimize the computer. It performs small, specific tasks that keep the system running smoothly. Examples include: Antivirus Software (like Norton or Avast) that protects the computer from viruses and malware. Disk Cleanup tools that remove unnecessary files to free up space. Disk Defragmenter that reorganizes fragmented data on a hard drive so the computer can access files faster. File Compression tools (like WinRAR or 7-Zip) that reduce file sizes for easier sharing. Backup Software that creates copies of your data to protect against data loss. These utilities are like the "maintenance crew" for your computer, making sure everything runs efficiently.` },
      { id: 6, question: "Define computer virus and explain its types.", answer: `A computer virus is a malicious program that attaches itself to a legitimate file or program and spreads from one computer to another, often without the user's knowledge. Its goal is to damage, steal, or disrupt. Types of viruses include: Boot Sector Virus, which infects the startup area of the hard drive and activates when the computer turns on. File Infector Virus, which attaches to executable files (.exe) and spreads when the file is run. Macro Virus, which infects documents like Word or Excel files through their macro code. Polymorphic Virus, which changes its code each time it infects a new file, making it hard for antivirus software to detect. Worm, which is similar to a virus but can spread by itself over a network without needing a host file. Each type attacks differently, but all can cause serious harm.` },
      { id: 7, question: "Write short notes on antivirus software.", answer: `Antivirus software is a program designed to detect, prevent, and remove malicious software (malware) from a computer. It works by scanning files and comparing them against a database of known virus "signatures" (unique code patterns). If a match is found, the antivirus quarantines or deletes the infected file. Modern antivirus programs also use "heuristic analysis," which can detect new, unknown viruses by analyzing suspicious behavior. Key features include real-time scanning (checking files as they are opened), scheduled scans (checking the whole system periodically), and firewall integration. Popular examples are Norton, Kaspersky, McAfee, and the free Windows Defender. Antivirus software is essential for protecting personal data, preventing identity theft, and keeping the computer running smoothly.` },
      { id: 8, question: "Explain the role of programming languages in software development.", answer: `Programming languages are the tools that developers use to write instructions for a computer. Just as humans use English or Hindi to communicate, programmers use languages like Python, Java, or C++ to "talk" to a computer. Each language has its own syntax (grammar rules). Programming languages are classified into levels. Low-level languages (like Machine Language and Assembly) are close to the hardware and very fast but difficult for humans to write. High-level languages (like Python and Java) are closer to human language, making them easier to learn and use. The role of programming languages is to translate human ideas into a format the computer can execute. Without them, we could not create any software, websites, or apps.` },
      { id: 9, question: "Describe types of language translators.", answer: `A language translator is a program that converts code written in a programming language into machine language (0s and 1s) that the computer can understand. There are three main types. An Assembler converts Assembly language (low-level) into machine code. It works on a one-to-one basis, translating each instruction directly. A Compiler translates the entire high-level program into machine code at once before running it. Languages like C and C++ use compilers. The advantage is that the final program runs very fast. An Interpreter translates high-level code line by line, executing each line before moving to the next. Python and JavaScript use interpreters. The advantage is easier debugging since errors are shown immediately. Compilers are faster for execution, while interpreters are faster for development and testing.` },
      { id: 10, question: "Compare compiler and interpreter.", answer: `A Compiler and an Interpreter both translate high-level programming languages into machine code, but they work differently. A Compiler translates the entire source code into machine code at once, creating a separate executable file. If there are errors, it shows all of them after scanning the whole program. The resulting program runs very fast because it is already fully translated. Languages like C, C++, and Java use compilers. An Interpreter translates the source code line by line, executing each line immediately. If it finds an error, it stops right there and shows the error. This makes debugging easier but execution slower. Languages like Python and Ruby use interpreters. In summary: a compiler is like translating an entire book before reading, while an interpreter is like having a live translator who speaks each sentence as you go.` },
      { id: 11, question: "Explain different types of software with examples and their roles in computing.", answer: `Software is broadly divided into three categories. System Software manages the hardware and provides a platform for other software. The Operating System (e.g., Windows, Linux) is the primary example. Device Drivers help the OS communicate with hardware like printers. Application Software is designed for users to perform specific tasks. Productivity tools (MS Office), web browsers (Chrome), media players (VLC), and design tools (Photoshop) are all examples. Their role is to make the computer useful for everyday work. Utility Software sits between the two. It performs maintenance tasks like disk cleanup, antivirus scanning, and data backup. Its role is to keep the system healthy. Together, these three types work in layers: system software runs the machine, utility software maintains it, and application software serves the user's needs.` },
      { id: 12, question: "Discuss the major functions and types of operating systems in detail.", answer: `An Operating System (OS) performs five core functions: Process Management (running and scheduling programs), Memory Management (allocating and freeing RAM), File Management (organizing files and folders), Device Management (handling hardware through drivers), and Security (user authentication and access control). Types of OS include: Batch OS (processes jobs in groups), Time-Sharing OS (multiple users share the CPU), Real-Time OS (instant responses for critical systems like medical devices), Distributed OS (connects multiple computers to act as one), Network OS (manages shared resources on a network), and Mobile OS (optimized for smartphones, like Android/iOS). Each type serves a specific purpose. For example, a hospital uses a Real-Time OS for patient monitors, while a university lab uses a Time-Sharing OS so many students can work on the same server.` },
      { id: 13, question: "Explain utility software and security tools used for system maintenance.", answer: `Utility software and security tools are programs that keep a computer system clean, fast, and safe. Utility tools include Disk Cleanup (removes junk files), Disk Defragmenter (reorganizes data for faster access), File Compression (reduces file sizes using tools like WinRAR), and Backup Software (creates copies of data for protection). Security tools include Antivirus Software (detects and removes malware like viruses and worms), Firewall (monitors incoming and outgoing network traffic and blocks threats), Anti-Spyware (removes programs that secretly spy on your activity), and Encryption Tools (scramble data so only authorized users can read it). Together, these tools form a complete maintenance and protection system. Regular use of these utilities ensures the computer runs efficiently and that personal data remains safe from hackers and malware.` },
      { id: 14, question: "Describe computer viruses, their types, effects and preventive measures.", answer: `A computer virus is a malicious piece of code designed to spread and cause damage. Types include Boot Sector Virus (infects startup), File Infector (attaches to .exe files), Macro Virus (targets documents), Polymorphic Virus (changes its code to avoid detection), and Worms (spread over networks). The effects of viruses include slowing down the computer, corrupting or deleting files, stealing personal data (passwords, bank details), and even completely crashing the system. Preventive measures include: installing reputable antivirus software and keeping it updated; not clicking on unknown email links or attachments; downloading software only from trusted sources; keeping the OS updated with security patches; and regularly backing up important data. A combination of good software and careful user behavior is the best defense against viruses.` },
      { id: 15, question: "Explain programming languages and language translators with examples.", answer: `Programming languages are formal languages with specific rules used to create software. They are classified by level. Low-Level Languages are close to machine code: Machine Language (pure 0s and 1s) and Assembly Language (uses short codes like MOV, ADD). They are fast but hard to write. High-Level Languages are closer to English: Python ("print('Hello')"), Java, C++, and JavaScript. They are easier to learn but need translation. Language Translators convert these languages into machine code. An Assembler converts Assembly to machine code. A Compiler (used by C, Java) translates the entire program at once, creating a fast executable file. An Interpreter (used by Python, JavaScript) translates and runs code line by line, making it easier to test but slower to execute. Each translator serves a different purpose in the software development process.` }
    ]
  },
  {
    id: "unit4",
    title: "Database Management System",
    icon: "🗄️",
    color: "from-emerald-500 to-teal-600",
    questions: [
      { id: 1, question: "Define data, database and DBMS.", answer: `Data refers to raw, unprocessed facts and figures that have no meaning on their own. For example, "25" is just a number. But when we say "Temperature is 25°C," it becomes meaningful information. A Database is an organized collection of related data stored electronically so it can be easily accessed, managed, and updated. Think of it as a digital filing cabinet. A Database Management System (DBMS) is the software that allows users to create, manage, and interact with a database. Examples include MySQL, Oracle, and MongoDB. The DBMS acts as a middleman between the user and the database. Instead of manually sorting through files, you give commands to the DBMS, and it fetches or updates the data for you. It ensures data is stored consistently, securely, and without unnecessary duplication.` },
      { id: 2, question: "Explain the advantages of using DBMS over traditional file systems.", answer: `Traditional file systems store data in separate, unrelated files. This causes many problems that a DBMS solves. First, Data Redundancy is reduced: in a file system, the same data might be stored in many places, but a DBMS stores it in one place and shares it. Second, Data Consistency: since data is not duplicated, there are fewer errors and contradictions. Third, Data Security: a DBMS provides user authentication and access controls so only authorized people can see certain data. Fourth, Data Integrity: the DBMS enforces rules (constraints) to ensure data is accurate (e.g., age cannot be negative). Fifth, Easy Data Access: users can use a simple language called SQL to search and retrieve data quickly. Sixth, Backup and Recovery: a DBMS can automatically back up data and restore it after a crash. Overall, a DBMS is more organized, secure, and efficient than old file systems.` },
      { id: 3, question: "Describe the three-tier architecture of a database system.", answer: `The three-tier architecture separates a database system into three levels for better organization.

1. External Level (Presentation Layer): This is the top level that the user sees. It consists of the user interface, like a website or an app. Users interact with this layer to view data, but they don't see how the data is stored.

2. Conceptual Level (Logical Layer): This is the middle level. It describes "what" data is stored and the relationships between data. It defines the tables, columns, and rules of the database. It acts as a bridge between the user and the physical storage.

3. Internal Level (Physical Layer): This is the bottom level. It deals with "how" the data is actually stored on the hard drive. It manages the blocks of memory, file structures, and data compression.

By separating these levels, developers can change the physical storage without changing how the user sees the information.` },
      { id: 4, question: "Explain the types of database models.", answer: `A database model is a logical structure that tells us how data is organized and connected. There are several types:

Relational Model: This is the most popular model. Data is organized into tables with rows and columns. Tables are linked using unique keys. It is very flexible and easy to use.

Hierarchical Model: Data is organized in a tree-like structure with "parent" and "child" records. Each child can have only one parent. It is like a folder system on your computer.

Network Model: Similar to hierarchical but more complex. A "child" can have multiple "parents." It looks like a complex web of connected data.

Object-Oriented Model: Data is stored as "objects," similar to how data is handled in programming languages like Java or Python. Used for complex data like images or audio.

NoSQL Model: Used for "unstructured" data that doesn't fit into tables, such as social media posts or sensor data.` },
      { id: 5, question: "Write short notes on SQL and NoSQL databases.", answer: `SQL Databases (Structured Query Language) are traditional databases that use tables to store data. They are also called Relational Databases (RDBMS). They require a fixed "schema," which means you must define exactly what the data looks like before you save it. SQL databases are great for projects where data is very organized and relationships are important, like a banking system or an employee payroll system. Examples include MySQL and PostgreSQL.

NoSQL Databases (Not Only SQL) are modern databases designed for large amounts of flexible data. They do not use tables. Instead, they can store data as documents, graphs, or simple key-value pairs. They do not require a fixed structure, meaning you can change the types of data you store at any time. NoSQL is perfect for "Big Data" and real-time web apps like social media where millions of different types of posts are being made every second. Examples include MongoDB and Cassandra.` },
      { id: 6, question: "Explain the applications of database systems.", answer: `Database systems are used everywhere in our daily lives. Banking: Databases track millions of transactions, account balances, loans, and customer details. They ensure money isn't lost and balances are always accurate. Education: Schools and universities store student information, grades, attendance, and course schedules. E-commerce: Websites like Amazon store product details, prices, customer reviews, and order history. They also suggest products you might like. Social Media: Platforms like Instagram and Facebook store billions of profiles, photos, comments, and likes. Healthcare: Hospitals keep records of patient history, appointments, medications, and billing. Airlines: Databases manage flight schedules, ticket bookings, and passenger lists. When you book a seat, the database updates instantly so no one else can take it. Any organization that handles a large amount of information relies on a DBMS.` },
      { id: 7, question: "Define data warehousing and its importance.", answer: `Data Warehousing is the process of collecting data from many different sources and storing it in one central place. While a regular database handles daily tasks (like a single sale), a data warehouse stores historical data (all sales from the last ten years). It involves cleaning the data and organizing it so it can be analyzed.

The importance lies in business strategy. It allows managers to see the "big picture." For example, a retail company can look at five years of data to see which months have the highest sales. This helps them plan for the future. It provides a single "source of truth" so that everyone in the company is looking at the same information. Data warehouses are optimized for "Read-only" queries, meaning they are very fast at searching through millions of records to create reports. Without a data warehouse, a company would have its data scattered across different branches.` },
      { id: 8, question: "Explain the concept of data mining.", answer: `Data Mining is the process of searching through large sets of data to find patterns, trends, or hidden information. If a data warehouse is like a giant library of information, data mining is like the researcher who goes through the books to find a specific discovery.

Data mining uses mathematical formulas and computer algorithms to look for relationships. For example, a grocery store might notice that people who buy diapers often buy beer at the same time. Using this trend, they might place those items near each other to increase sales.

Data mining is used for:
1. Prediction: Guessing what will happen in the future based on the past.
2. Classification: Grouping customers into categories (e.g., "high-spenders" vs. "budget-shoppers").
3. Fraud Detection: Banks use it to spot unusual spending patterns that might mean a credit card was stolen.

It turns raw data into useful knowledge that helps businesses grow.` },
      { id: 9, question: "Define big data and its characteristics.", answer: `Big Data refers to datasets that are so huge, fast, and complex that traditional database software cannot handle them. Think of the amount of data generated by every Google search, every YouTube video upload, and every GPS signal sent every second.

Big Data is usually described by the 5 Vs:
1. Volume: The sheer amount of data. We are talking about terabytes and petabytes of information.
2. Velocity: The speed at which data is being created. Thousands of tweets are sent every second.
3. Variety: The different types of data—videos, voice recordings, emails, and PDFs.
4. Veracity: The accuracy or quality of the data. Large amounts of data can be messy or incorrect.
5. Value: Finding useful information in that massive pile of data to help a business.

Big Data allows companies to understand their customers better than ever before.` },
      { id: 10, question: "Differentiates between data warehouse and database.", answer: `While both store data, they are used for very different things.

A Database is designed for Live transactions (called OLTP). It records daily operations like a single bank deposit or an order at a restaurant. It is updated constantly by users. It stores current, detailed data and is usually small to medium in size. Its main goal is to be fast for writing and updating.

A Data Warehouse is designed for Analysis (called OLAP). It doesn't store live transactions; instead, it stores historical data collected from many different databases. It is used by managers to create reports and analyze trends. It is usually "Read-Only," meaning people don't go into a warehouse to change data; they go there to look at sales trends from last year. It is much larger than a standard database.

In simple terms: a database helps a business run, while a data warehouse helps a business plan.` },
      { id: 11, question: "Explain the architecture of DBMS with diagram.", answer: `The architecture of a DBMS is divided into various components that work together.

1. Users: At the top are the users, like administrators, programmers, or end-users. They interact using queries or applications.

2. Query Processor: In the middle is the "brain" of the DBMS. It includes the Query Optimizer (which finds the fastest way to get data) and the Execution Engine (which carries out the instructions). It takes your request and turns it into a language the computer understands.

3. Storage Manager: At the bottom, this component interacts directly with the physical storage (hard drive). It manages how data blocks are stored and retrieved.

4. Data Dictionary: A special area that stores metadata—information about the database itself, like the names of tables and what type of data each column holds.

[Diagram: Imagine Users at the top, connected by arrows to the Query Processor in the middle, which connects to the Storage Manager at the bottom, which connects to the Physical Database.]` },
      { id: 12, question: "Discuss the different database models such as hierarchical, network and relational models.", answer: `The three classic database models are:

Hierarchical Model: Data is structured like a family tree. There is one "root" node at the top, and it branches out into "children." Each child can have only one parent. It is simple and fast for specific queries but inflexible. Example: an organization chart where each employee reports to only one manager. IBM's IMS is a classic example.

Network Model: An extension of the hierarchical model where a child record can have multiple parent records. Data looks like a web or graph. It is more flexible but also more complex to manage. Example: a student can be enrolled in multiple courses, and each course has multiple students. This many-to-many relationship is handled naturally.

Relational Model: The most popular and widely used. Data is stored in simple tables (called "relations") with rows and columns. Tables are connected using "keys." It is very flexible, easy to understand, and uses SQL for queries. Examples include MySQL, PostgreSQL, and Oracle. It is the standard for modern databases.` },
      { id: 13, question: "Explain the concepts of SQL and NoSQL databases and their differences.", answer: `SQL databases are relational databases that store data in structured tables with rows and columns. They use SQL (Structured Query Language) for managing data. They require a predefined schema, meaning the structure must be set before data is entered. They are excellent for complex queries and transactions. Examples: MySQL, PostgreSQL, Oracle.

NoSQL databases are non-relational and designed for flexible, unstructured data. They come in four types: Document stores (MongoDB), Key-Value stores (Redis), Column-family stores (Cassandra), and Graph databases (Neo4j). They don't require a fixed schema.

Key differences: SQL is best for structured, relational data with complex joins; NoSQL is best for large volumes of unstructured or semi-structured data. SQL scales vertically (bigger server); NoSQL scales horizontally (more servers). SQL ensures ACID compliance (strong consistency); NoSQL often uses eventual consistency for better performance. SQL is ideal for banking and ERP systems; NoSQL is ideal for social media, IoT, and real-time apps.` },
      { id: 14, question: "Discuss the concept of data warehousing and its role in decision making.", answer: `Data warehousing is the process of collecting, cleaning, and storing large volumes of historical data from multiple sources into a single, centralized repository. Unlike a regular database that handles daily transactions, a data warehouse is designed specifically for analysis and reporting.

Its role in decision making is critical. It provides a "single source of truth" where all company data is consistent and unified. Managers and analysts use tools like OLAP (Online Analytical Processing) to query the warehouse and generate reports, dashboards, and visualizations. For example, a retail chain can analyze five years of sales data to identify seasonal trends and decide when to stock more inventory. A bank can analyze transaction patterns to set credit limits.

The ETL process (Extract, Transform, Load) is used to move data from various sources (sales, HR, marketing) into the warehouse. By enabling data-driven decisions rather than gut feelings, data warehousing helps organizations reduce costs, increase revenue, and gain a competitive advantage.` },
      { id: 15, question: "Explain the concept of data mining and big data with real life applications.", answer: `Data Mining is the process of analyzing large datasets to discover patterns, correlations, and useful insights. Big Data refers to extremely large and complex datasets that traditional tools cannot handle, characterized by the 5 Vs: Volume, Velocity, Variety, Veracity, and Value.

Real-life applications include:

Healthcare: Data mining analyzes patient records to predict disease outbreaks. Big data from wearable devices (like Fitbit) helps doctors monitor health in real time.

Retail: Amazon uses data mining to recommend products ("Customers who bought this also bought..."). Big data analytics tracks millions of transactions to optimize pricing.

Banking: Data mining detects fraud by identifying unusual transaction patterns. Big data processes millions of credit card swipes per second to flag suspicious activity instantly.

Social Media: Platforms like Facebook mine user data to target advertisements. Big data handles billions of posts, likes, and shares daily.

Transportation: Uber uses big data to calculate surge pricing and predict demand in real time.

Together, data mining provides the "brain" to find insights, and big data provides the "body" of information to analyze.` }
    ]
  },
  {
    id: "unit5",
    title: "Computer Network & Internet",
    icon: "🌐",
    color: "from-cyan-500 to-blue-600",
    questions: [
      { id: 1, question: "Define computer network and explain its advantages.", answer: `A computer network is a group of two or more computers that are connected to each other to share resources and information. The connection can be through wires (cables) or wireless (Wi-Fi). The main advantages are: Resource Sharing: devices like printers, scanners, and files can be shared among all connected computers. Communication: users can send emails, messages, and video calls instantly. Data Backup: important files can be stored on a central server, making backup easier. Cost-Effective: instead of buying a printer for each computer, one printer can serve the whole network. Remote Access: users can access files and applications from anywhere. Reliability: if one computer fails, others can still function. Networks have transformed how businesses and individuals work, making collaboration fast and efficient.` },
      { id: 2, question: "Differentiates between Internet and Intranet.", answer: `The Internet is a global, public network that connects billions of computers worldwide. Anyone with an internet connection can access it. It provides services like websites (WWW), email, social media, and online shopping. It is not owned by any single organization.

An Intranet is a private network that belongs to a specific organization, like a company or a school. Only authorized members (employees, students) can access it. It uses the same technology as the Internet (like web browsers and HTTP) but is restricted by firewalls and passwords. An intranet is used for sharing internal documents, company news, and collaboration tools.

Key differences: The Internet is public; the Intranet is private. The Internet is global; the Intranet is limited to one organization. The Internet is less secure; the Intranet is more secure because of restricted access. Think of the Internet as a public library and the Intranet as a private office filing system.` },
      { id: 3, question: "Explain different types of computer networks.", answer: `Computer networks are categorized by their size and geographic area:

PAN (Personal Area Network): The smallest network, covering a few meters. Example: connecting your phone to a Bluetooth headset.

LAN (Local Area Network): Covers a small area like a home, office, or school building. Computers are connected via cables or Wi-Fi. It is fast and privately owned.

MAN (Metropolitan Area Network): Covers a city or a large campus. It connects multiple LANs within a city. Example: a cable TV network covering a whole town.

WAN (Wide Area Network): Covers a very large area, like a country or the entire world. The Internet is the largest WAN. It connects LANs and MANs across great distances using telephone lines, satellites, or fiber optics.

VPN (Virtual Private Network): Creates a secure, encrypted "tunnel" over a public network (like the Internet) for private communication. Used by employees working from home.

Each type serves a different purpose based on the scale of communication needed.` },
      { id: 4, question: "Describe the common LAN topologies.", answer: `A topology is the layout or arrangement of how computers are connected in a network. Common LAN topologies include:

Star Topology: All computers are connected to a central device (hub or switch). If one computer fails, the rest are unaffected. However, if the central device fails, the whole network goes down. It is the most common topology used today.

Bus Topology: All computers are connected to a single main cable (the "bus"). Data travels along the cable. It is simple and cheap but if the main cable breaks, the entire network fails.

Ring Topology: Computers are connected in a circular loop. Data travels in one direction around the ring. Each computer receives data and passes it to the next. If one computer fails, it can disrupt the whole network.

Mesh Topology: Every computer is connected to every other computer. It is very reliable because if one link fails, data can take another path. However, it is expensive due to the large number of cables needed.

Hybrid Topology: A combination of two or more topologies, used in large, complex networks.` },
      { id: 5, question: "Explain types of transmission media.", answer: `Transmission media is the physical path through which data travels from one device to another. It is divided into two types:

Guided (Wired) Media:
1. Twisted Pair Cable: Two insulated copper wires twisted together. Used in telephone lines and Ethernet (LAN). Cheap but susceptible to interference.
2. Coaxial Cable: A central copper wire surrounded by insulation and a metal shield. Used for cable TV. Better quality than twisted pair.
3. Fiber Optic Cable: Uses thin glass or plastic fibers to transmit data as light pulses. It is the fastest, most reliable, and can carry data over long distances without loss. Used for high-speed internet.

Unguided (Wireless) Media:
1. Radio Waves: Used for Wi-Fi and Bluetooth. Covers short to medium distances.
2. Microwaves: Used for long-distance communication, like satellite links and mobile phone towers.
3. Infrared: Used for very short-range communication, like TV remote controls.

The choice of media depends on cost, speed, distance, and the environment.` },
      { id: 6, question: "Write short notes on network devices.", answer: `Network devices are hardware components that connect computers and manage data traffic in a network:

Hub: A basic device that connects multiple computers. It sends data to all connected devices, which is inefficient.

Switch: An intelligent hub. It sends data only to the specific device it is intended for, making the network faster and more efficient.

Router: Connects two or more different networks (e.g., your home network to the Internet). It directs data packets to their correct destination using IP addresses.

Modem: Converts digital data from a computer into analog signals for transmission over telephone lines, and vice versa. It connects you to your Internet Service Provider (ISP).

Bridge: Connects two separate LANs and filters traffic between them.

Gateway: Acts as a "translator" between two networks that use different protocols or architectures.

Access Point: A wireless device that allows Wi-Fi-enabled devices to connect to a wired network.

Each device plays a specific role in ensuring smooth and efficient communication.` },
      { id: 7, question: "Define data communication and transmission modes.", answer: `Data communication is the process of transferring data between two or more devices through some form of transmission medium, such as a wire. For successful communication, the sender and receiver must agree on rules (protocols) and have a path to talk.

Transmission mode refers to the direction of signal flow between two linked devices. There are three types:

1. Simplex Mode: Communication is unidirectional, like a one-way street. Only one device can send data, and the other can only receive. An example is a keyboard sending data to a monitor or a traditional radio broadcast.

2. Half-Duplex Mode: Each device can both send and receive, but not at the same time. When one is sending, the other must wait. A Walkie-Talkie is the best example.

3. Full-Duplex Mode: Both devices can send and receive data simultaneously. It is like a two-way street. A telephone conversation is a perfect example where both people can talk and listen at the same time. Full-duplex is the fastest and most efficient mode.` },
      { id: 8, question: "Explain the OSI reference model.", answer: `The OSI (Open Systems Interconnection) model was created by the International Organization for Standardization (ISO). It is a conceptual framework that explains how data moves from a software application on one computer to an application on another computer through a network.

The model is divided into seven layers:
1. Physical (Hardware/Cables)
2. Data Link (Framing/MAC addresses)
3. Network (Routing/IP addresses)
4. Transport (Delivery/End-to-end)
5. Session (Managing connections)
6. Presentation (Data formatting/Encryption)
7. Application (User interface like Browsers)

The main purpose of the OSI model is to help different manufacturers create hardware and software that can work together. For example, it ensures that a Dell laptop can talk to an Apple iPhone over a network. It also helps technicians troubleshoot problems by narrowing down which "layer" a problem is occurring in. While most of the modern internet uses the TCP/IP model, the OSI model is still the standard for teaching how networking works.` },
      { id: 9, question: "Define network protocol with examples.", answer: `A protocol is a set of rules. In computer networking, a network protocol is a set of formal rules that determine how data is transmitted and received between devices. Without these rules, computers would send signals that other computers wouldn't understand.

Common examples of protocols include:

1. HTTP (HyperText Transfer Protocol): Used for accessing websites. HTTPS is the secure, encrypted version.

2. IP (Internet Protocol): Responsible for addressing and routing data packets so they arrive at the correct destination.

3. TCP (Transmission Control Protocol): Works with IP to ensure data is delivered reliably and in the correct order.

4. FTP (File Transfer Protocol): Used specifically for moving files from one computer to another over a network.

5. SMTP (Simple Mail Transfer Protocol): The rulebook for sending emails.

Protocols handle things like error detection, data compression, and how to start and end a message. They are the "languages" of the digital world.` },
      { id: 10, question: "Explain WWW, URL and DNS.", answer: `The World Wide Web, URL, and DNS are the three pillars of how we use the Internet today.

WWW (World Wide Web): Often confused with the Internet, the WWW is actually a service that runs on the Internet. It is a massive collection of digital pages (websites) linked together by hyperlinks. You use a web browser like Chrome or Safari to view the WWW.

URL (Uniform Resource Locator): This is the specific address of a resource on the internet. Every image, video, and webpage has a unique URL. For example, "https://www.google.com" is a URL. It tells your browser exactly where to go.

DNS (Domain Name System): Computers communicate using numbers called IP addresses (like 142.250.190.46). However, humans find it hard to remember numbers. DNS acts like a "phonebook" for the internet. When you type "www.google.com," the DNS looks up that name and translates it into the IP address that the computer understands. This allows us to use easy-to-remember names instead of long strings of numbers.` },
      { id: 11, question: "Explain types of computer networks and their applications.", answer: `Networks are categorized by their geographic reach with various applications:

1. LAN (Local Area Network): Used in homes to share Wi-Fi or in offices to share files and printers. Application: private resource sharing in a small area.

2. MAN (Metropolitan Area Network): Used by city governments to connect departments or by cable companies to provide TV and internet to a town.

3. WAN (Wide Area Network): The Internet is the primary application. It allows businesses across the globe to communicate. Used for global communication, cloud storage, and international banking.

4. VPN (Virtual Private Network): A secure "tunnel" over a public network. Application: allows employees to safely access their office's private LAN while working from home.

5. SAN (Storage Area Network): Used by large data centers to connect servers to large data storage devices.

Every type of network exists to solve a specific problem, from connecting a mouse to a laptop (PAN) to connecting nations (WAN).` },
      { id: 12, question: "Discuss the OSI reference model and its seven layers with functions.", answer: `The OSI model divides network communication into seven layers:

1. Physical Layer: Deals with physical cables, connectors, and electrical signals (0s and 1s). It moves raw bits from one place to another.

2. Data Link Layer: Organizes bits into "frames" and handles physical addressing (MAC addresses). Detects errors from the physical layer.

3. Network Layer: Handles logical addressing (IP addresses). Decides the best path for data to travel (routing) to reach its destination.

4. Transport Layer: Breaks large data into smaller "segments." Ensures data arrives correctly and in the right order. TCP operates here.

5. Session Layer: Starts, manages, and ends the "session" or connection between two devices. It's like the operator during a phone call.

6. Presentation Layer: Acts as a translator. Formats data (e.g., JPEG, MP4) and handles encryption and decryption.

7. Application Layer: The only layer the user interacts with. Provides services to user software like web browsers (HTTP) and email clients.

By separating these tasks, the OSI model makes networking organized and easier to troubleshoot.` }
    ]
  },
  {
    id: "unit6",
    title: "Computer Security",
    icon: "🔒",
    color: "from-red-500 to-rose-600",
    questions: [
      { id: 1, question: "Define computer security and security threats.", answer: `Computer security (also called cybersecurity) is the practice of protecting computer systems, networks, and data from unauthorized access, damage, or theft. It involves using tools, policies, and practices to keep information safe.

Security threats are potential dangers that can harm a computer system. They are broadly classified into: Natural Threats (floods, earthquakes, fires that damage hardware), Human Threats (hackers who try to break into systems, or employees who accidentally delete data), and Software Threats (viruses, worms, trojans, and other malicious programs). Threats can also be Internal (from within the organization, like a disgruntled employee) or External (from outside, like a hacker on the internet). Understanding these threats is the first step toward building a strong defense. Organizations must assess which threats are most likely and put measures in place to prevent or minimize their impact.` },
      { id: 2, question: "Differentiated between security threats and security attacks.", answer: `A security threat is a potential danger that could exploit a weakness in a system. It is a possibility—something that "could" happen. For example, the existence of hackers on the internet is a threat to your online banking account.

A security attack is the actual action taken to exploit that weakness. It is an event—something that "has happened" or "is happening." For example, when a hacker actually breaks into the bank's system and steals data, that is an attack.

Threats are categorized as natural, human, or software-based. Attacks are categorized as Active Attacks (where the attacker modifies data, like injecting a virus or changing a bank balance) and Passive Attacks (where the attacker only observes and steals data without changing it, like eavesdropping on a private conversation). In summary, a threat is the potential for harm, while an attack is the realization of that potential. Security measures aim to prevent threats from becoming attacks.` },
      { id: 3, question: "Explain types of malicious software.", answer: `Malicious software, or "malware," is any program designed to harm, exploit, or damage a computer system. Key types include:

Virus: Attaches to a legitimate file and spreads when the file is opened. It can corrupt or delete data.

Worm: Similar to a virus but can spread by itself over a network without any user action. It replicates itself and can slow down entire networks.

Trojan Horse: Disguises itself as a useful program (like a free game) but secretly performs harmful actions like stealing passwords.

Ransomware: Locks the user's files with encryption and demands money (a "ransom") to unlock them. It has become one of the most dangerous threats.

Spyware: Secretly monitors user activity, collecting personal information like browsing habits and credit card numbers.

Adware: Displays unwanted advertisements on the user's screen.

Keylogger: Records every keystroke the user types, capturing passwords and sensitive information.

Each type has a unique method of attack, but all aim to cause harm or steal data.` },
      { id: 4, question: "Write short notes on cryptography.", answer: `Cryptography is the science of securing information by converting it into an unreadable format. The original message is called "plaintext," and the scrambled version is called "ciphertext." The process of converting plaintext to ciphertext is called "encryption," and converting it back is called "decryption." A "key" is used for both processes.

There are two main types: Symmetric Key Cryptography uses the same key for both encryption and decryption. It is fast but the key must be shared securely. Example: AES (Advanced Encryption Standard). Asymmetric Key Cryptography uses two different keys: a public key (shared with everyone) for encryption and a private key (kept secret) for decryption. Example: RSA. This is more secure because the private key is never shared.

Cryptography is used everywhere—in online banking (HTTPS), messaging apps (end-to-end encryption), and digital signatures. It is the backbone of digital security, ensuring that even if data is intercepted, it cannot be read by unauthorized people.` },
      { id: 5, question: "Define digital signature and its importance.", answer: `A digital signature is an electronic equivalent of a handwritten signature. It uses cryptography to verify the authenticity and integrity of a digital message or document. When a sender digitally signs a document, they use their private key to create a unique code attached to the document. The receiver uses the sender's public key to verify the signature.

Its importance lies in three areas: Authentication: it proves that the message truly came from the claimed sender, not an imposter. Integrity: it ensures that the document was not altered after it was signed. If even one character is changed, the signature becomes invalid. Non-repudiation: the sender cannot later deny sending the message because the signature is uniquely tied to their private key.

Digital signatures are widely used in legal contracts, financial transactions, email security, and government documents. They provide a high level of trust in the digital world, making online transactions as legally binding as a physical signature on paper.` },
      { id: 6, question: "Explain the function of firewall in network security.", answer: `A firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules. It acts as a barrier or a "gate" between a trusted internal network and an untrusted external network (like the Internet).

The main functions of a firewall are: Packet Filtering: it examines each data packet trying to enter or leave the network and allows or blocks it based on rules (like blocking traffic from certain IP addresses). Stateful Inspection: it tracks active connections and makes decisions based on the context of the traffic, not just individual packets. Proxy Service: it acts as an intermediary, receiving requests from the internal network and forwarding them to the internet, hiding the internal network's identity. Application-Level Gateway: it filters traffic at the application level, inspecting the content of specific applications like web browsers or email.

Firewalls can be hardware (a physical device) or software (a program on the computer). They are the first line of defense in any network security strategy.` },
      { id: 7, question: "Describe user authentication mechanisms.", answer: `User authentication is the process of verifying the identity of a person trying to access a system. It answers the question: "Are you really who you claim to be?" Authentication mechanisms are based on three factors:

1. Something you know: This is the most common method, involving passwords or PIN numbers.

2. Something you have: This involves a physical object, like a smartphone that receives a code via SMS, or a security USB key.

3. Something you are: This uses "Biometrics," such as your fingerprint, facial recognition, or iris scan.

Many systems now use Multi-Factor Authentication (MFA), which requires two or more of these factors. For example, when you log into your bank, you enter a password (something you know) and then enter a code sent to your phone (something you have). This is much safer because even if a hacker steals your password, they still cannot access your account without your physical phone. Authentication is vital for protecting sensitive information.` },
      { id: 8, question: "Explain the concept of intrusion detection systems (IDS).", answer: `An Intrusion Detection System (IDS) is a tool that monitors a network or a computer system for suspicious activity or policy violations. While a firewall acts like a "lock" on the door, an IDS acts like a "security camera" or a "burglar alarm" inside the house. It doesn't necessarily stop an attack, but it watches everything and sends an alert to the administrator if it sees something strange.

There are two main types of IDS. A Signature-based IDS looks for specific patterns of known threats, similar to how antivirus software looks for specific virus codes. An Anomaly-based IDS learns what "normal" behavior looks like on your network and flags anything that seems unusual—for example, if a user who usually only checks email suddenly tries to download the entire company database at 3:00 AM.

By detecting these activities early, an IDS allows security teams to respond quickly to a breach, minimizing the damage. It provides constant visibility into the health and safety of the network.` },
      { id: 9, question: "Define security policy in an organization.", answer: `A security policy is a formal document that outlines the rules, laws, and practices for how an organization protects its technology and information assets. It serves as a "rulebook" for employees and management. Instead of just saying "be safe," a security policy provides specific instructions on what is allowed and what is not. For example, it might state how often passwords must be changed, which websites are blocked, and how to handle sensitive customer data.

The goal of a security policy is to ensure consistency. It makes sure everyone in the company follows the same security standards. A good policy covers several areas: Acceptable Use (how to use company computers), Access Control (who can see which data), and Incident Response (what to do if a hack happens). A security policy is important because it provides a legal and professional framework for security. If an employee breaks the rules, the policy provides a basis for discipline. It also helps the organization meet legal requirements for data protection.` },
      { id: 10, question: "Explain the importance of security awareness.", answer: `Security awareness means educating employees and users about the risks of cyber threats and how to avoid them. Technology alone cannot protect an organization—people are often the weakest link. Most successful cyberattacks happen because someone clicked a phishing link, used a weak password, or shared sensitive information carelessly.

Security awareness programs teach people to: recognize phishing emails (fake messages designed to steal information), create strong passwords and never share them, avoid plugging unknown USB drives into company computers, report suspicious activity immediately, and understand the company's security policies.

The importance is clear: a well-trained employee can stop an attack before it starts. For example, if an employee receives an email asking for their password, awareness training helps them recognize it as a scam and report it instead of responding. Studies show that organizations with regular security awareness programs experience significantly fewer security incidents. In essence, security awareness turns every employee from a potential vulnerability into an active line of defense.` },
      { id: 11, question: "Explain various types of cyber security threats and attacks with examples.", answer: `Cybersecurity threats and attacks come in many forms:

Phishing: Fake emails or websites that trick users into revealing passwords or credit card numbers. Example: an email pretending to be from your bank asking you to "verify your account."

Malware: Malicious software including viruses, worms, trojans, and ransomware. Example: the WannaCry ransomware attack that locked computers worldwide in 2017.

Denial of Service (DoS): Flooding a website with so much traffic that it crashes and real users can't access it. A DDoS uses thousands of computers.

Man-in-the-Middle (MitM): An attacker secretly intercepts communication between two parties. Example: intercepting data on public Wi-Fi.

SQL Injection: Attacker inserts malicious code into a website's database query to steal or manipulate data.

Social Engineering: Manipulating people psychologically to reveal confidential information. Example: calling an employee pretending to be IT support.

Password Attack: Using brute force (trying every combination) or dictionary attacks to guess passwords.

Understanding these threats helps organizations build layered defenses.` },
      { id: 12, question: "Discuss malicious software including viruses, worms, and trojans.", answer: `Malicious software (malware) is designed to damage or exploit computer systems.

Viruses are programs that attach themselves to legitimate files. They need human action to spread (like opening an infected email attachment). Once activated, they can corrupt files, slow down the system, or delete data. They can spread via USB drives, emails, or downloads.

Worms are standalone programs that replicate themselves and spread across networks without any human intervention. They exploit network vulnerabilities to move from computer to computer. Worms can consume bandwidth and crash networks. The famous "ILOVEYOU" worm in 2000 spread via email and caused billions in damage.

Trojans disguise themselves as legitimate software. Unlike viruses, they don't replicate themselves. Instead, they create "backdoors" in the system, allowing hackers to gain remote access. For example, a free game download might secretly install a trojan that steals your banking information.

Prevention includes using updated antivirus software, avoiding unknown downloads, keeping the OS patched, and being cautious with email attachments.` },
      { id: 13, question: "Explain cryptography and digital signatures for secure communication.", answer: `Cryptography secures communication by converting readable data (plaintext) into scrambled data (ciphertext) using algorithms and keys.

Symmetric Encryption uses one key for both encryption and decryption. It's fast but requires secure key sharing. Example: AES.

Asymmetric Encryption uses two keys: a public key (for encryption) and a private key (for decryption). It's more secure because the private key is never shared. Example: RSA.

Digital Signatures combine cryptography with authentication. When you send a document, you "sign" it using your private key, creating a unique digital fingerprint (hash). The receiver uses your public key to verify the signature. This ensures: Authentication (the message is from you), Integrity (the message wasn't changed), and Non-repudiation (you can't deny sending it).

In practice, when you visit a website with HTTPS, cryptography encrypts your data so no one can read it in transit. When you sign a PDF digitally, the digital signature ensures it hasn't been tampered with. Together, these technologies form the foundation of trust in digital communication.` },
      { id: 14, question: "Describe firewall, authentication methods and intrusion detection systems.", answer: `These three tools form a layered security defense:

Firewall: Acts as a gatekeeper between a private network and the internet. It filters all data trying to enter or leave the network, blocking suspicious traffic based on pre-set rules, like stopping connections from known dangerous sources or blocking certain file sharing.

Authentication Methods: Once someone is at the "gate," authentication checks their identity. Methods include: passwords (something you know), security tokens or phone codes (something you have), and biometrics like fingerprints (something you are). Multi-Factor Authentication (MFA) combines two or more methods for stronger security.

Intrusion Detection System (IDS): If an attacker gets past the firewall and authentication, the IDS acts as the internal alarm. It watches behavior inside the network. If it sees someone trying to access files they shouldn't, it alerts the security team. Signature-based IDS matches known attack patterns; Anomaly-based IDS detects unusual behavior.

Together, these tools provide a "defense-in-depth" strategy where one layer protects what the other might miss.` },
      { id: 15, question: "Discuss the importance of security policies and security awareness programs.", answer: `Technology alone cannot secure an organization; people and rules are just as important.

A Security Policy is a written document that provides the "rules of the game." It tells employees exactly what they can and cannot do, such as "Do not use your work laptop for personal shopping" or "All sensitive files must be encrypted." Without a policy, security is unorganized, and employees won't know how to protect company information. It also helps the company follow legal rules regarding privacy.

However, a policy is just a piece of paper unless people understand it. This is where Security Awareness Programs come in. These are training sessions that teach employees about the latest digital dangers. Most successful hacks happen because an employee clicked a bad link or used a weak password. Awareness programs turn employees from a "security risk" into a "security asset." They learn to spot phishing attempts and report suspicious activity.

By combining a strong Policy (the rules) with high Awareness (the education), an organization creates a "culture of security" where everyone takes responsibility for protecting data.` }
    ]
  },
  {
    id: "unit7",
    title: "Contemporary Technology",
    icon: "🚀",
    color: "from-amber-500 to-orange-600",
    questions: [
      { id: 1, question: "Define Artificial Intelligence (AI) and explain its applications.", answer: `Artificial Intelligence (AI) is the branch of computer science that aims to create machines capable of performing tasks that normally require human intelligence. This includes learning, reasoning, problem-solving, understanding language, and recognizing images.

Applications of AI include: Virtual Assistants like Siri, Alexa, and Google Assistant that understand voice commands and perform tasks. Self-Driving Cars that use AI to navigate roads, detect obstacles, and make driving decisions. Healthcare where AI analyzes medical images (X-rays, MRIs) to detect diseases like cancer with high accuracy. Customer Service using AI chatbots that answer customer questions 24/7 on websites. Recommendation Systems where Netflix, Spotify, and Amazon use AI to suggest content based on your preferences. Fraud Detection where banks use AI to analyze transactions and flag suspicious activity in real time.

AI is transforming every industry by automating repetitive tasks, improving accuracy, and enabling machines to handle complex decisions that were once only possible for humans.` },
      { id: 2, question: "Explain the basic concept of Machine Learning.", answer: `Machine Learning (ML) is a subset of Artificial Intelligence that gives computers the ability to learn from data without being explicitly programmed for every task. Instead of writing specific rules, you feed the computer lots of examples, and it finds patterns on its own.

There are three main types of Machine Learning: Supervised Learning: the computer is trained using labeled data (data where the answer is already known). For example, showing it thousands of pictures labeled "cat" or "dog" until it can identify them on its own. Unsupervised Learning: the computer is given data without labels and must find patterns by itself. For example, grouping customers by their shopping behavior. Reinforcement Learning: the computer learns by trial and error, receiving rewards for correct actions and penalties for wrong ones. This is how game-playing AI (like AlphaGo) is trained.

Machine Learning powers many everyday technologies like email spam filters, voice recognition, and product recommendations. It improves over time as it processes more data, becoming increasingly accurate.` },
      { id: 3, question: "Write short notes on Neural Networks.", answer: `A Neural Network is a type of Machine Learning model inspired by the structure of the human brain. Just as our brain is made up of billions of interconnected nerve cells (neurons), an artificial neural network is made up of layers of interconnected digital "nodes" or "neurons."

A basic neural network has three layers: Input Layer: receives the raw data (e.g., pixels of an image). Hidden Layers: these are the "thinking" layers where the data is processed. There can be one or many hidden layers. The more hidden layers, the "deeper" the network (hence the term "Deep Learning"). Output Layer: provides the final result (e.g., "This image is a cat").

Each connection between nodes has a "weight." During training, the network adjusts these weights to improve its accuracy. Neural Networks are used for complex tasks like image recognition (facial recognition on phones), natural language processing (understanding human speech), self-driving cars, and medical diagnosis. They are the most powerful tool in modern AI.` },
      { id: 4, question: "Explain the concept of Blockchain technology.", answer: `Blockchain is a decentralized, distributed digital ledger that records transactions across many computers. Imagine a notebook (ledger) where every transaction is written down. Instead of one person keeping this notebook, thousands of people around the world each have an identical copy.

Key features: Decentralization: no single person or company controls the data. It is managed by a network of computers (called "nodes"). Transparency: every participant can see every transaction. Immutability: once a transaction is recorded in a "block" and added to the "chain," it cannot be changed or deleted. Security: each block contains a unique code (called a "hash") and the hash of the previous block. Changing one block would require changing every block after it across thousands of computers, which is practically impossible.

Blockchain was originally created for Bitcoin but is now used in supply chain management, healthcare records, voting systems, and smart contracts. It builds trust without needing a middleman like a bank or government.` },
      { id: 5, question: "Define Bitcoin and its working principle.", answer: `Bitcoin is the first and most well-known cryptocurrency—a type of digital money that exists only on the internet. It was created in 2009 by a person (or group) using the name "Satoshi Nakamoto." Unlike regular money (like dollars or rupees), Bitcoin is not controlled by any government or bank. It is decentralized.

The working principle of Bitcoin is based on Blockchain technology. When you send Bitcoin to someone, the transaction is broadcast to a network of thousands of computers worldwide. These computers (called "miners") verify the transaction by solving complex mathematical puzzles. Once verified, the transaction is grouped with others into a "block" and added to the permanent chain of records (the blockchain).

Mining also creates new Bitcoins as a reward for the miners' work. There is a fixed limit of 21 million Bitcoins that can ever exist, making it scarce like gold. Bitcoin transactions are pseudonymous (linked to a digital address, not a name), fast, and have low fees compared to international bank transfers.` },
      { id: 6, question: "Explain the concept of Internet of Things (IoT).", answer: `The Internet of Things (IoT) refers to a network of physical objects ("things") that are embedded with sensors, software, and connectivity, allowing them to collect and exchange data over the Internet. In simple terms, IoT makes everyday objects "smart."

Examples include: Smart Home devices like thermostats (Nest) that learn your preferred temperature, smart lights you can control from your phone, and voice-activated assistants (Alexa). Wearable Devices like fitness trackers (Fitbit) that monitor your heart rate, steps, and sleep. Smart Agriculture where sensors in the soil measure moisture levels and automatically water crops when needed. Smart Cities where connected traffic lights adjust their timing based on real-time traffic data to reduce congestion. Industrial IoT where factory machines are monitored remotely to predict when they need maintenance.

The key idea is that these devices collect data from the physical world, send it to the cloud for processing, and then take intelligent actions based on the results. IoT is connecting the physical and digital worlds.` },
      { id: 7, question: "Define Cloud Computing and its service models.", answer: `Cloud Computing is a technology that allows you to access and use computer resources—like storage, servers, databases, and software—over the Internet instead of on your own physical computer. Instead of buying and maintaining expensive hardware, you "rent" it from a cloud provider and pay only for what you use.

The three main service models are:

1. SaaS (Software as a Service): You use an application over the internet without installing it. Examples: Gmail, Netflix, Microsoft 365. You don't worry about updates or maintenance.

2. PaaS (Platform as a Service): Provides a platform for developers to build and deploy applications without managing the underlying hardware. Examples: Google App Engine, Heroku. Developers focus on coding while the provider handles servers and storage.

3. IaaS (Infrastructure as a Service): Rents the fundamental computing resources like virtual servers and storage. Examples: Amazon Web Services (AWS), Microsoft Azure, Google Cloud. Companies use this to build their entire IT infrastructure online.

Cloud computing offers flexibility, scalability, cost savings, and accessibility from anywhere in the world.` },
      { id: 8, question: "Write short notes on Virtual Reality (VR).", answer: `Virtual Reality (VR) is a technology that completely shuts out the real world and replaces it with a computer-generated environment. To experience VR, a user must wear a special headset that covers their eyes. This headset shows a 3D world that moves as the user moves their head. Because you cannot see the actual room you are standing in, your brain is tricked into thinking you are actually "inside" the digital world.

VR is most famous for video gaming, where players feel like they are inside the game. However, it has many other uses. In education, students can take a "virtual field trip" to the moon or the bottom of the ocean. In medicine, surgeons use VR to practice difficult surgeries before performing them on real patients. It is also used in pilot training through flight simulators. Real estate agents use VR to give virtual house tours. The main goal of VR is "immersion"—making the user feel like they have stepped into a completely different reality. Key hardware includes Oculus Quest, HTC Vive, and PlayStation VR.` },
      { id: 9, question: "Write short notes on Augmented Reality (AR).", answer: `Augmented Reality (AR) is different from Virtual Reality because it does not hide the real world. Instead, it "adds" digital elements to what you see in real life. Usually, AR is experienced through a smartphone camera or special glasses. You can see the actual room you are standing in, but digital objects are placed on top of your view on the screen.

A very famous example of AR is the game "Pokémon GO," where players see digital monsters appearing on their neighborhood streets through their phones. Another example is "IKEA Place," an app that lets you see how a piece of furniture would look in your actual living room before you buy it. AR is also used in navigation apps that show arrows on the street through your camera. In education, AR can make textbooks come alive by showing 3D models when you point your phone at a page. In healthcare, surgeons can overlay digital information on a patient's body during surgery. Unlike VR, which takes you away from reality, AR aims to enhance your real-world experience with helpful digital information.` },
      { id: 10, question: "Explain the impact of emerging technologies on modern society.", answer: `Emerging technologies like AI, Blockchain, and IoT are changing how we live, work, and communicate. One of the biggest impacts is efficiency. Tasks that used to take hours, like analyzing financial data or translating documents, can now be done in seconds by AI. This saves time and money for businesses.

Another impact is connectivity. With the Internet of Things (IoT), our homes and cities are becoming more responsive to our needs, making life more convenient.

However, these changes also bring challenges. Automation (using AI and robots) may lead to job losses in certain industries like manufacturing or data entry. There are concerns about privacy, since so many devices collect personal data that could be misused. Furthermore, digital technologies can create a "digital divide," where people without internet access are left behind.

In healthcare, technology saves lives through better diagnostics. In education, it provides access to learning for remote communities. Overall, while technology makes lives easier and more exciting, society must work hard to ensure it is used safely and fairly for everyone.` },
      { id: 11, question: "Explain Artificial Intelligence and Machine Learning with practical applications.", answer: `Artificial Intelligence (AI) is the broad concept of machines acting smart, while Machine Learning (ML) is the specific method used to teach those machines. Think of AI as the "Goal" (creating a smart machine) and Machine Learning as the "Instruction" (showing it many examples so it learns).

Practical applications include:

Email Filtering: The AI's goal is to keep your inbox clean. The ML part studies millions of emails to recognize spam patterns.

Facial Recognition: AI allows a phone to recognize a human face. The ML part is trained on millions of different faces so it can identify yours even with glasses or a hat.

Online Shopping: When Amazon suggests "Customers who bought this also bought...", it uses ML to predict your preferences based on millions of users' behaviors.

Healthcare: AI systems analyze thousands of X-ray images to detect diseases. ML improves accuracy over time as it sees more data.

Language Translation: Google Translate uses ML to improve translations by learning from millions of translated documents.

These technologies make systems personalized and efficient across every industry.` },
      { id: 12, question: "Discuss the working principle and applications of Blockchain technology.", answer: `The working principle of Blockchain is based on three things: a Distributed Ledger, Consensus, and Cryptography.

1. Distributed Ledger: Instead of one central company keeping records, the records are spread across thousands of computers.

2. Consensus: Before a new transaction is added, the computers in the network must agree (consensus) that it is valid.

3. Cryptography: Each block of data is locked with a digital "key" (hash). Each block also contains the key of the previous block, creating a secure chain.

Applications beyond Bitcoin include: Supply Chain Management where supermarkets trace products back to their source farm in seconds. Real Estate for storing land titles that cannot be forged or lost. Smart Contracts which are digital agreements that automatically execute when certain conditions are met, removing the need for expensive intermediaries. Healthcare for securing patient medical records. Voting Systems for creating tamper-proof digital voting. Intellectual Property for protecting artists' and creators' rights by proving ownership on an immutable ledger.` },
      { id: 13, question: "Explain the concept and architecture of IoT systems.", answer: `The architecture of an Internet of Things (IoT) system generally consists of four main layers:

1. The Device Layer (Things): These are the physical objects, like a smart bulb or a sensor on a farm. They collect data from the environment (like temperature or motion).

2. The Network Layer (Connectivity): The device sends the collected data to the internet using Wi-Fi, Bluetooth, or cellular data (like 5G).

3. The Processing Layer: Once the data reaches the "cloud," it is analyzed. For example, if a moisture sensor says the soil is dry, the computer decides the plants need water.

4. The Application Layer: This is where the user interacts with the system. You might get a notification on your phone saying, "Your plants have been watered," or you might use an app to turn your house lights off.

This structure allows simple objects to become part of a global digital network. It connects the physical world to the digital world, allowing for "smart" automation in homes (smart thermostats), factories (predictive maintenance), and cities (intelligent traffic management).` },
      { id: 14, question: "Describe cloud computing models, advantages, and applications.", answer: `Cloud computing uses the internet to deliver computing resources. The three main models are SaaS (using apps like Gmail), PaaS (platforms for developers like Heroku), and IaaS (renting virtual servers like AWS).

Advantages: Cost-Effectiveness—you don't buy expensive servers; you "pay for what you use." Accessibility—reach your files from any device anywhere in the world. Scalability—if a business grows, they can instantly get more cloud space without buying new hardware. Automatic Updates—the provider handles software updates and security patches. Disaster Recovery—data is backed up in multiple locations.

Applications include: Streaming services like Spotify where music is stored in the cloud. Data Backup services like iCloud or Google Drive. Online collaboration tools like Google Docs where multiple people edit a document simultaneously. E-commerce platforms that scale during holiday sales. Healthcare for storing and sharing patient records securely across hospitals. Education through online learning platforms like Coursera. Cloud computing has made powerful technology accessible to individuals and small businesses that could never afford their own data centers.` },
      { id: 15, question: "Compare Virtual Reality and Augmented Reality with examples.", answer: `Virtual Reality (VR) and Augmented Reality (AR) are both immersive technologies, but they work in fundamentally different ways.

VR completely replaces the real world with a digital environment. You wear a headset (like Oculus Quest) that blocks your view of the real room and puts you inside a computer-generated world. You feel fully "immersed" in the digital space. Examples: VR gaming (Beat Saber), virtual tours of real estate, flight simulators for pilot training, and therapy for treating phobias.

AR adds digital elements on top of the real world. You see your actual surroundings but with digital objects overlaid, usually through a smartphone screen or AR glasses. Examples: Pokémon GO (digital creatures in your neighborhood), IKEA Place (placing virtual furniture in your room), Snapchat filters (adding digital effects to your face), and Google Maps AR Navigation (arrows shown on the real street).

Key differences: VR is fully immersive; AR is partially immersive. VR needs a headset; AR usually works with a phone. VR isolates you from reality; AR enhances reality. Both are used in education, healthcare, gaming, and business.` }
    ]
  }
];
