
'use client';

import { useState } from 'react';
import { School, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TutorCard } from '@/components/tutor-card';
import { BecomeTutorDialog } from '@/components/become-tutor-dialog';

const allSubjects = [
  "Mathematics", "Science", "English", "History", "Geography", "Biology",
  "Chemistry", "Physics", "Computer Science", "Art", "Music", "Mythology",
  "Entertainment", "General Knowledge", "Current Affairs", "Environmental Science",
  "Civics", "Economics", "Cooking", "Games & Challenges", "Other"
];

const mockTutors = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    handle: 'evelyn_astro',
    avatarId: 'user-avatar-1',
    subjects: ['Physics', 'Mathematics', 'Science'],
    rating: 4.9,
    bio: 'PhD in Astrophysics with 10+ years of teaching experience. Passionate about making complex topics accessible.',
  },
  {
    id: '2',
    name: 'Carlos Rivera',
    handle: 'history_buff',
    avatarId: 'user-avatar-2',
    subjects: ['History', 'Civics'],
    rating: 4.8,
    bio: 'History teacher who loves bringing the past to life. Specializes in ancient civilizations and modern world history.',
  },
  {
    id: '3',
    name: 'Mei Lin',
    handle: 'code_queen',
    avatarId: 'user-avatar-3',
    subjects: ['Computer Science', 'Games & Challenges'],
    rating: 4.9,
    bio: 'Software engineer and game developer. I can help you with anything from Python basics to advanced algorithms.',
  },
  {
    id: '4',
    name: 'Jamal Green',
    handle: 'jg_writes',
    avatarId: 'user-avatar-4',
    subjects: ['English', 'Creative Writing'],
    rating: 4.7,
    bio: 'Published author and editor. Let\'s work together to improve your writing, from essays to short stories.',
  }
];


export default function TutorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const filteredTutors = mockTutors.filter(tutor => {
    const nameMatch = tutor.name.toLowerCase().includes(searchQuery.toLowerCase());
    const subjectMatch = selectedSubject === 'all' || tutor.subjects.includes(selectedSubject);
    return nameMatch && subjectMatch;
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <School className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-4xl font-bold">Find a Tutor</h1>
            <p className="text-muted-foreground">
              Connect with expert tutors for one-on-one guidance.
            </p>
          </div>
        </div>
        <BecomeTutorDialog />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
          <SelectTrigger className="sm:w-[240px]">
            <SelectValue placeholder="Filter by subject" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subjects</SelectItem>
            {allSubjects.map(subject => (
              <SelectItem key={subject} value={subject}>{subject}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTutors.map(tutor => (
          <TutorCard key={tutor.id} tutor={tutor} />
        ))}
      </div>
      {filteredTutors.length === 0 && (
        <div className="text-center text-muted-foreground col-span-full py-12">
            No tutors found matching your criteria.
        </div>
      )}
    </div>
  );
}
