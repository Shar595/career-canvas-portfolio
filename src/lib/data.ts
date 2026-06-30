import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

function getImage(id: string): ImagePlaceholder | undefined {
  return PlaceHolderImages.find((img) => img.id === id);
}

export const professionalInfo = {
    name: "Sharon Nancoo",
    title: "Engineering Technology Student | Electrical & Systems Focus",
    bio: [
      "Hi! I’m Sharon Nancoo, a student learning and exploring the world of software development. Right now, I’m focused on building my skills step-by-step and creating projects that help me understand how things work in real life.",
      "My short-term goal is to learn new tools and techniques for programming and to complete class projects that I can be proud of and share with my instructors. My long-term goal is to develop a professional skill set that will help me in future courses, internships, or career opportunities.",
      "I’m motivated by the idea of taking small steps to build skills that really matter. Each project, assignment, or practice exercise gives me a chance to try, make mistakes, and improve."
    ],
    contact: {
        email: "sharon.nancoo@example.com",
        linkedin: "https://www.linkedin.com/",
        github: "https://github.com/",
    },
    avatar: getImage('professional-portrait')
};

export const education = [
    {
        institution: 'DeVry University',
        degree: "Bachelor's Degree Engineering Technology",
        date: 'Expected July 2028',
    },
    {
        institution: 'Borough of Manhattan Community College',
        degree: 'Associate in Applied Science – Information Technology',
        date: 'Completed',
    },
];

export const educationDetails = {
    relevantCoursework: [
        'Web Design',
        'Python Programming',
        'Networking Basics',
    ],
    summary: 'I’m currently building my foundation in Information Technology through hands-on projects and interactive learning. Each class helps me understand how concepts work in real-life applications, from coding small programs to designing simple web pages.',
};


export const skills = {
    "Technical Skills": [
        "Understanding of basic electronic components (diodes, resistors, capacitors, transistors)",
        "Forward and reverse bias behavior in diodes",
        "Half-wave and full-wave rectification concepts",
        "Transistors used as switches (cutoff and saturation)",
        "Introductory amplifier concepts (active region, gain, phase)",
        "Reading and interpreting basic circuit diagrams"
    ],
    "Tools & Learning Environments": [
        "Circuit simulations used in course labs and videos",
        "Virtual oscilloscope waveform analysis",
        "Online interactive labs and simulations",
        "AI-assisted learning tools for coursework support"
    ],
    "Professional & Academic Skills": [
        "Problem-solving using step-by-step reasoning",
        "Critical thinking when analyzing circuits and outputs",
        "Clear written communication for discussions and reflections",
        "Time management for quizzes, labs, and projects",
        "Willingness to ask questions and learn new concepts"
    ]
};

export const projects = [
    {
        id: "1",
        title: "AI Agent Fundamentals Project",
        category: "Hugging Face Agents Course",
        purpose: "Learn the basics of how AI agents work and how they make decisions step by step.",
        whatIWorkedOn: [
            "Explored how agents receive input, process information, and produce actions",
            "Followed structured examples showing how multi-step agents operate",
            "Learned how tools and models are connected inside an agent system"
        ],
        skillsUsed: ["AI concepts", "logical thinking", "following technical instructions", "problem breakdown"],
        image: getImage('project-ai-agent'),
    },
    {
        id: "2",
        title: "Interactive Circuit Simulations (Diodes & Transistors)",
        category: "ECT226",
        purpose: "Understand how electronic components behave in real circuits through visual simulations.",
        whatIWorkedOn: [
            "Observed diode behavior in forward and reverse bias",
            "Compared half-wave and full-wave rectifiers using oscilloscope readings",
            "Studied how transistors act as switches and amplifiers using LED and signal examples"
        ],
        skillsUsed: ["Basic electronics", "circuit analysis", "interpreting waveforms", "attention to detail"],
        image: getImage('project-circuit-simulations'),
    },
    {
        id: "3",
        title: "Engineering Job Simulations Portfolio",
        category: "Job Simulations",
        purpose: "Gain exposure to real-world engineering tasks through guided job simulations.",
        whatIWorkedOn: [
            "Completed engineering-related tasks based on real company scenarios",
            "Practiced problem-solving, analysis, and decision-making",
            "Applied professional communication and workplace expectations"
        ],
        skillsUsed: ["Problem-solving", "critical thinking", "engineering awareness", "professionalism"],
        image: getImage('project-engineering-simulations'),
    },
    {
        id: "4",
        title: "Professional Skills Development Projects",
        category: "Ongoing",
        purpose: "Build strong workplace habits alongside technical learning.",
        whatIWorkedOn: [
            "Completed training in business etiquette and professional communication",
            "Developed skills in teamwork, networking, and critical thinking",
            "Applied these skills across coursework and simulations"
        ],
        skillsUsed: ["Communication", "teamwork", "professionalism", "self-development"],
        image: getImage('project-professional-skills'),
    },
    {
        id: "5",
        title: "Smart Home Automation & Security System",
        category: "Tinkercad Simulation",
        purpose: "To gain hands-on experience building a home automation and security system prototype using Arduino in a virtual environment.",
        whatIWorkedOn: [
            "Designed the prototype of a smart home security system.",
            "Programmed the system in a virtual emulator environment using Arduino.",
            "Utilized Tinkercad for circuit simulation and virtual emulation."
        ],
        skillsUsed: ["Arduino", "Tinkercad", "Circuit Design", "Prototyping", "Excel", "Microsoft Office", "PowerPoint"],
        image: getImage('project-smart-home'),
    },
    {
        id: "6",
        title: "IoT Traffic Light Controller",
        category: "Wokwi Simulation",
        purpose: "To design and develop a two-way traffic light controller with pedestrian and emergency signal features using the Wokwi simulator.",
        whatIWorkedOn: [
            "Designed and developed a two-way traffic light controller using Wokwi.",
            "Integrated a pedestrian crossing feature with an LCD display.",
            "Implemented an emergency signal feature for priority vehicles."
        ],
        skillsUsed: ["Wokwi Simulator", "IoT", "LCD Display", "System Design", "Embedded Systems"],
        image: getImage('project-iot-traffic-light'),
    },
    {
    id: "7",
    title: "VitalSense: AI-Powered Wearable Health Companion",
    category: "Machine Learning & Design",
    purpose: "To create a wearable health companion concept that combines artificial intelligence, health monitoring, and compassionate design to promote early health awareness and intervention.",
    whatIWorkedOn: [
        "Designed a complete Figma prototype including login, dashboard, alerts, and support screens.",
        "Applied design thinking principles to address real-world health awareness challenges.",
        "Integrated AI concepts that identify abnormal health patterns and provide personalized insights.",
        "Created user testing questions, feedback mechanisms, and user journey workflows.",
        "Developed documentation explaining the problem, solution, benefits, and project motivation."
    ],
    skillsUsed: [
        "Figma",
        "UI/UX Design",
        "Design Thinking",
        "Artificial Intelligence",
        "Machine Learning Concepts",
        "Prototyping",
        "User Research",
        "Technical Writing"
    ],
    image: getImage('project-vitalsense'),
}
];

