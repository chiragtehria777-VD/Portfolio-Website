import lab from '../assets/lab.webp';
import ce from '../assets/ce.webp';

const gh = (r: string) => `https://github.com/chiragtehria777-VD/${r}`;

export type Art = 'resq' | 'water' | 'circuit' | 'atm' | 'library' | 'dice' | 'student' | 'code' | 'data';

export interface Project {
  slug: string;
  title: string;
  category: string;
  art: Art;
  accent: string;
  summary: string;
  problem: string;
  solution: string;
  tech: string[];
  implementation: string[];
  basis: string;
  note?: string;
  repo?: string;
  repoPrivate?: boolean;
  shot?: { src: string; caption: string };
  terminal?: { caption: string; text: string };
}

export const projects: Project[] = [
  {
    slug: 'resq-pilot', title: 'ResQ Pilot', category: 'Disaster management, AI, software engineering', art: 'resq', accent: '#ff4d5e',
    summary: 'A software-based disaster-response platform concept designed for situations with limited communication. It focuses on priority identification, resource coordination, route planning and agent-based decision support.',
    problem: 'During a disaster, communication can be limited while responders still have to decide who needs help first, what to send and how to get there.',
    solution: 'A platform concept that brings priority identification, resource coordination, route planning and agent-based decision support together for low-connectivity situations.',
    tech: ['Agent-based decision support', 'Route planning', 'Priority identification', 'Resource coordination'],
    implementation: ['Priority identification: ranking incidents by urgency.', 'Resource coordination: matching available resources to needs.', 'Route planning: finding paths to affected areas.', 'Decision support: agents that suggest actions to people who decide.'],
    basis: 'These are the design areas of the concept. No source code is published, so no implementation is claimed.',
    note: 'A concept. It is not deployed or operational.',
  },
  {
    slug: 'smart-water-monitor', title: 'Smart Water Contamination Early-Warning System', category: 'IoT, AI, embedded systems', art: 'water', accent: '#38e1ff',
    summary: 'An intelligent water-quality monitoring and early-warning concept using sensor-based data collection and analytical techniques.',
    problem: 'Changes in water quality are hard to notice by eye, and occasional manual checks can miss them.',
    solution: 'An ESP32 reads pH, TDS, turbidity and temperature sensors, sends readings over Wi-Fi for ThingSpeak-based monitoring, and experiments with machine learning to flag unusual water.',
    tech: ['ESP32', 'Wi-Fi', 'pH sensor', 'TDS sensor', 'Turbidity sensor', 'Temperature sensor', 'ThingSpeak', 'Random Forest or SVM'],
    implementation: ['Sensors measure pH, total dissolved solids, turbidity and temperature.', 'The ESP32 collects the readings and connects over Wi-Fi.', 'ThingSpeak is used to monitor the data.', 'Random Forest and SVM are the machine-learning methods being experimented with.'],
    basis: 'Team project of four, based on the project description. No source code is published.',
    note: 'This is an early-warning monitoring system. It does not certify that water is safe to drink and does not replace laboratory testing.',
  },
  {
    slug: 'virtual-electrical-lab', title: 'Advanced Virtual Electrical Lab', category: 'Web development, interactive learning', art: 'circuit', accent: '#2f6bff',
    summary: 'An interactive web-based electrical circuit simulator featuring real-time visualization, fuse protection and animated UI.',
    problem: "Voltage, current, resistance and overload are easier to grasp when you can change them and watch what happens.",
    solution: 'A browser lab where you add batteries, resistors, loads and fuses, switch the power on and see the current and the fuse respond.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Canvas API'],
    implementation: ['Battery voltages add up, and resistor and load values add up as a series total.', "Current is calculated with Ohm's law: total voltage divided by total resistance.", 'If the current exceeds the fuse rating, the fuse blows and the circuit stops.', 'An experiment history logs each component and recorded reading.', 'A canvas draws the moving particle background.'],
    basis: 'From the repository README and source. Built by a team of three.',
    repo: gh('Advanced-Virtual-Electrical-Lab'),
    shot: { src: lab, caption: 'Screenshot of the project running with a 12 V battery, 10 Ω resistor, 20 Ω load and 1 A fuse.' },
  },
  {
    slug: 'atm-machine', title: 'ATM Machine', category: 'Python, programming', art: 'atm', accent: '#c9d2de',
    summary: 'A Python-based ATM simulation built using a modular package architecture, supporting common banking operations.',
    problem: 'Practising how to separate account data, banking rules and the menu into clear parts.',
    solution: 'A menu-driven console program to check the balance, deposit, withdraw and print a transaction statement.',
    tech: ['Python', 'Classes and modules'],
    implementation: ['Account stores the balance and the transaction list.', 'ATMService validates amounts and blocks withdrawals larger than the balance.', 'statement.py prints the transaction history.', 'main.py runs the menu loop. Data lives in memory for one session.'],
    basis: 'From the repository source.', repo: gh('ATM-Machine'),
    terminal: { caption: 'Output from running the repository code (menus trimmed).', text: 'Enter your choice: 2\nEnter amount to deposit: 5000\nDeposit successful!\nEnter your choice: 3\nEnter amount to withdraw: 1200\nWithdrawal successful!\nEnter your choice: 1\nCurrent Balance: ₹3800.0\nEnter your choice: 4\n--- Transaction Statement ---\nDeposited ₹5000.0\nWithdrawn ₹1200.0' },
  },
  {
    slug: 'library-management-system', title: 'Library Management System', category: 'Python, software development', art: 'library', accent: '#8fb4d9',
    summary: 'A software application designed to manage library operations, including book records and common library management tasks.',
    problem: 'Keeping track of book records and everyday library tasks in one place.',
    solution: 'A Python application for managing book records and common library operations.',
    tech: ['Python'],
    implementation: [], basis: 'The source code is not publicly available yet, so implementation details are not listed.',
    repo: gh('Library-Management-System'), repoPrivate: true,
  },
  {
    slug: 'dice-roll-game', title: 'Dice Roll Game', category: 'Python, programming', art: 'dice', accent: '#5b8cff',
    summary: 'A simple Python dice game using functions, the random module and a menu-driven system.',
    problem: 'Practising functions, modules and menus with something playable.',
    solution: 'A console game with single-player, two-player and multiple-round modes.',
    tech: ['Python', 'random module'],
    implementation: ['dice.py returns a random number from 1 to 6.', 'game_service.py holds the three game modes and decides winners and ties.', 'main.py runs the menu loop.'],
    basis: 'From the repository source.', repo: gh('Dice-Roll-Game'),
    terminal: { caption: 'Output from one two-player run of the repository code.', text: 'Enter your choice: 2\n\n🎲 Player 1 Rolling...\nPlayer 1 rolled: 4\n\n🎲 Player 2 Rolling...\nPlayer 2 rolled: 1\n\n🏆 Player 1 Wins!' },
  },
  {
    slug: 'student-management-system', title: 'Student Management System', category: 'Software development', art: 'student', accent: '#7aa2ff',
    summary: 'A student management project. Its repository is set up, and the code has not been added yet.',
    problem: 'Organising student information.',
    solution: 'Work in progress. Features will be described once the code is published.',
    tech: ['Python (file created)'],
    implementation: [], basis: 'The repository currently holds a title-only README and an empty Python file.',
    repo: gh('Student_Management_System'),
  },
  {
    slug: 'code-explainer', title: 'Code Explainer', category: 'Web development, programming education', art: 'code', accent: '#4fd1c5',
    summary: 'A web application that helps users understand programming code in a simple and accessible way.',
    problem: 'Unfamiliar code is hard to follow for someone still learning.',
    solution: 'Paste code and get a line-by-line explanation in English or Hindi, with the language detected and errors pointed out.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Claude API'],
    implementation: ['A single HTML page with a code box and an explanation panel.', 'An English and Hindi toggle changes the language of the explanation.', 'The page asks the Claude API for structured JSON: language, errors and per-line notes.', 'This is a demo build. A backend to hold the API key is still needed before it can run publicly.'],
    basis: 'From the repository source.', repo: gh('Code_Explainer'),
    shot: { src: ce, caption: 'Screenshot of the interface with sample code typed in. No explanation was generated.' },
  },
  {
    slug: 'smart-data-analysis', title: 'Smart Data Analysis', category: 'Python, data analysis', art: 'data', accent: '#38e1ff',
    summary: 'A Python project focused on organizing, processing and analyzing data using programming and basic analytical techniques.',
    problem: 'Raw data needs to be organised before it can answer anything.',
    solution: 'A Python project that organises, processes and analyses data with basic analytical techniques.',
    tech: ['Python'],
    implementation: [], basis: 'No public repository or documentation is linked yet, so no further details are claimed.',
  },
];
