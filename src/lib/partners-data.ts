
export type Partner = {
    id: string;
    name: string;
    logoId: string;
    tagline: string;
    description: string;
    website: string;
    contactEmail: string;
    stats: {
        courses: number;
        studentsTaught: number;
        tutors: number;
    };
};

export const mockPartners: Partner[] = [
    {
        id: "partner-khan",
        name: "Khan Academy",
        logoId: "partner-logo-khan",
        tagline: "Providing a free, world-class education for anyone, anywhere.",
        description: "Khan Academy is a nonprofit with the mission of providing a free, world-class education for anyone, anywhere. We offer practice exercises, instructional videos, and a personalized learning dashboard that empower learners to study at their own pace in and outside of the classroom.",
        website: "https://www.khanacademy.org",
        contactEmail: "partnerships@khanacademy.org",
        stats: {
            courses: 150,
            studentsTaught: 100000,
            tutors: 200,
        }
    },
    {
        id: "partner-natgeo",
        name: "National Geographic",
        logoId: "partner-logo-natgeo",
        tagline: "Inspiring the next generation of explorers and storytellers.",
        description: "For more than 130 years, National Geographic has been a trusted source of inspiration for explorers and learners. Through our educational content on this platform, we aim to ignite the spirit of discovery and foster a deeper understanding of the world.",
        website: "https://www.nationalgeographic.com",
        contactEmail: "education@natgeo.com",
        stats: {
            courses: 45,
            studentsTaught: 25000,
            tutors: 50,
        }
    },
    {
        id: "partner-nasa",
        name: "NASA",
        logoId: "partner-logo-nasa",
        tagline: "Fueling curiosity with exclusive content from the final frontier.",
        description: "NASA's partnership brings the wonders of space exploration directly to the classroom. We provide exclusive content, live events with astronauts, and STEM challenges designed to inspire the next generation of scientists, engineers, and space explorers.",
        website: "https://www.nasa.gov/stem",
        contactEmail: "stem@nasa.gov",
        stats: {
            courses: 30,
            studentsTaught: 50000,
            tutors: 75,
        }
    },
    {
        id: "partner-codeorg",
        name: "Code.org",
        logoId: "partner-logo-codeorg",
        tagline: "Expanding access to computer science and empowering young coders.",
        description: "Code.org is dedicated to the vision that every student in every school should have the opportunity to learn computer science. Our curriculum is the leading pathway for introducing K-12 students to the foundational concepts of programming.",
        website: "https://code.org",
        contactEmail: "contact@code.org",
        stats: {
            courses: 80,
            studentsTaught: 85000,
            tutors: 150,
        }
    }
];
