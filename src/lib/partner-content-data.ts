
export type PartnerCourse = {
    id: string;
    partnerId: string;
    title: string;
    description: string;
    subject: string;
    duration: string;
};

export type PartnerContest = {
    id: string;
    partnerId: string;
    title: string;
    description: string;
    startDate: string;
    endDate: string;
};

export const mockPartnerCourses: PartnerCourse[] = [
    {
        id: 'course-nasa-1',
        partnerId: 'partner-nasa',
        title: 'Journey Through the Solar System',
        description: 'Explore the planets, moons, and asteroids in our cosmic neighborhood with real NASA data and imagery.',
        subject: 'Astrophysics',
        duration: '8 Weeks'
    },
    {
        id: 'course-nasa-2',
        partnerId: 'partner-nasa',
        title: 'Rocket Science 101',
        description: 'Learn the fundamental principles of rocket propulsion and orbital mechanics.',
        subject: 'Engineering',
        duration: '12 Weeks'
    },
    {
        id: 'course-khan-1',
        partnerId: 'partner-khan',
        title: 'Calculus Mastery',
        description: 'A comprehensive course covering everything from limits to multivariable calculus.',
        subject: 'Mathematics',
        duration: '16 Weeks'
    },
      {
        id: 'course-codeorg-1',
        partnerId: 'partner-codeorg',
        title: 'Intro to App Development',
        description: 'Build your first mobile application from scratch using block-based coding.',
        subject: 'Computer Science',
        duration: '10 Weeks'
    },
];

export const mockPartnerContests: PartnerContest[] = [
    {
        id: 'contest-natgeo-1',
        partnerId: 'partner-natgeo',
        title: 'Young Photographer Contest',
        description: 'Capture the beauty of the natural world around you. The best photos will be featured on our platform.',
        startDate: '2024-09-01',
        endDate: '2024-10-31',
    },
    {
        id: 'contest-nasa-1',
        partnerId: 'partner-nasa',
        title: 'Mars Rover Design Challenge',
        description: 'Design and present a concept for the next generation of Mars rovers. Win a virtual tour of JPL!',
        startDate: '2024-10-01',
        endDate: '2024-11-30',
    }
];