export const workExperience = [
    {
        company: 'Siemens Mobility',
        title: 'Operations Industrial Engineer',
        date: 'Completed December 18, 2025',
        description: [
            'Completed an industrial engineering job simulation focused on operations and process improvement.',
            'Practiced analyzing workflows and identifying areas for efficiency',
            'Applied problem-solving and critical thinking skills in realistic scenarios',
            'Strengthened communication and teamwork skills used in professional environments',
        ],
    },
    {
        company: 'Diageo',
        title: 'Manufacturing',
        date: 'Completed December 13, 2025',
        description: [
            'Participated in a manufacturing-focused simulation that covered production processes and operational planning.',
            'Gained exposure to manufacturing systems and decision-making',
            'Applied attention to detail and time management skills',
            'Reinforced workplace professionalism and collaboration',
        ],
    },
    {
        company: 'British Airways',
        title: 'Engineering',
        date: 'Completed December 5, 2025',
        description: [
            'Completed an engineering job simulation that introduced real-world engineering challenges.',
            'Worked through problem-solving tasks related to engineering operations',
            'Built analytical thinking and technical reasoning skills',
            'Developed confidence working through structured engineering problems',
        ],
    },
    {
        company: 'Johnson & Johnson',
        title: 'Robotics and Controls',
        date: 'Completed November 23, 2025',
        description: [
            'Explored robotics and control systems through an interactive job simulation.',
            'Learned how automation and control systems support modern manufacturing',
            'Practiced logical thinking and system-level understanding',
            'Strengthened technical curiosity and adaptability',
        ],
    },
    {
        company: 'APA Group',
        title: 'Engineering for New Energy',
        date: 'Completed June 13, 2025',
        description: [
            'Completed a simulation focused on engineering concepts related to new and sustainable energy.',
            'Gained awareness of energy systems and sustainability challenges',
            'Applied engineering thinking to real-world energy scenarios',
            'Developed problem-solving and research skills',
        ],
    },
    {
        company: 'GE Aerospace',
        title: 'Explore Electrical Engineering',
        date: 'Completed May 23, 2025',
        description: [
            'Participated in an introductory electrical engineering job simulation.',
            'Learned basic electrical engineering concepts and applications',
            'Practiced understanding circuits and technical systems',
            'Strengthened foundational technical skills',
        ],
    },
];

export const workExperienceSummary = "While I am still a student, I have gained practical experience through job simulations, certifications, and professional development programs that reflect real workplace tasks and expectations. These experiences helped me build both technical and professional skills in a structured, hands-on way.";

export const professionalSkills: string[] = [
    'Hugging Face Agents Course – Fundamentals of Agents (Unit 1)',
    'Business Etiquette & Professional Communication',
    'S/P2 BE A PRO! Skills for Professional Success',
    'Telephone Skills for Today’s Professional World',
    'Skillsoft Badges in: Critical Thinking, Diversity and Inclusion, Networking and Building Personal Power',
];

export const honors = [
    'National Society of Leadership and Success',
    'Dean’s List',
];
