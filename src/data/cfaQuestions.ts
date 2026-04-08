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
        answer: `Definition:
• A computer is an electronic machine that accepts raw data, processes it according to a set of instructions (program), and produces useful output (information).
• Without software/programs, a computer cannot perform any task on its own.

Functions of a Computer (IPO Cycle):
• Input — User provides data through devices like keyboard, mouse, scanner, or microphone.
• Processing — The CPU (Central Processing Unit) performs calculations and logical operations on the input data.
• Output — The processed result is displayed through output devices like monitor, printer, or speakers.
• Storage — The computer saves data and results for future use in memory devices like hard disk, SSD, or USB drive.

Key Points:
• Computers work on binary system (0s and 1s).
• They can perform millions of calculations per second.
• They help us in communication, education, business, entertainment, and research.
• Computers are accurate, fast, and can store huge amounts of data.`
      },
      {
        id: 2,
        question: "Explain different types of computers on the basis of size and working principle.",
        answer: `A) Types Based on Size:

1. Supercomputers:
   • Largest and most powerful computers.
   • Used for complex scientific calculations like weather forecasting, nuclear research, and space exploration.
   • Example: IBM Summit, Param Siddhi (India).

2. Mainframe Computers:
   • Very large and expensive.
   • Used by big organizations like banks, airlines, and government agencies.
   • Can handle millions of users and transactions simultaneously.

3. Minicomputers:
   • Medium-sized, smaller than mainframes.
   • Used in universities and mid-size businesses.
   • Can support multiple users at once.

4. Microcomputers (Personal Computers):
   • Smallest and most common.
   • Includes desktops, laptops, tablets, and smartphones.
   • Designed for individual use.

B) Types Based on Working Principle:

1. Analog Computers:
   • Work with continuous data (temperature, pressure, speed).
   • Example: Speedometer, thermometer.

2. Digital Computers:
   • Work with discrete data using binary digits (0 and 1).
   • Most common type used today.
   • Example: Laptops, desktops, smartphones.

3. Hybrid Computers:
   • Combination of analog and digital.
   • Used in hospitals (heart rate monitors) and factories.
   • Measure physical data (analog) and display results digitally.`
      },
      {
        id: 3,
        question: "What do you mean by generation of computer? Explain the features of five generation computer.",
        answer: `Definition:
• A "generation" of computers refers to a significant change or improvement in the technology used to build computers.
• Each generation brought smaller, faster, cheaper, and more powerful machines.

Five Generations:

1. First Generation (1940–1956):
   • Technology Used: Vacuum Tubes.
   • Size: Very large, filled entire rooms.
   • Speed: Very slow compared to today.
   • Heat: Generated enormous heat.
   • Language: Machine language (0s and 1s).
   • Example: ENIAC, UNIVAC.

2. Second Generation (1956–1963):
   • Technology Used: Transistors (replaced vacuum tubes).
   • Size: Smaller and more reliable.
   • Speed: Faster than first generation.
   • Language: Assembly language introduced.
   • Example: IBM 1401, IBM 7094.

3. Third Generation (1964–1971):
   • Technology Used: Integrated Circuits (ICs) — many transistors on a single chip.
   • Size: Much smaller and more efficient.
   • Input/Output: Keyboards and monitors introduced.
   • Language: High-level languages like FORTRAN, COBOL.
   • Example: IBM 360, PDP-8.

4. Fourth Generation (1971–Present):
   • Technology Used: Microprocessors (thousands of ICs on one chip).
   • Size: Very small — personal computers, laptops became possible.
   • Speed: Extremely fast.
   • Features: GUI (Graphical User Interface), internet, multimedia.
   • Example: Intel processors, Apple Macintosh.

5. Fifth Generation (Present & Future):
   • Technology Used: Artificial Intelligence (AI).
   • Features: Voice recognition, learning ability, natural language processing.
   • Goal: Computers that can think, learn, and make decisions like humans.
   • Example: Robots, Siri, Alexa, self-driving cars.`
      },
      {
        id: 4,
        question: "Write any five application of computer.",
        answer: `Five Major Applications of Computer:

1. Education:
   • Students use computers for online classes, research, and e-learning.
   • Teachers create digital lessons, presentations, and grade sheets.
   • Platforms like Google Classroom and Zoom enable remote learning.

2. Business:
   • Used for accounting, payroll, email communication, and inventory management.
   • Businesses create reports, presentations, and manage customer databases.
   • E-commerce platforms like Amazon run entirely on computers.

3. Healthcare:
   • Doctors use computers for diagnosis (CT scan, MRI, X-ray machines).
   • Hospitals maintain Electronic Health Records (EHR) of patients.
   • AI-powered tools help detect diseases like cancer early.

4. Banking:
   • ATMs allow 24/7 cash withdrawal.
   • Online banking and mobile apps for fund transfer, bill payment.
   • Banks use computers to manage millions of accounts securely.

5. Entertainment:
   • Used for watching movies, streaming music (Spotify, Netflix).
   • Video games are developed and played on computers.
   • Film industry uses computers for animation, VFX, and editing.`
      },
      {
        id: 5,
        question: "What do you mean by computer architecture? Draw diagram of computer architecture and explain its parts.",
        answer: `Definition:
• Computer architecture is the blueprint or design that describes how different parts of a computer are organized and how they work together.
• It defines the structure, behavior, and interaction of hardware components.

Main Parts of Computer Architecture:

1. Input Unit:
   • Accepts data and instructions from the user.
   • Converts human-readable data into machine-readable format.
   • Examples: Keyboard, Mouse, Scanner, Microphone.

2. Central Processing Unit (CPU) — "Brain of Computer":
   The CPU has three sub-parts:

   a) Control Unit (CU):
      • Directs and controls all operations of the computer.
      • Fetches instructions from memory, decodes them, and sends signals to execute.
      • Acts like a "traffic controller."

   b) Arithmetic Logic Unit (ALU):
      • Performs all mathematical operations (addition, subtraction, multiplication, division).
      • Performs logical operations (comparisons like greater than, less than, equal to).

   c) Memory Unit (Registers):
      • Temporary storage inside the CPU.
      • Holds data and instructions currently being processed.
      • Very fast but small in size.

3. Output Unit:
   • Displays or presents the processed results to the user.
   • Examples: Monitor, Printer, Speaker, Projector.

4. Storage Unit:
   • Stores data permanently for future use.
   • Examples: Hard Disk (HDD), Solid State Drive (SSD), USB Drive.

Diagram:
   [Input Unit] → [CPU (CU + ALU + Memory)] → [Output Unit]
                          ↕
                    [Storage Unit]`
      },
      {
        id: 6,
        question: "What is system bus? Explain different types of bus.",
        answer: `Definition:
• A system bus is a set of electronic pathways (wires/tracks) on the motherboard that connects the CPU to other components like memory and I/O devices.
• It acts as the "highway" for data transfer inside the computer.

Three Types of System Bus:

1. Data Bus:
   • Carries the actual data between CPU, memory, and I/O devices.
   • It is bi-directional — data flows in both directions (to and from CPU).
   • The width of data bus (8-bit, 16-bit, 32-bit, 64-bit) determines how much data can be transferred at once.
   • Wider data bus = faster data transfer.

2. Address Bus:
   • Carries the memory address (location) where data needs to be read from or written to.
   • It is uni-directional — signals flow only from CPU to memory/devices.
   • The width of address bus determines how much memory the CPU can access.
   • Example: A 32-bit address bus can access 2³² = 4 GB of memory.

3. Control Bus:
   • Carries control signals and commands from the Control Unit.
   • Tells other components what operation to perform (read, write, interrupt).
   • It is bi-directional.
   • Signals include: Memory Read, Memory Write, I/O Read, I/O Write, Interrupt, Clock.

Key Points:
• All three buses together form the System Bus.
• The system bus determines the overall speed and performance of the computer.
• Modern computers use high-speed buses like PCIe for faster communication.`
      },
      {
        id: 7,
        question: "Write difference between primary and secondary memory.",
        answer: `Differences Between Primary and Secondary Memory:

1. Definition:
   • Primary Memory — Main memory directly accessed by the CPU during processing.
   • Secondary Memory — External storage used for permanent data storage.

2. Speed:
   • Primary Memory — Very fast (nanoseconds access time).
   • Secondary Memory — Slower compared to primary memory.

3. Volatility:
   • Primary Memory — Volatile (RAM loses data when power is off). Exception: ROM is non-volatile.
   • Secondary Memory — Non-volatile (data is retained even without power).

4. Capacity:
   • Primary Memory — Smaller capacity (typically 4GB to 64GB).
   • Secondary Memory — Much larger capacity (500GB to several TB).

5. Cost:
   • Primary Memory — More expensive per GB.
   • Secondary Memory — Cheaper per GB.

6. Location:
   • Primary Memory — Located inside the CPU or on the motherboard.
   • Secondary Memory — External or internal storage devices.

7. Examples:
   • Primary Memory — RAM (Random Access Memory), ROM (Read Only Memory), Cache.
   • Secondary Memory — Hard Disk (HDD), SSD, USB Drive, CD/DVD, Memory Card.

8. Purpose:
   • Primary Memory — Holds data and instructions currently being used by the CPU.
   • Secondary Memory — Stores data permanently for future access (files, software, OS).

9. Access by CPU:
   • Primary Memory — Directly accessed by CPU.
   • Secondary Memory — Cannot be directly accessed; data must first be loaded into primary memory.`
      },
      {
        id: 8,
        question: "Explain the different components of CPU.",
        answer: `The CPU (Central Processing Unit) — "Brain of the Computer":
• The CPU is the most important part of a computer.
• It performs all processing, calculations, and decision-making.

Three Main Components:

1. Arithmetic Logic Unit (ALU):
   • Performs all arithmetic operations:
     - Addition (+)
     - Subtraction (−)
     - Multiplication (×)
     - Division (÷)
   • Performs all logical operations:
     - Comparison (greater than, less than, equal to)
     - AND, OR, NOT operations
   • Every calculation done by the computer passes through the ALU.

2. Control Unit (CU):
   • Acts as the "manager" or "director" of the computer.
   • It does NOT process data itself.
   • Functions:
     - Fetches instructions from memory.
     - Decodes the instructions to understand what action is needed.
     - Sends control signals to other components to execute the task.
     - Coordinates the timing and sequence of all operations.
   • It ensures all parts of the computer work in harmony.

3. Registers (Memory Unit inside CPU):
   • Very small, very fast temporary storage areas inside the CPU.
   • Hold data, instructions, and addresses that the CPU needs immediately.
   • Types of registers:
     - Accumulator (ACC): Stores results of ALU operations.
     - Program Counter (PC): Holds the address of the next instruction.
     - Instruction Register (IR): Holds the current instruction being executed.
     - Memory Address Register (MAR): Holds the address of data in memory.
     - Memory Data Register (MDR): Holds the data fetched from memory.
   • Registers are the fastest form of computer storage.

Additional Component:
4. Cache Memory:
   • Small, high-speed memory between CPU and RAM.
   • Stores frequently used data for quick access.
   • Reduces the time CPU spends waiting for data from RAM.
   • Levels: L1 (fastest, smallest), L2, L3 (larger, slightly slower).`
      },
      {
        id: 9,
        question: "Write and explain parts of motherboard.",
        answer: `Definition:
• The motherboard is the main circuit board of the computer.
• It connects all hardware components and allows them to communicate.
• Also called the "backbone" or "spine" of the computer.

Key Parts of the Motherboard:

1. CPU Socket:
   • The slot where the processor (CPU) is installed.
   • Different sockets support different CPUs (e.g., LGA 1200 for Intel, AM4 for AMD).

2. RAM Slots (DIMM Slots):
   • Long slots where RAM sticks are inserted.
   • Most motherboards have 2 to 4 RAM slots.
   • Support different types: DDR3, DDR4, DDR5.

3. Chipset:
   • Controls communication between CPU, RAM, storage, and peripherals.
   • Two parts: Northbridge (handles fast components like RAM) and Southbridge (handles slower ones like USB, audio).

4. BIOS/UEFI Chip:
   • Contains the Basic Input/Output System.
   • First program that runs when the computer starts.
   • Checks all hardware and loads the operating system.

5. CMOS Battery:
   • Small round battery on the motherboard.
   • Powers the BIOS settings and system clock when computer is off.
   • Keeps date, time, and boot settings saved.

6. Power Connector (ATX):
   • 24-pin connector that receives power from the Power Supply Unit (PSU).
   • Distributes electricity to all components on the board.

7. Expansion Slots (PCIe):
   • Used to add extra cards like:
     - Graphics Card (GPU) for gaming/video.
     - Sound Card for better audio.
     - Network Card for internet.
   • PCIe x16 is the most common for GPUs.

8. SATA Ports:
   • Connect storage devices (Hard Disk, SSD, DVD drive) to the motherboard.
   • SATA III provides up to 6 Gbps speed.

9. M.2 Slot:
   • A newer, faster slot for NVMe SSD drives.
   • Much faster than SATA (up to 7000 MB/s).

10. I/O Ports (Rear Panel):
    • USB ports (2.0, 3.0, Type-C) for peripherals.
    • HDMI/DisplayPort for monitor.
    • Ethernet (RJ-45) port for internet cable.
    • Audio jacks for speakers/headphones.

11. Fan Headers:
    • Connectors for CPU fan and case fans.
    • Provide power and speed control for cooling.`
      }
    ]
  },
  {
    id: "unit3",
    title: "Computer Software",
    icon: "⚙️",
    color: "from-violet-500 to-purple-600",
    questions: [
      {
        id: 1,
        question: "Define software and explain its importance in a computer system.",
        answer: `Definition:
• Software is a set of instructions, programs, and data that tells the computer hardware what to do and how to do it.
• It is the non-physical part of the computer (you cannot touch it).

Types of Software:
• System Software — Manages the hardware (e.g., Operating System like Windows, Linux).
• Application Software — Helps users do specific tasks (e.g., MS Word, Chrome, Photoshop).

Importance of Software:
• Bridge Between User and Hardware — Software translates user commands into actions the hardware can perform.
• Makes Hardware Useful — Without software, a computer is just a box of circuits that cannot do anything.
• Enables Multitasking — OS allows running multiple programs at the same time.
• Data Processing — Software processes raw data into meaningful information.
• Communication — Email, chat, and video call applications are all software.
• Automation — Software automates repetitive tasks, saving time and reducing errors.
• Security — Antivirus and firewall software protect the system from threats.

Key Point:
• Hardware is the "body" of the computer; software is the "mind" that makes it work.`
      },
      {
        id: 2,
        question: "Differentiate between system software and application software.",
        answer: `Differences Between System Software and Application Software:

1. Definition:
   • System Software — Programs that manage and control computer hardware and provide a platform for applications.
   • Application Software — Programs designed for end-users to perform specific tasks.

2. Purpose:
   • System Software — Runs the computer system itself.
   • Application Software — Helps users complete their work.

3. When It Runs:
   • System Software — Starts automatically when the computer is turned on.
   • Application Software — Started manually by the user when needed.

4. User Interaction:
   • System Software — Works mostly in the background; users rarely interact directly.
   • Application Software — Users interact with it directly.

5. Dependency:
   • System Software — Can run without application software.
   • Application Software — Cannot run without system software (needs the OS).

6. Examples:
   • System Software — Windows, macOS, Linux, Device Drivers, BIOS.
   • Application Software — MS Word, Google Chrome, Photoshop, VLC, WhatsApp.

7. Necessity:
   • System Software — Essential for the computer to function.
   • Application Software — Optional, depends on user needs.

8. Development:
   • System Software — Written in low-level languages (C, Assembly).
   • Application Software — Written in high-level languages (Java, Python, C#).`
      },
      {
        id: 3,
        question: "Explain the major functions of an operating system.",
        answer: `Definition:
• An Operating System (OS) is the most important system software that manages all hardware and software resources.

Five Major Functions:

1. Process Management:
   • Handles the creation, scheduling, and termination of processes (running programs).
   • Decides which process gets CPU time and for how long.
   • Manages multitasking — running multiple programs simultaneously.

2. Memory Management:
   • Keeps track of every memory location (used or free).
   • Allocates RAM to programs when they start.
   • Frees up memory when programs close.
   • Ensures one program does not interfere with another's memory space.

3. File Management:
   • Organizes data into files and folders on the storage device.
   • Allows users to create, rename, copy, move, and delete files.
   • Manages file permissions (who can read, write, or execute).
   • Handles file systems like NTFS, FAT32, ext4.

4. Device Management:
   • Communicates with hardware devices through device drivers.
   • Manages input/output devices (keyboard, mouse, printer, scanner).
   • Allocates and deallocates devices to processes.
   • Handles plug-and-play detection of new devices.

5. Security & Access Control:
   • Manages user accounts with usernames and passwords.
   • Controls who can access which files and resources.
   • Provides firewall and encryption features.
   • Protects against unauthorized access and malware.

Additional Functions:
• User Interface — Provides GUI (Graphical User Interface) or CLI (Command Line Interface).
• Networking — Manages network connections and data sharing.
• Error Handling — Detects and reports hardware/software errors.`
      },
      {
        id: 4,
        question: "Describe the types of operating systems.",
        answer: `Types of Operating Systems:

1. Batch Operating System:
   • Collects similar jobs into batches and processes them one after another.
   • No direct user interaction during processing.
   • Example: Early IBM systems for payroll processing.

2. Time-Sharing Operating System:
   • Allows multiple users to use the computer at the same time.
   • CPU gives each user a small time slice (milliseconds).
   • Users feel they have the computer to themselves.
   • Example: UNIX, Multics.

3. Real-Time Operating System (RTOS):
   • Processes data and gives results instantly (no delay allowed).
   • Used in critical systems where timing is essential.
   • Types: Hard Real-Time (strict deadlines) and Soft Real-Time (flexible deadlines).
   • Example: Air traffic control, medical monitoring systems, missile guidance.

4. Distributed Operating System:
   • Manages a group of separate computers connected by a network.
   • Makes them work together as a single system.
   • Users can access resources from any connected machine.
   • Example: Google's distributed systems, LOCUS.

5. Network Operating System:
   • Manages resources on a network (shared files, printers, security).
   • Provides centralized management of users and data.
   • Example: Windows Server, Novell NetWare.

6. Mobile Operating System:
   • Designed specifically for smartphones and tablets.
   • Optimized for touch screens, battery life, and mobile apps.
   • Example: Android, iOS, HarmonyOS.

7. Embedded Operating System:
   • Built into devices with limited resources (not general-purpose computers).
   • Example: Smart TVs, washing machines, car infotainment systems.`
      },
      {
        id: 5,
        question: "Explain the concept of utility software with examples.",
        answer: `Definition:
• Utility software is a type of system software that helps maintain, optimize, and protect the computer system.
• It performs small, specific tasks that keep the system healthy and efficient.

Examples of Utility Software:

1. Antivirus Software:
   • Detects, prevents, and removes viruses and malware.
   • Scans files and monitors system activity in real-time.
   • Examples: Norton, Kaspersky, Avast, Windows Defender.

2. Disk Cleanup:
   • Removes unnecessary files (temporary files, cache, recycle bin items).
   • Frees up storage space on the hard drive.
   • Example: Windows Disk Cleanup tool.

3. Disk Defragmenter:
   • Reorganizes fragmented files on a hard drive.
   • Places related data together so the drive can read files faster.
   • Not needed for SSDs (only for HDDs).

4. File Compression Tools:
   • Reduces the size of files for easier sharing and storage.
   • Compresses large files into ZIP or RAR format.
   • Examples: WinRAR, 7-Zip, WinZip.

5. Backup Software:
   • Creates copies of important files and data.
   • Protects against data loss from hardware failure, virus, or accidental deletion.
   • Examples: Acronis, Windows Backup, Google Drive.

6. Firewall:
   • Monitors incoming and outgoing network traffic.
   • Blocks unauthorized access to the computer.
   • Acts as a barrier between the computer and the internet.

Key Point:
• Utility software is the "maintenance crew" that keeps the computer running smoothly and safely.`
      },
      {
        id: 6,
        question: "Define computer virus and explain its types.",
        answer: `Definition:
• A computer virus is a malicious program that attaches itself to a legitimate file or program.
• It spreads from one computer to another, often without the user's knowledge.
• Goal: To damage files, steal data, or disrupt the system.

Types of Computer Viruses:

1. Boot Sector Virus:
   • Infects the boot sector (startup area) of the hard drive.
   • Activates when the computer is turned on.
   • Very difficult to remove.
   • Spreads through infected USB drives or disks.

2. File Infector Virus:
   • Attaches itself to executable files (.exe, .com).
   • Spreads when the infected file is opened or run.
   • Can corrupt or delete important program files.

3. Macro Virus:
   • Infects documents like Word (.doc) and Excel (.xls) files.
   • Written in macro languages used by these applications.
   • Spreads when infected documents are shared.
   • Example: Melissa virus.

4. Polymorphic Virus:
   • Changes its code each time it infects a new file.
   • Makes it very difficult for antivirus software to detect.
   • Uses encryption to hide itself.

5. Worm:
   • A self-replicating program that spreads across networks.
   • Does NOT need a host file — it spreads on its own.
   • Can slow down or crash entire networks.
   • Example: ILOVEYOU worm.

6. Trojan Horse:
   • Disguises itself as a useful or harmless program.
   • Does not replicate itself.
   • Creates "backdoors" for hackers to access your system.
   • Example: A free game download that secretly steals passwords.

7. Ransomware:
   • Encrypts (locks) the user's files.
   • Demands money (ransom) to unlock them.
   • Example: WannaCry ransomware attack (2017).`
      },
      {
        id: 7,
        question: "Write short notes on antivirus software.",
        answer: `Definition:
• Antivirus software is a program designed to detect, prevent, and remove malicious software (malware) from a computer.

How It Works:
• Signature-Based Detection — Compares files against a database of known virus "signatures" (unique code patterns).
• Heuristic Analysis — Detects new, unknown viruses by analyzing suspicious behavior patterns.
• Real-Time Scanning — Monitors files as they are opened, downloaded, or modified.
• Quarantine — Isolates infected files so they cannot harm the system.

Key Features:
• Real-time protection — Continuously monitors the system.
• Scheduled scans — Automatically scans the full system at set times.
• Automatic updates — Downloads latest virus definitions regularly.
• Firewall integration — Monitors network traffic for threats.
• Email scanning — Checks email attachments for malware.
• Web protection — Blocks access to malicious websites.

Popular Antivirus Software:
• Norton Antivirus
• Kaspersky
• McAfee
• Avast (free version available)
• Windows Defender (built into Windows)

Importance:
• Protects personal data from theft.
• Prevents identity fraud.
• Keeps the computer running smoothly.
• Essential for safe internet browsing.
• Blocks phishing attempts and malicious downloads.`
      },
      {
        id: 8,
        question: "Explain the role of programming languages in software development.",
        answer: `Definition:
• Programming languages are formal languages with specific syntax and rules used to write instructions (code) for computers.
• They act as the medium of communication between humans and machines.

Classification of Programming Languages:

1. Low-Level Languages:
   • Machine Language:
     - Written in binary (0s and 1s).
     - Directly understood by the CPU.
     - Very fast but extremely difficult for humans.
   • Assembly Language:
     - Uses short codes (mnemonics) like MOV, ADD, SUB.
     - Converted to machine code by an Assembler.
     - Faster than high-level but harder to write.

2. High-Level Languages:
   • Written in English-like syntax.
   • Easy for humans to learn and write.
   • Need a compiler or interpreter to convert to machine code.
   • Examples: Python, Java, C++, JavaScript, C#.

Role in Software Development:
• Foundation of All Software — Every app, website, game, and OS is written using programming languages.
• Problem Solving — Developers use logic and algorithms written in these languages to solve problems.
• Web Development — HTML, CSS, JavaScript for websites.
• Mobile App Development — Swift (iOS), Kotlin (Android), Flutter (cross-platform).
• Data Science & AI — Python, R for data analysis and machine learning.
• Game Development — C++, C# (Unity), Unreal Engine.
• Database Management — SQL for managing databases.

Key Point:
• Without programming languages, we could not create any software, website, or application.`
      },
      {
        id: 9,
        question: "Describe types of language translators.",
        answer: `Definition:
• A language translator is a program that converts code written in a programming language into machine language (binary 0s and 1s) that the computer can understand.

Three Types of Language Translators:

1. Assembler:
   • Converts Assembly language → Machine code.
   • Works on a one-to-one basis (each assembly instruction = one machine instruction).
   • Used for low-level programming.
   • Output is fast and efficient.
   • Example: MASM (Microsoft Macro Assembler), NASM.

2. Compiler:
   • Converts entire high-level program → Machine code at once.
   • Creates a separate executable file (.exe).
   • Shows ALL errors after scanning the complete program.
   • Execution is very fast (since code is already translated).
   • Languages that use compilers: C, C++, Java (partially), Go.
   • Example: GCC (GNU Compiler Collection), Turbo C.

3. Interpreter:
   • Converts high-level code → Machine code line by line.
   • Executes each line immediately before moving to the next.
   • Stops at the first error found — easier for debugging.
   • Execution is slower (translates every time the program runs).
   • Languages that use interpreters: Python, JavaScript, Ruby, PHP.
   • Example: CPython (Python interpreter), Node.js (JavaScript).

Key Differences:
• Compiler — Translates all at once, faster execution, harder to debug.
• Interpreter — Translates line by line, slower execution, easier to debug.
• Assembler — Only for Assembly language, very low-level.`
      },
      {
        id: 10,
        question: "Compare compiler and interpreter.",
        answer: `Comparison Between Compiler and Interpreter:

1. Translation Method:
   • Compiler — Translates the entire source code into machine code at once.
   • Interpreter — Translates source code line by line, one at a time.

2. Output:
   • Compiler — Creates a separate executable file (.exe) that can run independently.
   • Interpreter — Does NOT create any separate file; runs code directly.

3. Speed of Execution:
   • Compiler — Faster execution because the entire program is already translated.
   • Interpreter — Slower execution because it translates every time the program runs.

4. Error Detection:
   • Compiler — Shows ALL errors at once after scanning the complete program.
   • Interpreter — Stops at the FIRST error found; shows one error at a time.

5. Debugging:
   • Compiler — Harder to debug because all errors are shown together.
   • Interpreter — Easier to debug because errors are shown immediately, line by line.

6. Memory:
   • Compiler — Requires more memory (stores the compiled file).
   • Interpreter — Requires less memory (no compiled file stored).

7. Re-translation:
   • Compiler — No need to re-translate once compiled (just run the .exe).
   • Interpreter — Must re-translate every time the program is executed.

8. Languages:
   • Compiler — C, C++, Java (partially), Go, Rust.
   • Interpreter — Python, JavaScript, Ruby, PHP, Perl.

9. Analogy:
   • Compiler — Like translating an entire book before reading.
   • Interpreter — Like having a live translator who speaks each sentence as you go.`
      },
      {
        id: 11,
        question: "Explain different types of software with examples and their roles in computing.",
        answer: `Software is broadly divided into three categories:

1. System Software:
   • Purpose: Manages and controls computer hardware; provides a platform for other software.
   • Runs in the background.
   • Types:
     - Operating System (OS): Manages all resources (CPU, memory, files, devices).
       Examples: Windows, macOS, Linux, Android.
     - Device Drivers: Help the OS communicate with hardware devices.
       Examples: Printer driver, graphics card driver.
     - Firmware: Permanent software embedded in hardware.
       Examples: BIOS, router firmware.
   • Role: Makes the hardware usable and provides the foundation for all other software.

2. Application Software:
   • Purpose: Designed for end-users to perform specific tasks.
   • Types and Examples:
     - Productivity: MS Word, Excel, PowerPoint, Google Docs.
     - Web Browsers: Chrome, Firefox, Safari.
     - Media Players: VLC, Windows Media Player.
     - Design Tools: Photoshop, CorelDRAW, Canva.
     - Communication: WhatsApp, Zoom, Outlook.
     - Gaming: Steam games, mobile games.
   • Role: Makes the computer useful for everyday work, entertainment, and communication.

3. Utility Software:
   • Purpose: Maintains and optimizes the computer system.
   • Types and Examples:
     - Antivirus: Norton, Kaspersky, Windows Defender.
     - Disk Cleanup: Removes junk files.
     - Backup Tools: Acronis, Google Drive.
     - Compression: WinRAR, 7-Zip.
   • Role: Keeps the system healthy, clean, fast, and secure.

Summary:
• System Software → Runs the machine.
• Utility Software → Maintains the machine.
• Application Software → Serves the user.`
      },
      {
        id: 12,
        question: "Discuss the major functions and types of operating systems in detail.",
        answer: `Major Functions of an OS:

1. Process Management:
   • Creates and terminates processes.
   • Schedules processes — decides which process runs and for how long.
   • Handles multitasking (running many programs at once).
   • Manages inter-process communication.

2. Memory Management:
   • Allocates RAM to programs when they start.
   • Frees memory when programs close.
   • Uses virtual memory (extends RAM using hard disk space).
   • Prevents programs from accessing each other's memory.

3. File Management:
   • Creates, organizes, and manages files and folders.
   • Handles file permissions (read, write, execute).
   • Manages file systems (NTFS, FAT32, ext4, APFS).

4. Device Management:
   • Uses device drivers to communicate with hardware.
   • Manages input/output operations.
   • Handles plug-and-play for new devices.

5. Security:
   • User authentication (login with password).
   • Access control (who can see what data).
   • Encryption and firewall protection.

Types of Operating Systems:

1. Batch OS — Groups similar jobs, processes without user interaction.
2. Time-Sharing OS — Multiple users share CPU time. Example: UNIX.
3. Real-Time OS — Instant processing for critical tasks. Example: medical systems.
4. Distributed OS — Multiple computers work as one. Example: cloud computing.
5. Network OS — Manages network resources. Example: Windows Server.
6. Mobile OS — For smartphones/tablets. Example: Android, iOS.
7. Embedded OS — Built into devices. Example: smart TVs, washing machines.`
      },
      {
        id: 13,
        question: "Explain utility software and security tools used for system maintenance.",
        answer: `A) Utility Software for System Maintenance:

1. Disk Cleanup:
   • Removes temporary files, cache, and recycle bin items.
   • Frees up disk space for better performance.

2. Disk Defragmenter:
   • Reorganizes fragmented data on hard drives.
   • Places related file parts together for faster reading.
   • Only needed for HDDs (not SSDs).

3. File Compression Tools:
   • Reduces file sizes for easier storage and sharing.
   • Examples: WinRAR, 7-Zip, WinZip.
   • Supports formats like .zip, .rar, .7z.

4. Backup Software:
   • Creates copies of important data.
   • Protects against data loss from hardware failure or virus attack.
   • Types: Full backup, incremental backup, differential backup.
   • Examples: Acronis, Windows Backup, Time Machine (Mac).

5. System Monitor/Task Manager:
   • Shows CPU usage, memory usage, running processes.
   • Helps identify programs causing slowdowns.
   • Allows force-closing unresponsive programs.

B) Security Tools:

1. Antivirus Software:
   • Detects and removes malware (viruses, trojans, worms).
   • Real-time scanning and scheduled scans.
   • Examples: Norton, Kaspersky, Avast, Windows Defender.

2. Firewall:
   • Monitors and filters network traffic.
   • Blocks unauthorized incoming and outgoing connections.
   • Can be software-based or hardware-based.

3. Anti-Spyware:
   • Detects and removes spyware that secretly monitors user activity.
   • Protects privacy and personal data.

4. Encryption Tools:
   • Scramble data so only authorized users can read it.
   • Used for files, emails, and online transactions.
   • Examples: BitLocker, VeraCrypt.

Summary:
• Utility software keeps the system clean and fast.
• Security tools keep the system safe from threats.`
      },
      {
        id: 14,
        question: "Describe computer viruses, their types, effects and preventive measures.",
        answer: `Definition:
• A computer virus is a malicious program designed to spread from one computer to another and cause damage.

Types of Viruses:

1. Boot Sector Virus — Infects the startup area of the hard drive.
2. File Infector Virus — Attaches to executable (.exe) files.
3. Macro Virus — Infects documents (Word, Excel) through macros.
4. Polymorphic Virus — Changes its code to avoid detection.
5. Worm — Self-replicating; spreads through networks without a host file.
6. Trojan Horse — Disguises as useful software; creates backdoors for hackers.
7. Ransomware — Locks files and demands payment to unlock.

Effects of Viruses:

• Slows down the computer significantly.
• Corrupts or deletes important files and data.
• Crashes the operating system.
• Steals personal information (passwords, bank details, identity).
• Spreads to other computers via email, USB, or network.
• Displays unwanted pop-up advertisements.
• Disables antivirus and security software.
• Can cause complete system failure.

Preventive Measures:

1. Install reputable antivirus software and keep it updated.
2. Never click on unknown email links or attachments.
3. Download software only from trusted, official sources.
4. Keep the operating system and all software updated with security patches.
5. Use a firewall to monitor network traffic.
6. Regularly back up important data to external storage or cloud.
7. Avoid using unknown USB drives or external devices.
8. Use strong passwords and enable two-factor authentication.
9. Be cautious on public Wi-Fi networks.
10. Educate yourself about phishing and social engineering tricks.`
      },
      {
        id: 15,
        question: "Explain programming languages and language translators with examples.",
        answer: `A) Programming Languages:

Definition:
• Formal languages with specific rules (syntax) used to write instructions for computers.

Types:

1. Low-Level Languages:
   • Machine Language:
     - Written in binary (0s and 1s).
     - Directly understood by CPU.
     - Very fast but extremely hard for humans.
   • Assembly Language:
     - Uses mnemonics (short codes) like MOV, ADD, SUB.
     - Needs an Assembler to convert to machine code.
     - Slightly easier than machine language.

2. High-Level Languages:
   • Written in English-like syntax.
   • Easy to learn and write.
   • Examples:
     - Python — Simple, used for AI, data science, web development.
     - Java — Platform-independent, used for Android apps, enterprise software.
     - C++ — Fast, used for game development, system software.
     - JavaScript — Used for web development (websites, web apps).
     - C# — Used for Windows apps and game development (Unity).

B) Language Translators:

1. Assembler:
   • Converts Assembly language → Machine code.
   • One-to-one translation.
   • Example: NASM, MASM.

2. Compiler:
   • Converts entire high-level program → Machine code at once.
   • Creates executable file (.exe).
   • Fast execution after compilation.
   • Used by: C, C++, Go, Rust.
   • Example: GCC, Turbo C.

3. Interpreter:
   • Converts high-level code → Machine code line by line.
   • No separate file created.
   • Slower but easier for debugging.
   • Used by: Python, JavaScript, Ruby, PHP.
   • Example: CPython, Node.js.

Key Point:
• Programming languages create software; language translators make the code understandable by the computer.`
      }
    ]
  },
  {
    id: "unit4",
    title: "Database Management System",
    icon: "🗄️",
    color: "from-emerald-500 to-teal-600",
    questions: [
      {
        id: 1,
        question: "Define data, database and DBMS.",
        answer: `1. Data:
   • Raw, unprocessed facts and figures.
   • Has no meaning on its own.
   • Examples: "25", "John", "Delhi".
   • When given context, data becomes information (e.g., "Age is 25").

2. Database:
   • An organized collection of related data stored electronically.
   • Data is stored in structured format (tables with rows and columns).
   • Allows easy access, management, and updating.
   • Think of it as a digital filing cabinet.
   • Examples: Student database, bank account database, hospital records.

3. DBMS (Database Management System):
   • Software that allows users to create, manage, and interact with databases.
   • Acts as a middleman between the user and the database.
   • Users give commands (queries); DBMS fetches or updates data.
   • Ensures data is stored consistently, securely, and without duplication.
   • Examples: MySQL, Oracle, PostgreSQL, MongoDB, Microsoft SQL Server.

Functions of DBMS:
   • Data Definition — Create, modify, delete database structures (tables).
   • Data Manipulation — Insert, update, delete, and retrieve data.
   • Data Security — User authentication and access control.
   • Data Integrity — Enforces rules to keep data accurate.
   • Backup & Recovery — Protects data from loss.`
      },
      {
        id: 2,
        question: "Explain the advantages of using DBMS over traditional file systems.",
        answer: `Advantages of DBMS Over File Systems:

1. Reduced Data Redundancy:
   • File System: Same data may be stored in many files (duplication).
   • DBMS: Data is stored in one place and shared, avoiding unnecessary copies.

2. Data Consistency:
   • File System: Changes in one file may not reflect in others, causing contradictions.
   • DBMS: Since data is not duplicated, all users see the same, updated data.

3. Data Security:
   • File System: Limited security; anyone with file access can read/edit.
   • DBMS: Provides user authentication, passwords, and role-based access control.

4. Data Integrity:
   • File System: No rules to validate data (e.g., age could be -5).
   • DBMS: Enforces integrity constraints (rules) to keep data accurate and valid.

5. Easy Data Access:
   • File System: Must write programs to search data; complex and time-consuming.
   • DBMS: Use simple SQL queries to search, filter, and retrieve data instantly.

6. Concurrent Access:
   • File System: Multiple users accessing same file can cause conflicts.
   • DBMS: Manages multiple users accessing data simultaneously without conflicts.

7. Backup and Recovery:
   • File System: Manual backup required; recovery is difficult.
   • DBMS: Automatic backup and recovery mechanisms to protect against data loss.

8. Data Independence:
   • File System: Programs depend on file structure; any change breaks programs.
   • DBMS: Changes to data structure don't affect applications using the data.

Summary:
• DBMS is more organized, secure, efficient, and reliable than traditional file systems.`
      },
      {
        id: 3,
        question: "Describe the three-tier architecture of a database system.",
        answer: `Definition:
• The three-tier architecture separates a database system into three independent levels for better organization, security, and flexibility.

Three Levels:

1. External Level (View Level / Presentation Layer):
   • The topmost level that the user interacts with.
   • Each user or application sees only the data relevant to them.
   • Different users can have different "views" of the same database.
   • Hides the complexity of the database from end-users.
   • Example: A student portal showing only their grades, not all students' grades.

2. Conceptual Level (Logical Level):
   • The middle level that describes the overall structure of the database.
   • Defines what data is stored, the relationships between data, and the constraints.
   • Acts as a bridge between the external and internal levels.
   • Designed by the Database Administrator (DBA).
   • Contains: Table definitions, column names, data types, keys, relationships.
   • Example: A "Students" table with columns (ID, Name, Age, Grade).

3. Internal Level (Physical Level / Storage Level):
   • The bottom level that deals with how data is physically stored on the disk.
   • Manages storage allocation, file organization, and data compression.
   • Handles indexing for faster data retrieval.
   • Users and applications don't see this level.
   • Example: Data stored in B-tree index structures on the hard drive.

Benefits:
   • Data Independence — Changes at one level don't affect other levels.
   • Security — Users only access their authorized view.
   • Simplified Development — Developers work on logical structure without worrying about physical storage.`
      },
      {
        id: 4,
        question: "Explain the types of database models.",
        answer: `Definition:
• A database model is a logical structure that defines how data is organized, stored, and connected.

Types of Database Models:

1. Hierarchical Model:
   • Data organized in a tree-like structure.
   • Has "parent" and "child" records.
   • Each child has only ONE parent.
   • Fast for one-to-many relationships.
   • Limitation: Not flexible; difficult to reorganize.
   • Example: File system on your computer (folders → subfolders → files).

2. Network Model:
   • Similar to hierarchical but more flexible.
   • A child can have MULTIPLE parents.
   • Data looks like a complex web of connections.
   • Better for many-to-many relationships.
   • Limitation: Complex to design and manage.
   • Example: A student enrolled in multiple courses, each taught by multiple teachers.

3. Relational Model (Most Popular):
   • Data organized in tables (relations) with rows and columns.
   • Tables are linked using keys (Primary Key, Foreign Key).
   • Very flexible, easy to understand and use.
   • Uses SQL (Structured Query Language) for operations.
   • Example: Student table linked to Course table using Student_ID.
   • Used by: MySQL, PostgreSQL, Oracle, SQL Server.

4. Object-Oriented Model:
   • Data stored as "objects" (like in programming languages).
   • Each object has attributes (data) and methods (functions).
   • Suitable for complex data like multimedia (images, audio, video).
   • Example: A "Student" object with properties (name, age) and methods (enroll, graduate).

5. NoSQL Model:
   • Designed for unstructured or semi-structured data.
   • Does NOT use traditional tables.
   • Types: Document stores, Key-Value stores, Column stores, Graph databases.
   • Highly scalable and flexible.
   • Example: MongoDB (document), Redis (key-value), Neo4j (graph).`
      },
      {
        id: 5,
        question: "Write short notes on SQL and NoSQL databases.",
        answer: `A) SQL Databases:

Definition:
• SQL (Structured Query Language) databases store data in structured tables with rows and columns.
• Use SQL language for creating, reading, updating, and deleting data.

Features:
   • Data stored in predefined schema (fixed structure).
   • Tables are related using keys (Primary Key, Foreign Key).
   • Follow ACID properties (Atomicity, Consistency, Isolation, Durability).
   • Best for structured data with clear relationships.
   • Vertically scalable (add more power to one server).

Examples: MySQL, PostgreSQL, Oracle, Microsoft SQL Server, SQLite.

Use Cases: Banking systems, e-commerce, enterprise applications, any system needing strict data integrity.

B) NoSQL Databases:

Definition:
• NoSQL (Not Only SQL) databases store data without a fixed schema.
• Designed for unstructured, semi-structured, or rapidly changing data.

Types:
   • Document Store — Data as JSON-like documents. Example: MongoDB.
   • Key-Value Store — Data as key-value pairs. Example: Redis.
   • Column Store — Data stored in columns. Example: Cassandra.
   • Graph Database — Data as nodes and relationships. Example: Neo4j.

Features:
   • Flexible schema — no fixed table structure required.
   • Horizontally scalable (add more servers).
   • Fast for big data and real-time applications.
   • Does NOT always follow ACID (uses BASE model).

Use Cases: Social media, IoT, big data analytics, content management.

Key Differences:
   • SQL → Structured, tables, strict schema, ACID.
   • NoSQL → Flexible, various formats, scalable, BASE.`
      },
      {
        id: 6,
        question: "Explain the applications of database systems.",
        answer: `Applications of Database Systems:

1. Banking and Finance:
   • Manages millions of customer accounts and transactions.
   • Handles ATM operations, online banking, and fund transfers.
   • Ensures data accuracy and security for financial records.

2. Education:
   • Stores student records (enrollment, grades, attendance).
   • Manages course registrations and timetables.
   • Online learning platforms store courses and user progress.

3. Healthcare:
   • Maintains Electronic Health Records (EHR) for patients.
   • Stores medical history, prescriptions, test results.
   • Hospital management systems for appointments and billing.

4. E-Commerce:
   • Product catalogs, customer information, order tracking.
   • Shopping cart management and payment processing.
   • Examples: Amazon, Flipkart use massive databases.

5. Airlines and Railways:
   • Reservation systems for booking tickets.
   • Manages seat availability, schedules, and pricing.
   • Examples: IRCTC (Indian Railways), airline booking systems.

6. Telecommunications:
   • Stores call records, billing information, and customer data.
   • Manages prepaid/postpaid accounts.

7. Social Media:
   • Stores billions of user profiles, posts, photos, and messages.
   • Manages friend connections and content recommendations.
   • Examples: Facebook, Instagram, Twitter use distributed databases.

8. Government:
   • Census data, tax records, voter registration.
   • Aadhaar database in India stores biometric data of citizens.

9. Human Resources:
   • Employee records, payroll, attendance, leave management.

10. Library Management:
    • Catalog of books, issue/return records, member information.`
      },
      {
        id: 7,
        question: "Define data warehousing and its importance.",
        answer: `Definition:
• A Data Warehouse is a large, centralized repository that stores historical data collected from multiple sources.
• It is designed for analysis and reporting, NOT for daily transactions.
• Data is cleaned, organized, and stored in a structured format.

Key Characteristics:
   • Subject-Oriented — Organized around key subjects like sales, customers, products.
   • Integrated — Data from multiple sources (databases, files, external systems) is combined.
   • Time-Variant — Stores historical data over long periods (years of data).
   • Non-Volatile — Data once entered is not changed or deleted; it is permanent.

How It Works:
   • ETL Process:
     - Extract: Pull data from multiple sources (CRM, ERP, spreadsheets).
     - Transform: Clean, format, and standardize the data.
     - Load: Store the processed data in the warehouse.

Importance:
   • Better Decision Making — Managers can analyze trends and patterns from historical data.
   • Faster Reporting — Pre-organized data enables quick generation of reports and dashboards.
   • Data Consistency — All departments use the same, unified data.
   • Historical Analysis — Track changes over time (sales trends, customer behavior).
   • Business Intelligence — Powers BI tools like Tableau, Power BI for visual insights.

Examples: Amazon Redshift, Google BigQuery, Snowflake, Microsoft Azure Synapse.`
      },
      {
        id: 8,
        question: "Explain the concept of data mining.",
        answer: `Definition:
• Data mining is the process of discovering patterns, trends, and useful information from large datasets using statistical and computational methods.
• It turns raw data into actionable knowledge.

How It Works:
   • Large volumes of data are analyzed using algorithms.
   • The goal is to find hidden patterns that humans cannot easily see.

Key Techniques:

1. Classification:
   • Assigns data into predefined categories.
   • Example: Classifying emails as "spam" or "not spam."

2. Clustering:
   • Groups similar data together without predefined categories.
   • Example: Grouping customers by buying behavior.

3. Association Rules:
   • Finds relationships between items.
   • Example: "Customers who buy bread also buy butter" (Market Basket Analysis).

4. Regression:
   • Predicts a numerical value based on past data.
   • Example: Predicting house prices based on location and size.

5. Anomaly Detection:
   • Identifies unusual data points (outliers).
   • Example: Detecting fraudulent credit card transactions.

Applications:
   • Retail — Product recommendations (Amazon: "Customers also bought...").
   • Banking — Fraud detection and credit scoring.
   • Healthcare — Predicting disease outbreaks and patient outcomes.
   • Marketing — Targeted advertising based on customer preferences.
   • Social Media — Content recommendation algorithms.

Tools: Python (scikit-learn), R, WEKA, RapidMiner, SAS.

Key Point:
• Data mining finds the "gold" hidden in mountains of data.`
      },
      {
        id: 9,
        question: "Define big data and its characteristics.",
        answer: `Definition:
• Big Data refers to extremely large and complex datasets that cannot be processed or managed using traditional tools like Excel or simple databases.
• It comes from sources like social media, sensors, online transactions, and videos.

5 V's of Big Data (Characteristics):

1. Volume:
   • The massive amount of data generated every day.
   • Example: Facebook generates over 4 petabytes of data daily.
   • Scale: Gigabytes → Terabytes → Petabytes → Exabytes.

2. Velocity:
   • The speed at which data is generated, collected, and processed.
   • Real-time data from social media posts, stock markets, IoT sensors.
   • Data must be processed quickly to be useful.

3. Variety:
   • Data comes in many different formats.
   • Structured: Tables, spreadsheets (rows and columns).
   • Semi-structured: JSON, XML, emails.
   • Unstructured: Images, videos, audio, social media posts.

4. Veracity:
   • The accuracy and trustworthiness of the data.
   • Not all data is reliable — some may be incomplete, inconsistent, or biased.
   • Data must be cleaned and validated before analysis.

5. Value:
   • The usefulness of the data after processing.
   • Raw data has no value; insights extracted from it have value.
   • The goal is to turn big data into meaningful decisions.

Big Data Tools:
   • Hadoop — Framework for distributed storage and processing.
   • Apache Spark — Fast data processing engine.
   • MongoDB — NoSQL database for big data.
   • Tableau/Power BI — Visualization tools for big data insights.

Applications:
   • Healthcare — Predicting epidemics.
   • Business — Customer behavior analysis.
   • Government — Census and traffic management.
   • Science — Genomics and climate modeling.`
      },
      {
        id: 10,
        question: "Differentiates between data warehouse and database.",
        answer: `Differences Between Data Warehouse and Database:

1. Purpose:
   • Database — Stores current, day-to-day operational data.
   • Data Warehouse — Stores historical data for analysis and reporting.

2. Data Type:
   • Database — Real-time, current data (today's transactions).
   • Data Warehouse — Historical data accumulated over years.

3. Usage:
   • Database — Used for daily operations (OLTP — Online Transaction Processing).
   • Data Warehouse — Used for analysis and decision making (OLAP — Online Analytical Processing).

4. Users:
   • Database — Used by clerks, employees, and applications for daily tasks.
   • Data Warehouse — Used by managers, analysts, and executives for insights.

5. Data Structure:
   • Database — Normalized (data split across many tables to avoid duplication).
   • Data Warehouse — Denormalized (data combined for faster querying).

6. Query Type:
   • Database — Simple queries (INSERT, UPDATE, DELETE — single records).
   • Data Warehouse — Complex queries (aggregations, trends, summaries — millions of records).

7. Size:
   • Database — Relatively smaller (GB to TB).
   • Data Warehouse — Very large (TB to PB).

8. Update Frequency:
   • Database — Data is frequently updated (real-time read/write).
   • Data Warehouse — Data is loaded periodically (batch updates, not real-time).

9. Examples:
   • Database — MySQL, PostgreSQL, Oracle (for daily operations).
   • Data Warehouse — Amazon Redshift, Snowflake, Google BigQuery.

Summary:
   • Database = "working memory" (what's happening now).
   • Data Warehouse = "long-term memory" (what happened over time).`
      },
      {
        id: 11,
        question: "Explain the architecture of DBMS with diagram.",
        answer: `Definition:
• DBMS architecture describes how a database system is designed and how its components interact.

Three-Level Architecture (ANSI/SPARC):

1. External Level (View Level):
   • What users see — customized views for different users.
   • Each user/application gets a different perspective of the data.
   • Hides unnecessary details from end-users.
   • Example: A student sees only their grades; admin sees all students.

2. Conceptual Level (Logical Level):
   • The overall logical structure of the entire database.
   • Describes tables, columns, data types, relationships, and constraints.
   • Managed by the Database Administrator (DBA).
   • Provides data independence between external and internal levels.

3. Internal Level (Physical Level):
   • How data is physically stored on the disk.
   • Deals with file organization, indexing, storage allocation.
   • Optimized for performance (fast read/write).

Key Components of DBMS:

• Query Processor:
   - Interprets and executes user queries (SQL statements).
   - Optimizes queries for faster execution.

• Storage Manager:
   - Manages data storage on disk.
   - Handles buffer management and file management.

• Transaction Manager:
   - Ensures database remains consistent even during failures.
   - Manages ACID properties (Atomicity, Consistency, Isolation, Durability).

• Data Dictionary:
   - Stores metadata (data about data).
   - Contains table definitions, constraints, relationships.

Diagram:
   [Users/Applications]
         ↓
   [External Level — Views]
         ↓
   [Conceptual Level — Logical Schema]
         ↓
   [Internal Level — Physical Storage]
         ↓
   [Database (Disk Storage)]`
      },
      {
        id: 12,
        question: "Discuss the different database models such as hierarchical, network and relational models.",
        answer: `Three Main Database Models:

1. Hierarchical Model:

   Structure:
   • Data organized as a tree (parent-child hierarchy).
   • Each parent can have many children.
   • Each child has only ONE parent.

   Features:
   • Fast data retrieval for one-to-many relationships.
   • Data accessed through predefined paths (root → branch → leaf).
   • Simple to understand.

   Limitations:
   • No many-to-many relationships.
   • Rigid structure — difficult to reorganize.
   • Redundancy if data belongs to multiple parents.

   Example: IBM's IMS database, File system (C: → Users → Documents).

2. Network Model:

   Structure:
   • Data organized as a graph (web-like connections).
   • A child can have MULTIPLE parents.
   • Uses "sets" to define relationships.

   Features:
   • Supports many-to-many relationships.
   • More flexible than hierarchical model.
   • Faster access through multiple paths.

   Limitations:
   • Very complex to design and maintain.
   • Difficult to modify once created.
   • Requires specialized knowledge.

   Example: IDMS (Integrated Database Management System).

3. Relational Model (Most Widely Used):

   Structure:
   • Data stored in tables (relations) with rows (tuples) and columns (attributes).
   • Tables linked using keys.

   Key Concepts:
   • Primary Key — Unique identifier for each row.
   • Foreign Key — Links one table to another.
   • SQL — Standard language for querying.

   Features:
   • Very flexible — easy to add, modify, delete data.
   • Supports complex queries with SQL.
   • Data independence (logical and physical).
   • Ensures data integrity through constraints.

   Limitations:
   • Can be slower for very large, complex datasets.
   • Not ideal for unstructured data.

   Example: MySQL, PostgreSQL, Oracle, SQL Server.

Summary:
   • Hierarchical = Tree structure (rigid, fast, limited).
   • Network = Web structure (flexible, complex).
   • Relational = Table structure (most popular, SQL-based, flexible).`
      },
      {
        id: 13,
        question: "Explain the concepts of SQL and NoSQL databases and their differences.",
        answer: `A) SQL Databases:

• Use Structured Query Language (SQL).
• Data stored in structured tables (rows and columns).
• Predefined schema — structure must be defined before inserting data.
• Follow ACID properties for reliable transactions.
• Best for: structured data, complex queries, data integrity.
• Examples: MySQL, PostgreSQL, Oracle, SQL Server.

B) NoSQL Databases:

• "Not Only SQL" — designed for flexible, unstructured data.
• No fixed schema — structure can change dynamically.
• Types:
   - Document Store: JSON-like documents (MongoDB).
   - Key-Value Store: Simple pairs (Redis).
   - Column Store: Column-based storage (Cassandra).
   - Graph Database: Nodes and edges (Neo4j).
• Best for: big data, real-time apps, flexible schemas.
• Examples: MongoDB, Redis, Cassandra, Neo4j.

Key Differences:

1. Schema:
   • SQL — Fixed, predefined schema.
   • NoSQL — Dynamic, flexible schema.

2. Data Format:
   • SQL — Tables with rows and columns.
   • NoSQL — Documents, key-value, columns, or graphs.

3. Scalability:
   • SQL — Vertical (upgrade single server).
   • NoSQL — Horizontal (add more servers).

4. ACID Compliance:
   • SQL — Strictly follows ACID (reliable transactions).
   • NoSQL — Uses BASE model (eventual consistency).

5. Query Language:
   • SQL — Standardized SQL language.
   • NoSQL — Different query methods for each type.

6. Best Use Cases:
   • SQL — Banking, ERP, CRM, structured applications.
   • NoSQL — Social media, IoT, real-time analytics, big data.`
      },
      {
        id: 14,
        question: "Discuss the concept of data warehousing and its role in decision making.",
        answer: `Definition:
• A Data Warehouse is a centralized repository that stores large volumes of historical data from multiple sources for analysis.

Key Characteristics:
   • Subject-Oriented — Organized by business topics (sales, finance, HR).
   • Integrated — Combines data from different systems into one unified source.
   • Time-Variant — Stores data over long time periods (years).
   • Non-Volatile — Data is permanent and not changed once loaded.

ETL Process:
   • Extract — Pull data from various sources (CRM, ERP, spreadsheets, APIs).
   • Transform — Clean, standardize, and format the data.
   • Load — Store processed data in the warehouse.

Role in Decision Making:

1. Trend Analysis:
   • Managers can analyze sales trends, customer behavior, and market patterns over years.
   • Example: "Sales increased 20% every December for the last 5 years."

2. Faster Reporting:
   • Pre-organized data allows instant generation of reports and dashboards.
   • No need to query multiple operational databases.

3. Business Intelligence (BI):
   • Powers BI tools like Tableau, Power BI, Looker.
   • Visual charts, graphs, and dashboards for easy understanding.

4. Strategic Planning:
   • Executives use historical insights to plan future strategies.
   • Example: "Which products should we promote next quarter?"

5. Data Consistency:
   • All departments access the same unified data — no contradictions.

6. Competitive Advantage:
   • Organizations that analyze data effectively make better decisions faster.

Examples: Amazon Redshift, Google BigQuery, Snowflake, Microsoft Azure Synapse.`
      },
      {
        id: 15,
        question: "Explain the concept of data mining and big data with real life applications.",
        answer: `A) Data Mining:

Definition:
• Process of discovering hidden patterns and useful information from large datasets.

Techniques:
   • Classification — Categorizing data (spam vs. not spam).
   • Clustering — Grouping similar items (customer segments).
   • Association — Finding relationships ("buy bread → buy butter").
   • Regression — Predicting values (future sales).
   • Anomaly Detection — Finding unusual patterns (fraud).

Real-Life Applications:
   • Amazon — "Customers who bought this also bought..." (association).
   • Banks — Fraud detection in credit card transactions (anomaly detection).
   • Hospitals — Predicting disease risks based on patient data (classification).
   • Netflix — Movie recommendations based on viewing history (clustering).

B) Big Data:

Definition:
• Extremely large, complex datasets that traditional tools cannot handle.

5 V's: Volume, Velocity, Variety, Veracity, Value.

Real-Life Applications:

1. Healthcare:
   • Analyzing patient data to predict epidemics.
   • Genomics research for personalized medicine.

2. Social Media:
   • Facebook/Instagram analyze billions of posts to show personalized feeds.
   • Sentiment analysis of public opinion.

3. Transportation:
   • Uber/Ola use big data for ride pricing and route optimization.
   • Google Maps analyzes traffic data in real-time.

4. Retail:
   • Walmart analyzes purchase patterns to manage inventory.
   • Personalized offers based on shopping history.

5. Government:
   • Smart city planning using sensor and IoT data.
   • Census data analysis for policy making.

6. Sports:
   • Player performance analysis using match statistics.
   • Injury prediction based on training data.

Tools: Hadoop, Apache Spark, MongoDB, Tableau, Power BI.

Summary:
   • Data Mining = Finding gold in data.
   • Big Data = Having mountains of data to mine.`
      }
    ]
  },
  {
    id: "unit5",
    title: "Computer Network & Internet",
    icon: "🌐",
    color: "from-cyan-500 to-blue-600",
    questions: [
      {
        id: 1,
        question: "Define computer network and explain its advantages.",
        answer: `Definition:
• A computer network is a group of two or more computers connected together to share resources and information.
• Connection can be wired (cables) or wireless (Wi-Fi, Bluetooth).

Advantages of Computer Networks:

1. Resource Sharing:
   • Devices like printers, scanners, and storage can be shared among all connected computers.
   • Saves money — no need to buy separate devices for each computer.

2. Communication:
   • Enables instant communication through email, video calls, and messaging.
   • Teams can collaborate in real-time from different locations.

3. Data Sharing:
   • Files and documents can be shared easily between computers.
   • Centralized data storage makes collaboration efficient.

4. Cost-Effective:
   • One printer or internet connection can serve the entire network.
   • Software licenses can be shared (network licenses).

5. Reliability and Backup:
   • Data stored on a central server can be backed up automatically.
   • If one computer fails, data is still safe on the server.

6. Remote Access:
   • Users can access files and applications from anywhere using the network.
   • Enables work from home and remote collaboration.

7. Scalability:
   • Easy to add new computers or devices to the network.
   • Network can grow as the organization grows.

8. Internet Access:
   • One internet connection can be shared with all computers on the network.

9. Centralized Management:
   • Administrators can manage all computers, install updates, and enforce security from one location.`
      },
      {
        id: 2,
        question: "Differentiates between Internet and Intranet.",
        answer: `Differences Between Internet and Intranet:

1. Definition:
   • Internet — A global, public network connecting billions of computers worldwide.
   • Intranet — A private network belonging to a specific organization.

2. Access:
   • Internet — Open to everyone with an internet connection.
   • Intranet — Restricted to authorized members (employees, students) only.

3. Scope:
   • Internet — Worldwide, no geographical limit.
   • Intranet — Limited to one organization or building.

4. Ownership:
   • Internet — Not owned by any single entity.
   • Intranet — Owned and managed by the organization.

5. Security:
   • Internet — Less secure; exposed to hackers and threats.
   • Intranet — More secure; protected by firewalls and access controls.

6. Content:
   • Internet — Public websites, social media, online shopping, entertainment.
   • Intranet — Internal documents, company news, HR policies, collaboration tools.

7. Users:
   • Internet — Billions of users worldwide.
   • Intranet — Only members of the organization.

8. Technology:
   • Internet — Uses public infrastructure (ISPs, undersea cables, satellites).
   • Intranet — Uses same technology (HTTP, browsers) but on a private network.

9. Cost:
   • Internet — Users pay ISP for access.
   • Intranet — Organization pays for setup and maintenance.

Analogy:
   • Internet = Public library (open to everyone).
   • Intranet = Private office filing system (restricted access).`
      },
      {
        id: 3,
        question: "Explain different types of computer networks.",
        answer: `Types of Computer Networks:

1. PAN (Personal Area Network):
   • Smallest network, covering a few meters (within a person's reach).
   • Connects personal devices.
   • Examples: Phone ↔ Bluetooth headset, Laptop ↔ Wireless mouse.
   • Technology: Bluetooth, USB, Infrared.

2. LAN (Local Area Network):
   • Covers a small area like a home, office, school, or building.
   • Fast speed (100 Mbps to 10 Gbps).
   • Privately owned and managed.
   • Examples: Home Wi-Fi network, office network, school computer lab.
   • Technology: Ethernet cables, Wi-Fi.

3. MAN (Metropolitan Area Network):
   • Covers a city or large campus.
   • Connects multiple LANs within a city.
   • Larger than LAN, smaller than WAN.
   • Examples: Cable TV network across a city, university campus network.
   • Technology: Fiber optics, microwave links.

4. WAN (Wide Area Network):
   • Covers very large areas (country, continent, or the whole world).
   • The Internet is the largest WAN.
   • Connects LANs and MANs across great distances.
   • Examples: Internet, banking networks, multinational company networks.
   • Technology: Telephone lines, satellites, fiber optics, undersea cables.

5. VPN (Virtual Private Network):
   • Creates a secure, encrypted "tunnel" over a public network (Internet).
   • Used for private, safe communication.
   • Examples: Employees accessing office network from home securely.
   • Technology: Encryption protocols (IPSec, SSL/TLS).

6. SAN (Storage Area Network):
   • High-speed network specifically for connecting servers to storage devices.
   • Used in data centers.
   • Examples: Large-scale data storage systems in cloud companies.`
      },
      {
        id: 4,
        question: "Describe the common LAN topologies.",
        answer: `Definition:
• Topology is the layout or arrangement of how computers are connected in a network.

Common LAN Topologies:

1. Star Topology:
   • All computers connected to a central device (hub or switch).
   • Advantages:
     - If one computer fails, others are unaffected.
     - Easy to add or remove devices.
     - Easy to troubleshoot.
   • Disadvantages:
     - If the central device fails, the entire network goes down.
     - Requires more cable than bus topology.
   • Most commonly used topology today.

2. Bus Topology:
   • All computers connected to a single main cable (the "bus" or backbone).
   • Data travels along the cable in both directions.
   • Advantages:
     - Simple and cheap to set up.
     - Requires less cable.
   • Disadvantages:
     - If the main cable breaks, the entire network fails.
     - Performance decreases as more computers are added.
     - Difficult to troubleshoot.

3. Ring Topology:
   • Computers connected in a circular loop.
   • Data travels in one direction around the ring.
   • Each computer receives data and passes it to the next.
   • Advantages:
     - Equal access for all computers.
     - No data collisions.
   • Disadvantages:
     - If one computer fails, it can disrupt the whole network.
     - Slow because data passes through every computer.

4. Mesh Topology:
   • Every computer connected to every other computer.
   • Advantages:
     - Very reliable — if one link fails, data takes another path.
     - No single point of failure.
   • Disadvantages:
     - Very expensive (large number of cables and ports).
     - Complex to set up and manage.

5. Hybrid Topology:
   • Combination of two or more topologies (e.g., Star + Bus).
   • Used in large, complex networks.
   • Flexible and scalable.
   • Example: Large office buildings, enterprise networks.`
      },
      {
        id: 5,
        question: "Explain types of transmission media.",
        answer: `Definition:
• Transmission media is the physical path through which data travels from one device to another.

A) Guided (Wired) Media:

1. Twisted Pair Cable:
   • Two insulated copper wires twisted together.
   • Types: UTP (Unshielded) and STP (Shielded).
   • Used in: Telephone lines, LAN (Ethernet connections).
   • Speed: Up to 10 Gbps (Cat 6a).
   • Advantages: Cheap, easy to install.
   • Disadvantages: Short distance, susceptible to electromagnetic interference.

2. Coaxial Cable:
   • Central copper wire surrounded by insulation and metal shield.
   • Used in: Cable TV, older Ethernet networks.
   • Better quality and less interference than twisted pair.
   • Advantages: Higher bandwidth, better shielding.
   • Disadvantages: Expensive, bulky, limited flexibility.

3. Fiber Optic Cable:
   • Uses thin glass or plastic fibers to transmit data as light pulses.
   • Used in: High-speed internet, backbone networks, undersea cables.
   • Speed: Up to 100 Gbps and beyond.
   • Advantages: Fastest, most reliable, immune to electromagnetic interference, covers long distances.
   • Disadvantages: Expensive to install, fragile, requires skilled technicians.

B) Unguided (Wireless) Media:

1. Radio Waves:
   • Used for: Wi-Fi, Bluetooth, AM/FM radio.
   • Range: Short to medium distances.
   • Can penetrate walls and buildings.

2. Microwaves:
   • Used for: Long-distance communication, satellite links, mobile towers.
   • Requires line-of-sight (no obstacles between antennas).
   • Used in: Cellular networks, satellite TV.

3. Infrared:
   • Used for: Very short-range communication.
   • Cannot penetrate walls.
   • Example: TV remote controls, some file transfers between phones.

Choice depends on: Cost, speed, distance, and environment.`
      },
      {
        id: 6,
        question: "Write short notes on network devices.",
        answer: `Network Devices:

1. Hub:
   • Basic device that connects multiple computers in a network.
   • Sends data to ALL connected devices (broadcasting).
   • Inefficient — creates unnecessary traffic.
   • No intelligence — cannot filter or direct data.
   • Mostly replaced by switches.

2. Switch:
   • Intelligent version of a hub.
   • Sends data ONLY to the specific device it is intended for.
   • Uses MAC addresses to identify devices.
   • Makes the network faster and more efficient.
   • Most common device in modern LANs.

3. Router:
   • Connects two or more DIFFERENT networks (e.g., home network ↔ Internet).
   • Directs data packets to their correct destination using IP addresses.
   • Provides NAT (Network Address Translation) and DHCP.
   • Supports both wired and wireless connections.
   • Example: Your home Wi-Fi router.

4. Modem:
   • Converts digital data → analog signals (for transmission over phone lines).
   • Converts analog signals → digital data (for receiving).
   • Connects your computer to the ISP (Internet Service Provider).
   • Types: DSL modem, Cable modem, Fiber modem.

5. Bridge:
   • Connects two separate LANs.
   • Filters traffic between them using MAC addresses.
   • Reduces network congestion.

6. Gateway:
   • Acts as a "translator" between networks using different protocols.
   • Connects two networks with different architectures.
   • Example: Connecting a company's internal network to the internet.

7. Access Point (AP):
   • Wireless device that allows Wi-Fi devices to connect to a wired network.
   • Extends wireless coverage.
   • Used in offices, airports, malls.

8. Repeater:
   • Amplifies and regenerates weak signals.
   • Extends the range of a network.
   • Used when cables are very long.`
      },
      {
        id: 7,
        question: "Define data communication and transmission modes.",
        answer: `Definition:
• Data communication is the process of transferring data between two or more devices through a transmission medium (wire or wireless).

Components of Data Communication:
   • Sender — Device that sends data.
   • Receiver — Device that receives data.
   • Message — The data being transmitted.
   • Medium — The path (cable, wireless) through which data travels.
   • Protocol — Rules governing data transmission.

Transmission Modes:

1. Simplex Mode:
   • Communication is ONE-WAY only (unidirectional).
   • Only one device can send; the other can only receive.
   • Examples:
     - Keyboard → Computer (keyboard only sends data).
     - Radio/TV broadcast (station sends, you only receive).
     - Traffic signal.
   • Advantage: Simple and cheap.
   • Disadvantage: No feedback or two-way communication.

2. Half-Duplex Mode:
   • Communication is TWO-WAY, but only ONE direction at a time.
   • When one device sends, the other must wait.
   • Examples:
     - Walkie-Talkie (press button to talk, release to listen).
     - Intercom systems.
   • Advantage: Two-way communication possible.
   • Disadvantage: Cannot send and receive simultaneously.

3. Full-Duplex Mode:
   • Communication is TWO-WAY simultaneously (both directions at the same time).
   • Both devices can send and receive data at the same time.
   • Examples:
     - Telephone call (both parties talk and listen simultaneously).
     - Video call (Zoom, Teams).
     - Internet browsing.
   • Advantage: Fastest and most efficient mode.
   • Disadvantage: More complex and expensive to implement.`
      },
      {
        id: 8,
        question: "Explain the OSI reference model.",
        answer: `Definition:
• The OSI (Open Systems Interconnection) model is a conceptual framework by ISO (International Organization for Standardization).
• It explains how data moves from one computer to another through a network.
• Divided into 7 layers, each with a specific function.

Seven Layers of OSI Model:

1. Physical Layer (Layer 1):
   • Deals with physical hardware: cables, connectors, signals.
   • Converts data into electrical/optical signals (raw bits: 0s and 1s).
   • Defines cable types, pin layouts, voltages.
   • Devices: Hubs, Repeaters, Cables.

2. Data Link Layer (Layer 2):
   • Organizes raw bits into "frames."
   • Handles physical addressing using MAC addresses.
   • Error detection and correction.
   • Devices: Switches, Bridges.

3. Network Layer (Layer 3):
   • Handles logical addressing using IP addresses.
   • Decides the best path for data (routing).
   • Breaks data into "packets."
   • Devices: Routers.
   • Protocol: IP (Internet Protocol).

4. Transport Layer (Layer 4):
   • Ensures reliable data delivery from end to end.
   • Breaks data into "segments."
   • Handles error recovery, flow control, and data re-ordering.
   • Protocols: TCP (reliable), UDP (fast but unreliable).

5. Session Layer (Layer 5):
   • Starts, manages, and ends sessions (connections) between devices.
   • Handles authentication and reconnection.
   • Like the "operator" in a phone call.

6. Presentation Layer (Layer 6):
   • Translates data into a format the application can understand.
   • Handles data formatting, encryption, and compression.
   • Formats: JPEG, MP3, SSL/TLS encryption.

7. Application Layer (Layer 7):
   • The layer users interact with directly.
   • Provides network services to user applications.
   • Protocols: HTTP (web), SMTP (email), FTP (file transfer), DNS.

Purpose:
   • Helps different manufacturers' devices work together.
   • Helps technicians troubleshoot by identifying which layer has the problem.`
      },
      {
        id: 9,
        question: "Define network protocol with examples.",
        answer: `Definition:
• A network protocol is a set of formal rules that determine how data is transmitted, received, and processed between devices on a network.
• Without protocols, computers would send signals that others couldn't understand.

Common Network Protocols:

1. HTTP (HyperText Transfer Protocol):
   • Used for accessing websites.
   • Transfers web pages from server to browser.
   • HTTPS is the secure, encrypted version.

2. TCP (Transmission Control Protocol):
   • Ensures data is delivered reliably and in correct order.
   • Connection-oriented — establishes connection before sending.
   • Used when accuracy is important (web browsing, email).

3. IP (Internet Protocol):
   • Assigns addresses (IP addresses) to devices.
   • Routes data packets to the correct destination.
   • Works with TCP (together called TCP/IP).

4. FTP (File Transfer Protocol):
   • Used for transferring files between computers over a network.
   • Allows upload and download of files.

5. SMTP (Simple Mail Transfer Protocol):
   • Used for sending emails from sender to mail server.
   • Works with POP3/IMAP for receiving emails.

6. DNS (Domain Name System):
   • Translates domain names (www.google.com) into IP addresses.
   • Acts as the "phonebook" of the internet.

7. DHCP (Dynamic Host Configuration Protocol):
   • Automatically assigns IP addresses to devices on a network.

8. UDP (User Datagram Protocol):
   • Fast but unreliable — no error checking or delivery guarantee.
   • Used for video streaming, online gaming, live broadcasts.

9. SSH (Secure Shell):
   • Provides secure, encrypted remote access to computers.

10. ICMP (Internet Control Message Protocol):
    • Used for network diagnostics.
    • Example: "ping" command uses ICMP to test connectivity.`
      },
      {
        id: 10,
        question: "Explain WWW, URL and DNS.",
        answer: `Three Pillars of Internet Navigation:

1. WWW (World Wide Web):

   Definition:
   • A collection of billions of web pages linked together by hyperlinks.
   • It is a SERVICE that runs on the Internet (not the Internet itself).

   Features:
   • Accessed using a web browser (Chrome, Firefox, Safari).
   • Pages written in HTML (HyperText Markup Language).
   • Pages connected through hyperlinks.
   • Invented by Tim Berners-Lee in 1989.
   • Contains text, images, videos, and interactive content.

2. URL (Uniform Resource Locator):

   Definition:
   • The specific address of any resource (webpage, image, video) on the internet.
   • Every resource has a unique URL.

   Structure:
   • Protocol://Domain Name/Path
   • Example: https://www.google.com/search?q=computer
     - https → Protocol (secure).
     - www.google.com → Domain Name.
     - /search → Path (specific page).
     - ?q=computer → Query (search term).

   Purpose:
   • Tells the browser exactly WHERE to find the requested resource.

3. DNS (Domain Name System):

   Definition:
   • Translates human-friendly domain names into computer-friendly IP addresses.

   How It Works:
   • You type "www.google.com" in the browser.
   • DNS looks up this name and finds the IP address (e.g., 142.250.190.46).
   • Browser connects to that IP address to load the website.

   Why It's Needed:
   • Computers communicate using numbers (IP addresses).
   • Humans find names easier to remember than numbers.

   Analogy:
   • DNS = Phonebook of the Internet (name → number).`
      },
      {
        id: 11,
        question: "Explain types of computer networks and their applications.",
        answer: `Types of Networks and Their Applications:

1. LAN (Local Area Network):
   • Area: Home, office, school building.
   • Applications:
     - Sharing files and printers in an office.
     - Home Wi-Fi for connecting phones, laptops, smart TVs.
     - Computer labs in schools and colleges.
     - Small business networks.

2. MAN (Metropolitan Area Network):
   • Area: City or large campus.
   • Applications:
     - Cable TV network covering a whole city.
     - University campus connecting multiple buildings.
     - City government connecting departments.
     - City-wide public Wi-Fi.

3. WAN (Wide Area Network):
   • Area: Country, continent, or worldwide.
   • Applications:
     - The Internet (largest WAN) — global communication.
     - Banking networks connecting branches across the country.
     - Multinational companies connecting offices worldwide.
     - Cloud computing services (AWS, Google Cloud).
     - International e-commerce.

4. VPN (Virtual Private Network):
   • Area: Over the Internet (virtual).
   • Applications:
     - Employees securely accessing office network from home.
     - Bypassing geographic restrictions on content.
     - Protecting privacy on public Wi-Fi.
     - Secure communication for businesses.

5. SAN (Storage Area Network):
   • Area: Data centers.
   • Applications:
     - Large-scale data storage for cloud companies.
     - Connecting multiple servers to shared storage.
     - Backup and disaster recovery systems.

6. PAN (Personal Area Network):
   • Area: Few meters around a person.
   • Applications:
     - Bluetooth headset connected to phone.
     - Smartwatch syncing with smartphone.
     - Wireless keyboard/mouse connected to laptop.`
      },
      {
        id: 12,
        question: "Discuss the OSI reference model and its seven layers with functions.",
        answer: `OSI Model — Seven Layers (Bottom to Top):

Layer 1: Physical Layer
   • Function: Transmits raw binary data (0s and 1s) over the medium.
   • Deals with: Cables, connectors, electrical signals, voltages.
   • Devices: Hubs, Repeaters, Cables (Ethernet, Fiber Optic).
   • Example: Sending electrical pulses through a copper cable.

Layer 2: Data Link Layer
   • Function: Organizes bits into "frames" and handles physical addressing.
   • Uses MAC addresses to identify devices on the same network.
   • Error detection using checksums.
   • Sub-layers: LLC (Logical Link Control) and MAC (Media Access Control).
   • Devices: Switches, Bridges.

Layer 3: Network Layer
   • Function: Handles logical addressing (IP addresses) and routing.
   • Decides the best path for data packets to travel.
   • Breaks data into "packets."
   • Devices: Routers.
   • Protocol: IP, ICMP.

Layer 4: Transport Layer
   • Function: Ensures reliable end-to-end data delivery.
   • Breaks data into "segments."
   • Error recovery: re-sends lost segments.
   • Flow control: prevents overwhelming the receiver.
   • Protocols: TCP (reliable, ordered) and UDP (fast, unordered).

Layer 5: Session Layer
   • Function: Manages sessions (connections) between two devices.
   • Starts, maintains, and terminates sessions.
   • Handles authentication and authorization.
   • Example: Maintaining a login session during online banking.

Layer 6: Presentation Layer
   • Function: Translates, formats, encrypts, and compresses data.
   • Converts data between application format and network format.
   • Encryption/Decryption: SSL/TLS for secure communication.
   • Formats: JPEG, GIF, MP3, ASCII, EBCDIC.

Layer 7: Application Layer
   • Function: Provides network services directly to user applications.
   • The ONLY layer users interact with.
   • Protocols: HTTP (web), SMTP (email), FTP (file transfer), DNS (name resolution).
   • Example: Web browser, email client, file sharing.

Memory Aid: "Please Do Not Throw Sausage Pizza Away" (Physical → Application).`
      },
      {
        id: 13,
        question: "Explain the role of network protocols in data communication.",
        answer: `Definition:
• Network protocols are sets of rules that govern how data is formatted, transmitted, and received across a network.
• They ensure different devices and systems can communicate reliably.

Role of Protocols in Data Communication:

1. Data Formatting:
   • Protocols define how data is structured into packets.
   • Each packet has a header (address info) and payload (actual data).
   • Ensures the receiver can understand the data format.

2. Addressing:
   • IP protocol assigns unique addresses to every device.
   • Ensures data reaches the correct destination.
   • IPv4 (e.g., 192.168.1.1) and IPv6 (for more addresses).

3. Routing:
   • Protocols determine the best path for data to travel.
   • Routers use routing protocols (OSPF, BGP) to find optimal routes.

4. Error Detection & Correction:
   • Protocols check if data arrived correctly.
   • TCP uses checksums and acknowledgments.
   • If data is corrupted or lost, it is re-sent.

5. Flow Control:
   • Prevents the sender from overwhelming the receiver.
   • TCP adjusts sending speed based on receiver's capacity.

6. Connection Management:
   • TCP uses a "three-way handshake" to establish connection:
     - SYN → SYN-ACK → ACK.
   • Ensures both devices are ready before data transfer begins.

7. Security:
   • Protocols like HTTPS, SSL/TLS encrypt data during transmission.
   • Prevents eavesdropping and tampering.

8. Multiplexing:
   • Allows multiple applications to use the network simultaneously.
   • Port numbers identify different services (HTTP = 80, HTTPS = 443).

Key Protocols and Their Roles:
   • TCP — Reliable, ordered data delivery.
   • UDP — Fast, unreliable delivery (streaming, gaming).
   • HTTP/HTTPS — Web page access.
   • FTP — File transfer.
   • SMTP — Email sending.
   • DNS — Domain name to IP address resolution.
   • DHCP — Automatic IP address assignment.

Key Point:
• Without protocols, network communication would be chaotic and unreliable.`
      },
      {
        id: 14,
        question: "Explain the concept of IP addressing and subnetting.",
        answer: `A) IP Addressing:

Definition:
• An IP (Internet Protocol) address is a unique numerical label assigned to every device connected to a network.
• It identifies the device and its location on the network.

Types of IP Addresses:

1. IPv4 (Internet Protocol Version 4):
   • Format: Four numbers separated by dots (e.g., 192.168.1.1).
   • Each number ranges from 0 to 255.
   • Total: About 4.3 billion unique addresses.
   • Problem: Running out of addresses due to internet growth.

2. IPv6 (Internet Protocol Version 6):
   • Format: Eight groups of hexadecimal numbers (e.g., 2001:0db8:85a3::8a2e:0370:7334).
   • Total: 340 undecillion addresses (practically unlimited).
   • Designed to replace IPv4.

Classes of IPv4 Addresses:
   • Class A: 1.0.0.0 to 126.0.0.0 — Large networks.
   • Class B: 128.0.0.0 to 191.255.0.0 — Medium networks.
   • Class C: 192.0.0.0 to 223.255.255.0 — Small networks.
   • Class D: 224.0.0.0 to 239.255.255.255 — Multicasting.
   • Class E: 240.0.0.0 to 255.255.255.255 — Reserved.

Types Based on Scope:
   • Public IP — Unique on the internet, assigned by ISP.
   • Private IP — Used within a local network (e.g., 192.168.x.x).
   • Static IP — Permanently assigned, does not change.
   • Dynamic IP — Temporarily assigned by DHCP, can change.

B) Subnetting:

Definition:
• Subnetting is dividing a large network into smaller sub-networks (subnets).

Purpose:
   • Efficient use of IP addresses.
   • Improved network performance (less broadcast traffic).
   • Better security (isolate departments).
   • Easier management.

How It Works:
   • Uses a Subnet Mask to divide IP address into:
     - Network part — Identifies the network.
     - Host part — Identifies the device.
   • Example: IP 192.168.1.10, Subnet Mask 255.255.255.0
     - Network: 192.168.1.0
     - Host: .10
     - This subnet can have 254 devices.

Common Subnet Masks:
   • 255.0.0.0 (/8) — Class A.
   • 255.255.0.0 (/16) — Class B.
   • 255.255.255.0 (/24) — Class C.`
      },
      {
        id: 15,
        question: "Discuss the applications and services of the Internet.",
        answer: `Definition:
• The Internet is a global network of interconnected computers that provides various services and applications to billions of users.

Major Internet Services and Applications:

1. World Wide Web (WWW):
   • Collection of billions of web pages linked by hyperlinks.
   • Accessed through web browsers (Chrome, Firefox, Safari).
   • Uses HTTP/HTTPS protocol.

2. Email (Electronic Mail):
   • Sending and receiving messages electronically.
   • Protocols: SMTP (send), POP3/IMAP (receive).
   • Examples: Gmail, Outlook, Yahoo Mail.

3. File Transfer (FTP):
   • Uploading and downloading files between computers.
   • Secure version: SFTP.

4. Social Media:
   • Platforms for communication, sharing, and networking.
   • Examples: Facebook, Instagram, Twitter, LinkedIn.

5. E-Commerce:
   • Buying and selling goods/services online.
   • Examples: Amazon, Flipkart, eBay.
   • Includes online banking and digital payments (UPI, PayPal).

6. Video Conferencing:
   • Real-time video and audio communication.
   • Examples: Zoom, Google Meet, Microsoft Teams.

7. Cloud Services:
   • Online storage, computing, and software.
   • Examples: Google Drive, Dropbox, AWS, Microsoft 365.

8. Online Education (E-Learning):
   • Online courses, virtual classrooms.
   • Examples: Coursera, Khan Academy, Udemy.

9. Entertainment:
   • Streaming music and videos (Netflix, YouTube, Spotify).
   • Online gaming (multiplayer games).

10. Search Engines:
    • Find information from billions of web pages.
    • Examples: Google, Bing, DuckDuckGo.

11. VoIP (Voice over Internet Protocol):
    • Making phone calls over the internet.
    • Examples: WhatsApp calls, Skype, Google Voice.

12. Online Banking:
    • Managing bank accounts, transfers, bill payments online.

13. Telemedicine:
    • Doctor consultations via video call.
    • Examples: Practo, Teladoc.

Key Point:
• The internet has transformed every aspect of life — communication, education, business, healthcare, and entertainment.`
      }
    ]
  },
  {
    id: "unit6",
    title: "Computer Security",
    icon: "🔒",
    color: "from-red-500 to-rose-600",
    questions: [
      {
        id: 1,
        question: "Define computer security and security threats.",
        answer: `Definition:
• Computer security (cybersecurity) is the practice of protecting computer systems, networks, and data from unauthorized access, damage, or theft.
• It involves tools, policies, and practices to keep information safe.

Types of Security Threats:

1. Natural Threats:
   • Caused by natural disasters.
   • Examples: Floods, earthquakes, fires, lightning, power outages.
   • Can physically damage hardware and destroy data.

2. Human Threats:
   a) Intentional:
      • Hackers who try to break into systems.
      • Disgruntled employees stealing or deleting data.
      • Cybercriminals spreading malware.
   b) Unintentional:
      • Employees accidentally deleting important files.
      • Using weak passwords.
      • Clicking on phishing links by mistake.

3. Software Threats:
   • Viruses — Attach to files and spread.
   • Worms — Self-replicate across networks.
   • Trojans — Disguise as useful programs.
   • Ransomware — Lock files and demand payment.
   • Spyware — Secretly monitor user activity.
   • Adware — Display unwanted advertisements.

4. Based on Origin:
   • Internal Threats — From within the organization (employees, contractors).
   • External Threats — From outside (hackers, cybercriminals).

Importance of Understanding Threats:
   • First step toward building strong defenses.
   • Helps organizations assess risks and prioritize security measures.
   • Enables creation of security policies and incident response plans.`
      },
      {
        id: 2,
        question: "Differentiated between security threats and security attacks.",
        answer: `Differences Between Security Threats and Security Attacks:

1. Definition:
   • Security Threat — A potential danger that COULD exploit a weakness in a system.
   • Security Attack — An actual action taken to exploit that weakness.

2. Nature:
   • Threat — A possibility (something that "could" happen).
   • Attack — A reality (something that "has happened" or "is happening").

3. Example:
   • Threat — The existence of hackers on the internet is a threat to your bank account.
   • Attack — A hacker actually breaking into the bank's system and stealing data.

4. Categories of Threats:
   • Natural — Floods, earthquakes, fires.
   • Human — Hackers, careless employees.
   • Software — Viruses, worms, malware.

5. Categories of Attacks:
   a) Active Attacks:
      • Attacker modifies or disrupts data.
      • Examples:
        - Injecting a virus into a system.
        - Changing a bank balance.
        - DDoS (flooding a website with traffic).
        - Man-in-the-Middle (altering messages in transit).

   b) Passive Attacks:
      • Attacker only observes and steals data WITHOUT changing it.
      • Examples:
        - Eavesdropping on network communication.
        - Monitoring email traffic.
        - Packet sniffing (capturing data packets).

6. Relationship:
   • A threat is the POTENTIAL for harm.
   • An attack is the REALIZATION of that potential.
   • Security measures aim to prevent threats from becoming attacks.

7. Prevention:
   • Threats — Identified through risk assessment.
   • Attacks — Prevented through firewalls, encryption, IDS, and security policies.`
      },
      {
        id: 3,
        question: "Explain types of malicious software.",
        answer: `Definition:
• Malicious software ("malware") is any program designed to harm, exploit, or damage a computer system.

Types of Malware:

1. Virus:
   • Attaches to legitimate files and spreads when the file is opened.
   • Needs human action to spread (opening an email, running a file).
   • Effects: Corrupts files, deletes data, slows system.
   • Spreads via: Email attachments, USB drives, downloads.

2. Worm:
   • Self-replicating program that spreads across networks automatically.
   • Does NOT need a host file or human action.
   • Effects: Consumes bandwidth, crashes networks, slows systems.
   • Example: ILOVEYOU worm (2000) caused billions in damage.

3. Trojan Horse:
   • Disguises itself as a useful or harmless program.
   • Does NOT replicate itself.
   • Creates "backdoors" for hackers to access the system remotely.
   • Example: Free game download that secretly steals passwords.

4. Ransomware:
   • Encrypts (locks) user's files with a key.
   • Demands money (ransom) to unlock them.
   • Very dangerous and increasingly common.
   • Example: WannaCry (2017) affected 200,000+ computers worldwide.

5. Spyware:
   • Secretly monitors user activity without their knowledge.
   • Collects personal information: browsing habits, passwords, credit card numbers.
   • Sends collected data to the attacker.

6. Adware:
   • Displays unwanted advertisements and pop-ups.
   • Can slow down the computer.
   • Sometimes bundled with free software downloads.

7. Keylogger:
   • Records every keystroke the user types.
   • Captures passwords, messages, and sensitive information.
   • Can be software or hardware-based.

8. Rootkit:
   • Hides deep inside the operating system.
   • Gives the attacker full control of the system.
   • Very difficult to detect and remove.

9. Logic Bomb:
   • Malicious code that activates when a specific condition is met.
   • Example: A program that deletes files on a certain date.`
      },
      {
        id: 4,
        question: "Write short notes on cryptography.",
        answer: `Definition:
• Cryptography is the science of securing information by converting it into an unreadable format.
• Only authorized parties can read the original message.

Key Terms:
   • Plaintext — Original, readable message.
   • Ciphertext — Scrambled, unreadable message.
   • Encryption — Process of converting plaintext → ciphertext.
   • Decryption — Process of converting ciphertext → plaintext.
   • Key — A secret code used for encryption and decryption.

Types of Cryptography:

1. Symmetric Key Cryptography:
   • Same key used for BOTH encryption and decryption.
   • Fast and efficient.
   • Problem: Key must be shared securely (if intercepted, data is compromised).
   • Examples: AES (Advanced Encryption Standard), DES.

2. Asymmetric Key Cryptography:
   • Uses TWO different keys:
     - Public Key — Shared with everyone (for encryption).
     - Private Key — Kept secret (for decryption).
   • More secure because the private key is never shared.
   • Slower than symmetric.
   • Examples: RSA, ECC (Elliptic Curve Cryptography).

3. Hash Functions:
   • Converts data into a fixed-length "hash" value.
   • One-way — cannot be reversed to get original data.
   • Used for verifying data integrity (passwords, file integrity).
   • Examples: SHA-256, MD5.

Applications:
   • Online Banking — HTTPS encrypts transactions.
   • Messaging Apps — End-to-end encryption (WhatsApp, Signal).
   • Digital Signatures — Verify sender identity.
   • Email Encryption — Protects sensitive emails.
   • VPNs — Encrypts internet traffic.

Key Point:
• Cryptography is the backbone of digital security — it ensures that even if data is intercepted, it cannot be read.`
      },
      {
        id: 5,
        question: "Define digital signature and its importance.",
        answer: `Definition:
• A digital signature is an electronic equivalent of a handwritten signature.
• It uses cryptography to verify the authenticity and integrity of a digital message or document.

How It Works:

Step 1: Signing:
   • The sender creates a "hash" (unique fingerprint) of the document.
   • The hash is encrypted using the sender's PRIVATE key.
   • This encrypted hash IS the digital signature.
   • The signature is attached to the document and sent.

Step 2: Verification:
   • The receiver uses the sender's PUBLIC key to decrypt the signature.
   • The receiver also creates their own hash of the received document.
   • If both hashes match → Document is authentic and unaltered.
   • If hashes don't match → Document was tampered with.

Importance of Digital Signatures:

1. Authentication:
   • Proves the message truly came from the claimed sender, not an imposter.
   • Uses public-private key pairs for verification.

2. Integrity:
   • Ensures the document was NOT altered after signing.
   • Even one character change makes the signature invalid.

3. Non-Repudiation:
   • The sender CANNOT deny sending the message.
   • The signature is uniquely tied to their private key.

4. Legal Validity:
   • Digitally signed documents are legally binding in many countries.
   • Used for contracts, government filings, financial transactions.

Applications:
   • Legal contracts and agreements.
   • Financial transactions and banking.
   • Email security (S/MIME, PGP).
   • Government documents and e-filing.
   • Software distribution (verifying software is genuine).`
      },
      {
        id: 6,
        question: "Explain the function of firewall in network security.",
        answer: `Definition:
• A firewall is a network security system that monitors and controls incoming and outgoing network traffic based on security rules.
• Acts as a barrier between a trusted internal network and untrusted external networks (Internet).

Functions of a Firewall:

1. Packet Filtering:
   • Examines each data packet trying to enter or leave the network.
   • Allows or blocks packets based on rules (IP address, port number, protocol).
   • Fast but basic level of protection.

2. Stateful Inspection:
   • Tracks active connections and makes decisions based on context.
   • Remembers whether a connection was initiated internally.
   • More intelligent than simple packet filtering.

3. Proxy Service:
   • Acts as an intermediary between internal and external networks.
   • Receives requests from internal users, forwards to internet, returns results.
   • Hides the internal network's identity.

4. Application-Level Gateway:
   • Filters traffic at the application level.
   • Inspects content of specific applications (web, email, FTP).
   • Can block specific content or malicious scripts.

Types of Firewalls:

1. Hardware Firewall:
   • Physical device placed between network and internet.
   • Used in organizations and data centers.
   • Example: Cisco ASA, Fortinet.

2. Software Firewall:
   • Program installed on the computer.
   • Monitors traffic for that specific device.
   • Example: Windows Firewall, Norton Firewall.

3. Cloud Firewall:
   • Hosted in the cloud, protects cloud infrastructure.
   • Example: AWS WAF, Cloudflare.

Key Point:
• Firewalls are the FIRST line of defense in network security.
• They block unauthorized access while allowing legitimate traffic.`
      },
      {
        id: 7,
        question: "Describe user authentication mechanisms.",
        answer: `Definition:
• User authentication is the process of verifying the identity of a person trying to access a system.
• It answers: "Are you really who you claim to be?"

Three Factors of Authentication:

1. Something You KNOW:
   • Based on knowledge only the user should have.
   • Examples:
     - Passwords.
     - PIN numbers.
     - Security questions ("What is your mother's maiden name?").
   • Advantage: Simple and widely used.
   • Disadvantage: Can be guessed, stolen, or forgotten.

2. Something You HAVE:
   • Based on a physical object the user possesses.
   • Examples:
     - Smartphone (receives OTP via SMS).
     - Security USB key (hardware token).
     - Smart card / ID card.
     - Authentication app (Google Authenticator).
   • Advantage: Harder to steal than a password.
   • Disadvantage: Device can be lost or stolen.

3. Something You ARE (Biometrics):
   • Based on unique physical characteristics.
   • Examples:
     - Fingerprint scanner.
     - Facial recognition.
     - Iris/retina scan.
     - Voice recognition.
   • Advantage: Very difficult to fake or steal.
   • Disadvantage: Expensive, privacy concerns, can't be "reset" if compromised.

Multi-Factor Authentication (MFA):
   • Requires TWO or MORE factors for login.
   • Example: Password (know) + OTP on phone (have).
   • Much more secure — even if password is stolen, account is still protected.

Two-Factor Authentication (2FA):
   • Subset of MFA — uses exactly two factors.
   • Most common: Password + SMS code or App code.

Key Point:
• Authentication is the first line of defense for protecting user accounts and sensitive data.
• MFA significantly reduces the risk of unauthorized access.`
      },
      {
        id: 8,
        question: "Explain the concept of intrusion detection systems (IDS).",
        answer: `Definition:
• An Intrusion Detection System (IDS) is a security tool that monitors network traffic or system activity for suspicious behavior or policy violations.
• It acts like a "security camera" or "burglar alarm" inside the network.

Purpose:
   • Detects unauthorized access attempts.
   • Alerts administrators about potential security breaches.
   • Provides visibility into network health and safety.

Types of IDS:

1. Signature-Based IDS (SIDS):
   • Compares network traffic against a database of known attack patterns ("signatures").
   • Very effective at detecting known threats.
   • Limitation: Cannot detect new, unknown attacks (zero-day attacks).
   • Similar to how antivirus uses virus signatures.

2. Anomaly-Based IDS (AIDS):
   • Learns what "normal" behavior looks like on the network.
   • Flags anything that deviates from normal as suspicious.
   • Can detect new, previously unknown attacks.
   • Limitation: May generate false alarms (legitimate unusual activity flagged as threat).
   • Example: A user who normally checks email suddenly downloading the entire database at 3 AM.

Based on Deployment:

1. Network-Based IDS (NIDS):
   • Monitors all traffic flowing through the network.
   • Placed at strategic points (entry/exit of network).
   • Analyzes packets for malicious patterns.

2. Host-Based IDS (HIDS):
   • Installed on individual computers/servers.
   • Monitors system logs, file changes, and processes on that specific host.

IDS vs. Firewall:
   • Firewall = "Lock on the door" (prevents entry).
   • IDS = "Security camera" (monitors and alerts).

IDS vs. IPS (Intrusion Prevention System):
   • IDS = Detects and ALERTS (passive).
   • IPS = Detects and BLOCKS (active — takes action automatically).

Importance:
   • Provides early warning of security breaches.
   • Helps security teams respond quickly to minimize damage.
   • Required for regulatory compliance in many industries.`
      },
      {
        id: 9,
        question: "Define security policy in an organization.",
        answer: `Definition:
• A security policy is a formal written document that outlines rules, laws, and practices for protecting an organization's technology and information assets.
• It serves as a "rulebook" for all employees and management.

Purpose:
   • Provides clear instructions on what is allowed and what is not.
   • Ensures everyone follows the same security standards.
   • Creates a legal framework for enforcement.

Key Components of a Security Policy:

1. Acceptable Use Policy:
   • Defines how employees can use company computers, internet, and email.
   • Example: "Do not use work laptops for personal shopping."

2. Password Policy:
   • Rules for creating and managing passwords.
   • Example: "Passwords must be at least 12 characters, changed every 90 days."

3. Access Control Policy:
   • Defines who can access which data and systems.
   • Based on roles and responsibilities.
   • Example: "Only HR staff can access employee salary data."

4. Data Protection Policy:
   • Rules for handling sensitive data (encryption, storage, sharing).
   • Example: "All sensitive files must be encrypted before sharing."

5. Incident Response Policy:
   • Steps to follow when a security breach occurs.
   • Who to contact, how to contain the breach, how to recover.

6. Backup Policy:
   • Schedule and methods for data backup.
   • Example: "Critical data must be backed up daily to cloud storage."

7. Remote Work Policy:
   • Security rules for employees working from home.
   • VPN usage, secure Wi-Fi, device management.

Importance:
   • Ensures consistent security across the organization.
   • Provides a basis for disciplinary action if rules are broken.
   • Helps meet legal and regulatory compliance requirements.
   • Reduces risk of data breaches and cyberattacks.`
      },
      {
        id: 10,
        question: "Explain the importance of security awareness.",
        answer: `Definition:
• Security awareness means educating employees and users about cyber threats and how to avoid them.
• People are often the weakest link in security — awareness turns them into the strongest defense.

Why Security Awareness Is Important:

1. Human Error Is the #1 Cause of Breaches:
   • Most cyberattacks succeed because someone clicked a phishing link, used a weak password, or shared sensitive info carelessly.
   • Awareness training prevents these mistakes.

2. Recognizing Phishing Attacks:
   • Phishing emails look real but are fake (mimicking banks, companies).
   • Trained employees can spot red flags: suspicious sender, urgent tone, wrong URLs.

3. Strong Password Practices:
   • Employees learn to create strong, unique passwords.
   • Never share passwords with anyone.
   • Use password managers and enable MFA.

4. Safe Internet Usage:
   • Avoid downloading software from unknown sources.
   • Don't plug unknown USB drives into company computers.
   • Be cautious on public Wi-Fi networks.

5. Data Protection:
   • Understanding how to handle sensitive data properly.
   • Knowing what to encrypt, what not to share, and where to store files.

6. Reporting Suspicious Activity:
   • Trained employees report unusual emails, pop-ups, or system behavior immediately.
   • Early reporting can stop an attack before it spreads.

7. Compliance:
   • Many regulations (GDPR, HIPAA) REQUIRE security awareness training.
   • Organizations can face fines if employees are not trained.

What Awareness Programs Teach:
   • How to identify phishing emails and social engineering.
   • Creating and managing strong passwords.
   • Safe browsing and email practices.
   • Proper data handling and privacy.
   • Incident reporting procedures.

Key Point:
• Technology alone cannot protect an organization.
• A well-trained employee is the most effective line of defense.
• Security awareness turns every employee from a "risk" into an "asset."`
      },
      {
        id: 11,
        question: "Explain various types of cyber security threats and attacks with examples.",
        answer: `Types of Cybersecurity Threats and Attacks:

1. Phishing:
   • Fake emails or websites that trick users into revealing sensitive information.
   • Example: Email pretending to be from your bank asking to "verify your account."
   • Types: Email phishing, Spear phishing (targeted), Whaling (targeting executives).

2. Malware:
   • Malicious software designed to harm systems.
   • Types: Viruses, Worms, Trojans, Ransomware, Spyware.
   • Example: WannaCry ransomware (2017) locked computers worldwide and demanded Bitcoin.

3. Denial of Service (DoS/DDoS):
   • Flooding a website or server with so much traffic that it crashes.
   • DoS = from one source; DDoS = from thousands of sources.
   • Real users cannot access the service.
   • Example: DDoS attack on GitHub (2018) — 1.35 Tbps of traffic.

4. Man-in-the-Middle (MitM):
   • Attacker secretly intercepts communication between two parties.
   • Can read, modify, or steal data in transit.
   • Example: Intercepting data on public Wi-Fi at a coffee shop.

5. SQL Injection:
   • Attacker inserts malicious SQL code into a website's input field.
   • Can steal, modify, or delete database contents.
   • Example: Entering malicious code in a login form to bypass authentication.

6. Social Engineering:
   • Manipulating people psychologically to reveal confidential information.
   • Example: Calling an employee pretending to be IT support and asking for their password.

7. Password Attack:
   • Brute Force — Trying every possible combination until the right one is found.
   • Dictionary Attack — Using common words and phrases.
   • Credential Stuffing — Using stolen username/password pairs from other breaches.

8. Cross-Site Scripting (XSS):
   • Injecting malicious scripts into websites viewed by other users.
   • Can steal cookies, session tokens, or personal data.

9. Zero-Day Attack:
   • Exploiting a software vulnerability before the developer knows about it.
   • No patch available yet, making it very dangerous.

10. Insider Threat:
    • Attack from within the organization (employee, contractor).
    • Can be intentional (revenge) or unintentional (carelessness).`
      },
      {
        id: 12,
        question: "Discuss malicious software including viruses, worms, and trojans.",
        answer: `1. Computer Viruses:

   Definition:
   • A program that attaches to legitimate files and spreads when the file is opened.
   • Needs human action to spread.

   How They Spread:
   • Email attachments.
   • USB drives.
   • Infected software downloads.
   • File sharing.

   Effects:
   • Corrupts or deletes files.
   • Slows down the system.
   • Crashes the operating system.
   • Steals personal data.

   Types: Boot Sector, File Infector, Macro, Polymorphic.

2. Worms:

   Definition:
   • Standalone self-replicating program that spreads across networks.
   • Does NOT need a host file or human action.

   How They Spread:
   • Exploit network vulnerabilities.
   • Email auto-forwarding.
   • Shared network drives.

   Effects:
   • Consume network bandwidth.
   • Slow down or crash networks.
   • Can carry additional malware payloads.

   Famous Examples:
   • ILOVEYOU (2000) — Spread via email, caused $10 billion damage.
   • Code Red (2001) — Attacked web servers.
   • Conficker (2008) — Infected millions of computers.

3. Trojan Horses:

   Definition:
   • Malware disguised as legitimate or useful software.
   • Does NOT replicate itself.

   How They Spread:
   • Downloaded as free software, games, or tools.
   • Email attachments claiming to be useful files.

   Effects:
   • Creates "backdoors" for hackers to access the system remotely.
   • Steals passwords, banking information.
   • Downloads additional malware.
   • Can take full control of the computer.

   Types:
   • Remote Access Trojan (RAT) — Gives attacker remote control.
   • Banking Trojan — Steals financial information.
   • Downloader Trojan — Downloads other malware.

Prevention for All Three:
   • Install and update antivirus software regularly.
   • Never open unknown email attachments.
   • Download software only from trusted sources.
   • Keep OS and software patched and updated.
   • Use a firewall.
   • Be cautious with USB drives from unknown sources.`
      },
      {
        id: 13,
        question: "Explain cryptography and digital signatures for secure communication.",
        answer: `A) Cryptography:

Definition:
• Science of securing information by converting it into unreadable format.

Process:
   • Plaintext → (Encryption with Key) → Ciphertext.
   • Ciphertext → (Decryption with Key) → Plaintext.

Types:

1. Symmetric Encryption:
   • Same key for encryption and decryption.
   • Fast but key must be shared securely.
   • Example: AES (Advanced Encryption Standard).

2. Asymmetric Encryption:
   • Two keys: Public key (encrypt) + Private key (decrypt).
   • More secure — private key is never shared.
   • Example: RSA algorithm.

3. Hash Functions:
   • One-way conversion to fixed-length hash value.
   • Cannot be reversed.
   • Used for password storage and data integrity.
   • Example: SHA-256, MD5.

Applications:
   • HTTPS — Encrypts web traffic.
   • WhatsApp — End-to-end encryption.
   • VPNs — Encrypts internet connections.

B) Digital Signatures:

Definition:
• Electronic equivalent of a handwritten signature using cryptography.

Process:
   Step 1: Sender creates a hash of the document.
   Step 2: Hash is encrypted with sender's PRIVATE key = Digital Signature.
   Step 3: Document + Signature sent to receiver.
   Step 4: Receiver decrypts signature using sender's PUBLIC key.
   Step 5: Receiver creates their own hash of the document.
   Step 6: If both hashes match → Document is authentic and unaltered.

Three Guarantees:
   • Authentication — Proves the sender's identity.
   • Integrity — Confirms document was not modified.
   • Non-Repudiation — Sender cannot deny sending it.

Applications:
   • Legal contracts.
   • Financial transactions.
   • Software distribution.
   • Government e-filing.
   • Secure email communication.

Together:
   • Cryptography ensures confidentiality (no one can read it).
   • Digital signatures ensure authenticity (it's really from the sender).`
      },
      {
        id: 14,
        question: "Describe firewall, authentication methods and intrusion detection systems.",
        answer: `Three Layers of Security Defense:

1. Firewall — "The Gatekeeper":

   Definition:
   • Monitors and controls network traffic based on security rules.
   • Barrier between internal network and internet.

   Functions:
   • Packet Filtering — Checks each data packet (IP, port, protocol).
   • Stateful Inspection — Tracks active connections for context-based decisions.
   • Proxy Service — Acts as middleman, hides internal network.
   • Application Filtering — Inspects specific application content.

   Types:
   • Hardware Firewall — Physical device (Cisco ASA).
   • Software Firewall — Program on computer (Windows Firewall).
   • Cloud Firewall — Cloud-hosted (Cloudflare, AWS WAF).

2. Authentication Methods — "Identity Check":

   Three Factors:
   a) Something You Know:
      • Passwords, PINs, security questions.
   b) Something You Have:
      • Phone (OTP), smart card, USB security key.
   c) Something You Are:
      • Fingerprint, facial recognition, iris scan.

   Multi-Factor Authentication (MFA):
   • Uses 2+ factors for stronger security.
   • Example: Password + OTP on phone.

3. Intrusion Detection System (IDS) — "The Alarm":

   Definition:
   • Monitors network/system for suspicious activity and alerts administrators.

   Types:
   a) Signature-Based:
      • Matches traffic against known attack patterns.
      • Good for known threats; misses new ones.
   b) Anomaly-Based:
      • Detects deviations from "normal" behavior.
      • Can catch new attacks; may have false alarms.

   Deployment:
   • NIDS — Monitors entire network traffic.
   • HIDS — Monitors individual host/computer.

   IDS vs IPS:
   • IDS = Detect and alert (passive).
   • IPS = Detect and block (active).

Defense-in-Depth Strategy:
   • Firewall blocks at the gate.
   • Authentication verifies identity.
   • IDS monitors inside for anything that slips through.
   • Together, they provide layered protection.`
      },
      {
        id: 15,
        question: "Discuss the importance of security policies and security awareness programs.",
        answer: `A) Security Policies:

Definition:
• Formal written rules for protecting an organization's IT assets and data.

Why They Are Important:

1. Consistency:
   • Ensures all employees follow the same security standards.
   • No confusion about what is allowed and what is not.

2. Legal Protection:
   • Provides a legal basis for disciplinary action if rules are broken.
   • Helps meet regulatory requirements (GDPR, HIPAA, PCI-DSS).

3. Risk Reduction:
   • Clear guidelines reduce the chance of human errors leading to breaches.

4. Incident Response:
   • Defines what to do when a security breach occurs.
   • Who to contact, how to contain, how to recover.

Key Policies:
   • Acceptable Use Policy — How to use company resources.
   • Password Policy — Rules for strong passwords.
   • Access Control — Who can access what data.
   • Data Classification — How to handle sensitive vs. public data.
   • Backup Policy — How often and where to back up data.
   • Remote Work Policy — Security rules for working from home.

B) Security Awareness Programs:

Definition:
• Training programs that educate employees about cyber threats and safe practices.

Why They Are Important:

1. Human Factor:
   • 90%+ of breaches involve human error.
   • Awareness training addresses the weakest link.

2. Phishing Prevention:
   • Employees learn to recognize fake emails and websites.
   • Reduces click rates on phishing by up to 75%.

3. Password Hygiene:
   • Training on creating strong passwords and using MFA.

4. Data Handling:
   • Employees learn proper data storage, sharing, and disposal.

5. Reporting Culture:
   • Employees are encouraged to report suspicious activity immediately.
   • Early reporting prevents small incidents from becoming major breaches.

What Programs Include:
   • Regular training sessions and workshops.
   • Simulated phishing tests.
   • Security newsletters and updates.
   • Posters and reminders in the workplace.
   • Quizzes and assessments.

Summary:
   • Policies = The Rules (what to do).
   • Awareness = The Education (how and why to follow the rules).
   • Together, they create a "culture of security" where everyone takes responsibility.`
      }
    ]
  },
  {
    id: "unit7",
    title: "Contemporary Technology",
    icon: "🚀",
    color: "from-amber-500 to-orange-600",
    questions: [
      {
        id: 1,
        question: "Define Artificial Intelligence (AI) and explain its applications.",
        answer: `Definition:
• Artificial Intelligence (AI) is the branch of computer science that creates machines capable of performing tasks that normally require human intelligence.
• These tasks include learning, reasoning, problem-solving, understanding language, and recognizing images.

Types of AI:

1. Narrow AI (Weak AI):
   • Designed for one specific task.
   • Examples: Siri, Alexa, Google Search, spam filters.

2. General AI (Strong AI):
   • Can perform any intellectual task a human can.
   • Does not exist yet — still theoretical.

3. Super AI:
   • Surpasses human intelligence.
   • Purely hypothetical at this point.

Applications of AI:

1. Virtual Assistants:
   • Siri, Alexa, Google Assistant — understand voice and perform tasks.

2. Self-Driving Cars:
   • Tesla, Waymo — AI navigates roads, detects obstacles, makes driving decisions.

3. Healthcare:
   • AI analyzes X-rays, MRIs to detect diseases like cancer.
   • Drug discovery and personalized treatment plans.

4. Customer Service:
   • AI chatbots answer customer questions 24/7 on websites.
   • Example: ChatGPT, bank helpline bots.

5. Recommendation Systems:
   • Netflix suggests movies based on your watch history.
   • Amazon recommends products based on your purchases.
   • Spotify creates personalized playlists.

6. Fraud Detection:
   • Banks use AI to analyze transactions and flag suspicious activity.

7. Education:
   • AI-powered tutoring systems that adapt to student's learning pace.

8. Manufacturing:
   • Robots perform assembly, quality checking, and packaging.

9. Agriculture:
   • AI-powered drones monitor crop health and predict harvest.

10. Gaming:
    • AI-powered opponents and procedural content generation.`
      },
      {
        id: 2,
        question: "Explain the basic concept of Machine Learning.",
        answer: `Definition:
• Machine Learning (ML) is a subset of AI that gives computers the ability to learn from data without being explicitly programmed.
• Instead of writing specific rules, you feed the computer examples, and it finds patterns on its own.

How It Works:
   • Step 1: Collect training data (large dataset of examples).
   • Step 2: Feed data to a machine learning algorithm.
   • Step 3: Algorithm finds patterns and builds a model.
   • Step 4: Use the model to make predictions on new data.

Types of Machine Learning:

1. Supervised Learning:
   • Model learns from labeled data (input-output pairs).
   • Like learning with a teacher who gives correct answers.
   • Examples:
     - Email spam detection (labeled: spam/not spam).
     - House price prediction (labeled: features → price).
   • Algorithms: Linear Regression, Decision Trees, SVM.

2. Unsupervised Learning:
   • Model learns from unlabeled data (no correct answers given).
   • Finds hidden patterns and groupings on its own.
   • Examples:
     - Customer segmentation (grouping similar buyers).
     - Anomaly detection (finding unusual transactions).
   • Algorithms: K-Means Clustering, Hierarchical Clustering.

3. Reinforcement Learning:
   • Model learns by trial and error.
   • Gets rewards for correct actions and penalties for wrong ones.
   • Like training a dog with treats.
   • Examples:
     - Game-playing AI (AlphaGo, chess engines).
     - Self-driving cars (learning to navigate).
     - Robotics (learning to walk).

Applications:
   • Image recognition (face detection in photos).
   • Speech recognition (Siri, Google Voice).
   • Medical diagnosis (predicting diseases).
   • Recommendation engines (Netflix, Amazon).
   • Language translation (Google Translate).

Key Point:
• Traditional programming: Human writes rules.
• Machine learning: Computer learns rules from data.`
      },
      {
        id: 3,
        question: "Write short notes on Neural Networks.",
        answer: `Definition:
• A Neural Network is a computing system inspired by the structure of the human brain.
• It consists of interconnected nodes (artificial neurons) organized in layers.
• It can learn, recognize patterns, and make decisions.

Structure of a Neural Network:

1. Input Layer:
   • Receives raw data (images, text, numbers).
   • Each input node represents one feature of the data.

2. Hidden Layers:
   • Process the data through mathematical operations.
   • Can have one or many layers.
   • More layers = "Deep" Neural Network = Deep Learning.
   • Each node applies weights, biases, and activation functions.

3. Output Layer:
   • Produces the final result or prediction.
   • Example: "Cat" or "Dog" for image classification.

How It Works:
   • Data enters through input layer.
   • Each connection has a "weight" (importance).
   • Data is multiplied by weights and passed through activation functions.
   • Network adjusts weights through training (backpropagation).
   • Over many iterations, it learns the correct patterns.

Types of Neural Networks:

1. Feedforward Neural Network (FNN):
   • Simplest type — data flows in one direction (input → output).
   • Used for basic classification and regression.

2. Convolutional Neural Network (CNN):
   • Specialized for image processing.
   • Used for: Face recognition, medical imaging, self-driving cars.

3. Recurrent Neural Network (RNN):
   • Processes sequential data (data with order).
   • Used for: Speech recognition, language translation, text generation.

4. Generative Adversarial Network (GAN):
   • Two networks compete: one generates, one evaluates.
   • Used for: Creating realistic images, deepfakes, art generation.

Applications:
   • Image and facial recognition.
   • Voice assistants (Siri, Alexa).
   • Medical diagnosis.
   • Autonomous vehicles.
   • Natural language processing (ChatGPT).

Key Point:
• Neural networks are the foundation of modern AI and deep learning.`
      },
      {
        id: 4,
        question: "Explain the concept of Blockchain technology.",
        answer: `Definition:
• Blockchain is a decentralized, distributed digital ledger that records transactions across many computers.
• Once a transaction is recorded, it cannot be changed or deleted — making it tamper-proof.

How Blockchain Works:

Step 1: A transaction is requested (e.g., "A sends 5 Bitcoin to B").
Step 2: The transaction is broadcast to a peer-to-peer network of computers (nodes).
Step 3: Nodes validate the transaction using algorithms.
Step 4: Verified transaction is combined with others to create a "block."
Step 5: The new block is added to the existing chain of blocks.
Step 6: The transaction is complete and permanently recorded.

Key Features:

1. Decentralized:
   • No single authority controls the data.
   • Data distributed across thousands of computers.
   • No single point of failure.

2. Transparent:
   • All transactions are visible to all participants.
   • Anyone can verify transactions.

3. Immutable:
   • Once recorded, data cannot be altered or deleted.
   • Ensures data integrity and trust.

4. Secure:
   • Uses cryptographic hashing for security.
   • Each block contains the hash of the previous block — chain is linked.
   • Changing one block would require changing all subsequent blocks (nearly impossible).

5. Consensus Mechanism:
   • All nodes must agree on the validity of transactions.
   • Methods: Proof of Work (PoW), Proof of Stake (PoS).

Applications:

1. Cryptocurrency — Bitcoin, Ethereum (digital currency).
2. Supply Chain — Tracking products from manufacturer to consumer.
3. Healthcare — Secure sharing of patient records.
4. Voting — Tamper-proof electronic voting systems.
5. Smart Contracts — Self-executing contracts with terms written in code.
6. Banking — Faster, cheaper international money transfers.
7. Real Estate — Transparent property ownership records.`
      },
      {
        id: 5,
        question: "Define Bitcoin and its working principle.",
        answer: `Definition:
• Bitcoin is the first and most popular cryptocurrency — a digital currency that operates without any central bank or government.
• Created by Satoshi Nakamoto (pseudonym) in 2009.
• Uses blockchain technology for secure, peer-to-peer transactions.

Key Features:

1. Decentralized:
   • No bank or government controls it.
   • Managed by a global network of computers (nodes).

2. Digital:
   • Exists only in digital form — no physical coins or notes.
   • Stored in digital "wallets."

3. Limited Supply:
   • Maximum 21 million Bitcoins can ever exist.
   • This scarcity gives it value (like gold).

4. Anonymous:
   • Users are identified by wallet addresses (alphanumeric codes), not names.
   • Provides privacy in transactions.

Working Principle:

Step 1: User A wants to send Bitcoin to User B.
Step 2: The transaction is broadcast to the Bitcoin network.
Step 3: Network nodes (miners) verify the transaction.
Step 4: Miners solve complex mathematical puzzles to validate the transaction (Proof of Work).
Step 5: Once verified, the transaction is added to a "block."
Step 6: The block is added to the blockchain (permanent record).
Step 7: User B receives the Bitcoin in their wallet.

Mining:
   • Process of verifying transactions and adding them to the blockchain.
   • Miners use powerful computers to solve complex puzzles.
   • As a reward, miners receive new Bitcoins.
   • Mining is how new Bitcoins enter circulation.

Advantages:
   • No middleman (bank) — lower transaction fees.
   • Fast international transfers.
   • Secure and transparent (blockchain).

Disadvantages:
   • Price is very volatile (can change rapidly).
   • Used for illegal activities (dark web).
   • High energy consumption for mining.
   • Not accepted everywhere as payment.`
      },
      {
        id: 6,
        question: "Explain the concept of Internet of Things (IoT).",
        answer: `Definition:
• Internet of Things (IoT) is a network of physical objects ("things") embedded with sensors, software, and connectivity that allows them to collect, share, and exchange data over the internet.
• These "smart" devices can communicate with each other without human intervention.

How IoT Works:

Step 1: Sensors/Devices collect data from the environment (temperature, motion, location).
Step 2: Data is transmitted to the cloud through internet connectivity (Wi-Fi, Bluetooth, cellular).
Step 3: Cloud/Software processes and analyzes the data.
Step 4: Actions are taken based on the analysis (alerts, automation, reports).

Key Components:

1. Sensors/Devices — Collect data (temperature sensors, cameras, GPS).
2. Connectivity — Wi-Fi, Bluetooth, Zigbee, 5G, LoRaWAN.
3. Data Processing — Cloud platforms analyze collected data.
4. User Interface — Apps or dashboards where users view results and control devices.

Applications:

1. Smart Home:
   • Smart lights, thermostats, locks, and speakers.
   • Example: Alexa controlling your lights and AC.

2. Wearables:
   • Fitness trackers and smartwatches.
   • Monitor heart rate, steps, sleep, and calories.
   • Example: Apple Watch, Fitbit.

3. Healthcare:
   • Remote patient monitoring.
   • Smart medical devices that send data to doctors automatically.
   • Example: Glucose monitors for diabetic patients.

4. Smart Cities:
   • Traffic management, smart parking, waste management.
   • Sensors monitor pollution levels, water quality, energy usage.

5. Agriculture:
   • Smart irrigation systems based on soil moisture sensors.
   • Drones for crop monitoring.
   • Automated greenhouses.

6. Industrial IoT (IIoT):
   • Factory automation, predictive maintenance.
   • Sensors detect machine failures before they happen.

7. Transportation:
   • GPS tracking for fleet management.
   • Connected cars sharing traffic data.

Challenges:
   • Security — IoT devices can be hacked.
   • Privacy — Devices collect personal data.
   • Compatibility — Devices from different manufacturers may not work together.`
      },
      {
        id: 7,
        question: "Define Cloud Computing and its service models.",
        answer: `Definition:
• Cloud computing is the delivery of computing services (servers, storage, databases, networking, software) over the internet ("the cloud") instead of using local hardware.
• Users access resources on-demand and pay only for what they use.

Key Characteristics:
   • On-Demand Self-Service — Get resources whenever you need them.
   • Broad Network Access — Accessible from anywhere via internet.
   • Resource Pooling — Resources shared among multiple users.
   • Scalability — Easily increase or decrease resources.
   • Pay-Per-Use — Only pay for what you consume.

Three Service Models:

1. IaaS (Infrastructure as a Service):
   • Provides virtualized computing resources over the internet.
   • User gets: Servers, storage, networking (virtual machines).
   • User manages: OS, applications, data.
   • Provider manages: Physical hardware, networking.
   • Example: Amazon Web Services (AWS EC2), Microsoft Azure, Google Compute Engine.
   • Best for: IT administrators, developers needing full control.

2. PaaS (Platform as a Service):
   • Provides a platform for developers to build and deploy applications.
   • User gets: Development tools, databases, runtime environment.
   • User manages: Applications and data.
   • Provider manages: Hardware, OS, middleware, networking.
   • Example: Google App Engine, Heroku, Microsoft Azure App Service.
   • Best for: Developers who want to focus on coding, not infrastructure.

3. SaaS (Software as a Service):
   • Provides ready-to-use software applications over the internet.
   • User gets: Complete application accessible via browser.
   • User manages: Only their data and settings.
   • Provider manages: Everything (hardware, software, updates, security).
   • Example: Gmail, Google Docs, Microsoft 365, Dropbox, Zoom.
   • Best for: End-users who just want to use software without technical setup.

Deployment Models:
   • Public Cloud — Available to everyone (AWS, Azure, Google Cloud).
   • Private Cloud — Used by a single organization.
   • Hybrid Cloud — Combination of public and private.
   • Community Cloud — Shared by organizations with common needs.

Advantages:
   • Cost savings (no hardware purchase).
   • Accessibility from anywhere.
   • Automatic updates and maintenance.
   • Disaster recovery and backup.
   • Scalability (grow or shrink as needed).`
      },
      {
        id: 8,
        question: "Write short notes on Virtual Reality (VR).",
        answer: `Definition:
• Virtual Reality (VR) is a technology that creates a completely artificial, computer-generated 3D environment.
• Users are fully immersed in this virtual world and can interact with it.
• The real world is completely blocked out.

How It Works:
   • VR Headset — Worn over the eyes, displays 3D images/video.
   • Motion Sensors — Track head and body movements.
   • Controllers — Allow users to interact with virtual objects.
   • Speakers/Headphones — Provide immersive audio.
   • Software — Generates the 3D virtual environment.

Key Features:
   • Full Immersion — User feels "inside" the virtual world.
   • 360° Environment — User can look in any direction.
   • Interactive — User can touch, move, and manipulate virtual objects.
   • Real-time Rendering — Environment responds instantly to user movements.

Equipment:
   • VR Headsets: Meta Quest, HTC Vive, PlayStation VR, Apple Vision Pro.
   • Motion Controllers, Haptic Gloves, Treadmills.

Applications:

1. Gaming:
   • Fully immersive 3D gaming experiences.
   • Example: Beat Saber, Half-Life: Alyx.

2. Education & Training:
   • Virtual classrooms and lab simulations.
   • Medical students practicing surgery in VR.
   • Military training simulations.

3. Healthcare:
   • Pain management and therapy.
   • Treating phobias and PTSD through exposure therapy.
   • Surgical planning and practice.

4. Real Estate:
   • Virtual property tours without physical visits.

5. Tourism:
   • Virtual tours of famous landmarks and museums.

6. Architecture & Design:
   • Walkthrough of buildings before construction.

Advantages:
   • Safe environment for training and practice.
   • Engaging and memorable experiences.
   • Saves time and cost.

Disadvantages:
   • Expensive equipment.
   • Can cause motion sickness.
   • Isolates user from real world.`
      },
      {
        id: 9,
        question: "Write short notes on Augmented Reality (AR).",
        answer: `Definition:
• Augmented Reality (AR) is a technology that overlays digital information (images, text, 3D objects) onto the real-world environment.
• Unlike VR, AR does NOT replace the real world — it enhances it.
• Users see the real world with digital elements added on top.

How It Works:
   • Camera — Captures the real-world environment.
   • Sensors — Detect surfaces, distances, and positions.
   • Software — Processes the environment and adds digital content.
   • Display — Shows the augmented view (phone screen, AR glasses, headset).

Key Features:
   • Real World + Digital Content — Both exist simultaneously.
   • Real-time Interaction — Digital objects respond to real-world changes.
   • No Full Immersion — User remains aware of their surroundings.

Equipment:
   • Smartphones/Tablets — Most common AR devices (camera + screen).
   • AR Glasses: Microsoft HoloLens, Google Glass, Magic Leap.
   • AR Apps: Use phone camera to display AR content.

Applications:

1. Gaming:
   • Pokémon GO — Catch virtual Pokémon in real-world locations.

2. Shopping:
   • IKEA Place — See how furniture looks in your room before buying.
   • Virtual try-on — Try clothes, glasses, makeup virtually.

3. Education:
   • AR textbooks — Point phone at a page to see 3D models.
   • Interactive learning — See 3D anatomy models, solar system, etc.

4. Navigation:
   • Google Maps AR — Walking directions overlaid on real streets.

5. Healthcare:
   • AR-assisted surgery — Surgeons see patient data overlaid during operations.
   • Vein detection — AR helps nurses find veins for injections.

6. Manufacturing:
   • Assembly instructions overlaid on the actual product.
   • Remote assistance — Expert guides worker through AR glasses.

7. Social Media:
   • Snapchat and Instagram filters — AR face filters.

Advantages:
   • Enhances real-world experience.
   • Easy to access (just need a smartphone).
   • Practical for everyday tasks.

Disadvantages:
   • Limited by device capabilities.
   • Privacy concerns (camera always on).
   • Can be distracting.`
      },
      {
        id: 10,
        question: "Explain the impact of emerging technologies on modern society.",
        answer: `Emerging Technologies and Their Impact:

1. Artificial Intelligence (AI):
   • Positive: Automates tasks, improves healthcare diagnosis, enhances customer service.
   • Negative: Job displacement, privacy concerns, algorithmic bias.

2. Internet of Things (IoT):
   • Positive: Smart homes, efficient energy use, better healthcare monitoring.
   • Negative: Security vulnerabilities, data privacy risks, electronic waste.

3. Blockchain:
   • Positive: Secure transactions, transparent records, decentralized finance.
   • Negative: High energy consumption (mining), used for illegal activities.

4. Cloud Computing:
   • Positive: Affordable access to powerful computing, remote work enabled, scalable businesses.
   • Negative: Data security concerns, dependency on internet, vendor lock-in.

5. 5G Technology:
   • Positive: Ultra-fast internet, enables IoT, better video streaming.
   • Negative: Infrastructure cost, health concerns (unproven), security challenges.

6. Virtual & Augmented Reality:
   • Positive: Immersive learning, better training, enhanced entertainment.
   • Negative: Health issues (eye strain, motion sickness), social isolation.

Impact on Key Areas:

Education:
   • Online learning, AR/VR classrooms, personalized AI tutors.
   • Digital divide — not all students have equal access.

Healthcare:
   • AI diagnostics, telemedicine, wearable health monitors.
   • Improved treatment, faster drug discovery.

Employment:
   • New jobs in tech (AI engineers, data scientists).
   • Job losses in repetitive tasks (automation).
   • Need for continuous reskilling.

Communication:
   • Instant global communication.
   • Social media connects billions.
   • Concerns about misinformation and mental health.

Privacy & Security:
   • More data collected about individuals than ever before.
   • Cybercrime is increasing.
   • Need for stronger data protection laws.

Environment:
   • Smart energy management reduces waste.
   • Electronic waste from discarded devices is growing.

Summary:
   • Emerging technologies bring incredible benefits but also new challenges.
   • Society must balance innovation with ethics, privacy, and security.`
      },
      {
        id: 11,
        question: "Explain Artificial Intelligence and Machine Learning with practical applications.",
        answer: `A) Artificial Intelligence (AI):

Definition:
• Technology that enables machines to mimic human intelligence — learning, reasoning, problem-solving, language understanding.

B) Machine Learning (ML):

Definition:
• Subset of AI where machines learn from data without explicit programming.
• Three types: Supervised, Unsupervised, Reinforcement Learning.

Relationship:
• AI is the broader concept; ML is one way to achieve AI.
• All ML is AI, but not all AI is ML.

Practical Applications:

1. Healthcare:
   • AI detects diseases from X-rays and MRIs (cancer, pneumonia).
   • ML predicts patient readmission risks.
   • Drug discovery — AI accelerates finding new medicines.
   • Chatbots for symptom checking.

2. Finance & Banking:
   • Fraud detection — ML flags unusual credit card transactions in real-time.
   • Algorithmic trading — AI makes stock trading decisions.
   • Credit scoring — ML assesses loan eligibility.
   • Chatbots handle customer banking queries.

3. E-Commerce:
   • Product recommendations (Amazon: "Customers also bought...").
   • Dynamic pricing — AI adjusts prices based on demand.
   • Chatbots for customer support.
   • Visual search (upload photo → find similar products).

4. Transportation:
   • Self-driving cars (Tesla, Waymo).
   • Route optimization for delivery (Google Maps, Uber).
   • Predictive maintenance for vehicles.

5. Education:
   • Adaptive learning platforms (adjust to student's pace).
   • AI grading systems.
   • Plagiarism detection tools.

6. Agriculture:
   • Crop disease detection from drone images.
   • Soil analysis and yield prediction.
   • Automated irrigation systems.

7. Entertainment:
   • Content recommendations (Netflix, Spotify).
   • AI-generated music and art.
   • Game AI opponents.

8. Customer Service:
   • AI chatbots (24/7 support).
   • Sentiment analysis of customer feedback.
   • Voice assistants (Siri, Alexa).

Key Point:
• AI/ML are no longer futuristic — they are embedded in everyday life.`
      },
      {
        id: 12,
        question: "Discuss the working principle and applications of Blockchain technology.",
        answer: `Working Principle of Blockchain:

Step-by-Step Process:

Step 1: Transaction Initiated.
   • Example: "A wants to send money to B."

Step 2: Transaction Broadcast.
   • The transaction is sent to a peer-to-peer network of computers (nodes).

Step 3: Validation.
   • Network nodes verify the transaction using consensus algorithms.
   • Methods: Proof of Work (PoW) or Proof of Stake (PoS).

Step 4: Block Creation.
   • Verified transactions are grouped together into a "block."
   • Each block contains:
     - Transaction data.
     - Timestamp.
     - Hash of the current block (unique fingerprint).
     - Hash of the previous block (links the chain).

Step 5: Block Added to Chain.
   • The new block is added to the existing blockchain.
   • This creates a permanent, chronological record.

Step 6: Transaction Complete.
   • The transfer is confirmed and permanently recorded.

Key Principles:
   • Decentralization — No central authority; data spread across all nodes.
   • Immutability — Once recorded, data cannot be changed.
   • Transparency — All participants can see all transactions.
   • Security — Cryptographic hashing protects data integrity.

Applications:

1. Cryptocurrency:
   • Bitcoin, Ethereum — digital currency without banks.
   • Peer-to-peer payments.

2. Supply Chain Management:
   • Track products from factory to consumer.
   • Verify authenticity (anti-counterfeiting).
   • Example: Walmart uses blockchain for food traceability.

3. Healthcare:
   • Secure sharing of patient medical records.
   • Drug supply chain verification (prevent fake medicines).

4. Voting Systems:
   • Tamper-proof electronic voting.
   • Increases transparency and trust in elections.

5. Smart Contracts:
   • Self-executing contracts with conditions written in code.
   • Automatically execute when conditions are met.
   • Example: Insurance claim auto-processed when flight is delayed.

6. Banking & Finance:
   • Faster, cheaper international money transfers.
   • Reduces need for intermediaries (banks, lawyers).

7. Real Estate:
   • Transparent property ownership records.
   • Reduces fraud in land registries.

8. Intellectual Property:
   • Protecting copyrights for music, art, and content.
   • NFTs (Non-Fungible Tokens) for digital ownership.`
      },
      {
        id: 13,
        question: "Explain the concept and architecture of IoT systems.",
        answer: `Definition:
• Internet of Things (IoT) — Network of physical objects embedded with sensors, software, and connectivity to collect and exchange data over the internet.

Architecture of IoT Systems (4 Layers):

Layer 1: Perception Layer (Sensing Layer):
   • The bottom layer — collects data from the physical world.
   • Components: Sensors, actuators, RFID tags, cameras, GPS.
   • Function: Measures temperature, humidity, motion, location, etc.
   • Examples:
     - Temperature sensor in a smart thermostat.
     - Motion sensor in a security camera.
     - Heart rate sensor in a smartwatch.

Layer 2: Network Layer (Communication Layer):
   • Transfers data from sensors to the processing layer.
   • Technologies: Wi-Fi, Bluetooth, Zigbee, LoRa, 5G, NFC, Cellular.
   • Function: Ensures reliable data transmission.
   • Protocols: MQTT, CoAP, HTTP, AMQP.
   • Challenges: Bandwidth, latency, security.

Layer 3: Processing Layer (Middleware / Edge Layer):
   • Processes, filters, and analyzes the collected data.
   • Can happen at:
     - Edge (on the device itself) — faster, less bandwidth.
     - Cloud (remote servers) — more powerful, scalable.
   • Function: Data analytics, decision making, storage.
   • Technologies: Cloud platforms (AWS IoT, Azure IoT, Google Cloud IoT).

Layer 4: Application Layer:
   • The top layer — delivers services and applications to end-users.
   • Users interact with IoT through apps and dashboards.
   • Function: Displays data, controls devices, sends alerts.
   • Examples by Domain:
     - Smart Home: App to control lights, AC, locks.
     - Healthcare: Dashboard showing patient vitals.
     - Agriculture: App showing soil moisture and weather data.
     - Industry: Dashboard for factory machine status.

Key Components Summary:
   • Things (Devices) — Sensors and actuators.
   • Connectivity — How devices communicate.
   • Cloud — Where data is processed and stored.
   • Application — How users interact with the system.

Challenges:
   • Security — Devices can be hacked.
   • Privacy — Personal data collection.
   • Interoperability — Different devices may not work together.
   • Scalability — Managing billions of devices.
   • Power — Many IoT devices need to run on low power.`
      },
      {
        id: 14,
        question: "Describe cloud computing models, advantages, and applications.",
        answer: `A) Service Models:

1. IaaS (Infrastructure as a Service):
   • Provides: Virtual servers, storage, networking.
   • User controls: OS, applications, data.
   • Provider manages: Hardware.
   • Examples: AWS EC2, Azure Virtual Machines, Google Compute Engine.
   • Use case: Hosting websites, running applications.

2. PaaS (Platform as a Service):
   • Provides: Development platform (tools, databases, runtime).
   • User controls: Applications and data.
   • Provider manages: Hardware, OS, middleware.
   • Examples: Google App Engine, Heroku, Azure App Service.
   • Use case: Building and deploying applications.

3. SaaS (Software as a Service):
   • Provides: Ready-to-use software via browser.
   • User controls: Data and settings only.
   • Provider manages: Everything.
   • Examples: Gmail, Microsoft 365, Zoom, Dropbox.
   • Use case: Using email, documents, video calls.

B) Deployment Models:
   • Public Cloud — Shared resources, available to everyone (AWS, Azure).
   • Private Cloud — Dedicated to one organization (more control, security).
   • Hybrid Cloud — Mix of public and private (flexibility).
   • Community Cloud — Shared by organizations with similar needs.

C) Advantages:

1. Cost Savings:
   • No need to buy expensive hardware.
   • Pay only for what you use (pay-per-use model).

2. Scalability:
   • Easily increase or decrease resources based on demand.
   • Handle traffic spikes without buying new servers.

3. Accessibility:
   • Access from anywhere with an internet connection.
   • Enables remote work and collaboration.

4. Automatic Updates:
   • Provider handles software updates and security patches.

5. Disaster Recovery:
   • Data backed up automatically in multiple locations.
   • Quick recovery from failures.

6. Collaboration:
   • Multiple users can work on the same document simultaneously.

D) Applications:

1. File Storage — Google Drive, Dropbox, OneDrive.
2. Email — Gmail, Outlook.
3. Video Conferencing — Zoom, Microsoft Teams.
4. Software Development — GitHub, GitLab, Heroku.
5. Big Data Analytics — AWS Redshift, Google BigQuery.
6. AI & Machine Learning — AWS SageMaker, Google AI Platform.
7. Gaming — Cloud gaming (Xbox Cloud Gaming, GeForce Now).
8. Healthcare — Cloud-based EHR systems.`
      },
      {
        id: 15,
        question: "Compare Virtual Reality and Augmented Reality with examples.",
        answer: `Comparison Between VR and AR:

1. Definition:
   • VR (Virtual Reality) — Creates a completely artificial, computer-generated 3D world.
   • AR (Augmented Reality) — Overlays digital content onto the real-world environment.

2. Real World:
   • VR — Real world is completely BLOCKED OUT.
   • AR — Real world is VISIBLE with digital elements added.

3. Immersion:
   • VR — Full immersion in a virtual environment.
   • AR — Partial immersion; user stays aware of surroundings.

4. Equipment:
   • VR — Requires VR headset (Meta Quest, HTC Vive, PlayStation VR).
   • AR — Works with smartphones, tablets, or AR glasses (HoloLens).

5. User Experience:
   • VR — User feels "transported" to another world.
   • AR — User sees real world enhanced with digital info.

6. Cost:
   • VR — Generally more expensive (specialized headsets needed).
   • AR — More affordable (works on existing smartphones).

7. Mobility:
   • VR — Limited movement (usually stationary or in a small space).
   • AR — Full mobility (use while walking, working).

8. Examples:

   VR Examples:
   • Gaming — Beat Saber, Half-Life: Alyx.
   • Training — Flight simulators, surgical practice.
   • Tourism — Virtual tours of landmarks.
   • Real Estate — Virtual property walkthroughs.
   • Therapy — Treating phobias, PTSD.

   AR Examples:
   • Gaming — Pokémon GO.
   • Shopping — IKEA Place (preview furniture in your room).
   • Navigation — Google Maps AR directions.
   • Social Media — Snapchat/Instagram face filters.
   • Education — AR textbooks with 3D models.
   • Healthcare — AR-assisted surgery.

9. Technology:
   • VR — 3D rendering, motion tracking, spatial audio.
   • AR — Camera, computer vision, object recognition, GPS.

10. Future Trends:
    • Mixed Reality (MR) — Combines VR and AR for seamless blending.
    • Example: Apple Vision Pro (spatial computing).
    • Metaverse — Virtual worlds combining VR, AR, and social interaction.

Summary:
   • VR = Replaces the real world with a virtual one.
   • AR = Enhances the real world with digital content.
   • Both are transforming education, healthcare, entertainment, and business.`
      }
    ]
  }
];
