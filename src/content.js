export const profile = {
  email: 'jolubayode@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joy-olubayode-9bb075332/',
  instagram: '',
  tiktok: 'https://www.tiktok.com/@the_purpledatagirlyy',
  videoSamples: 'https://drive.google.com/drive/folders/1ZiFRQNn4kLI16nrZrQqXT6BIBwPEK_6m',
  cv: '',
  portrait: '',
  showreel: '',
  showreelCover: '',
};

export const services = [
  ['Social Media Marketing', 'Research your audience, plan organic campaigns around a clear goal and use performance insights to refine the next round of content.'],
  ['Social Media Management', 'Keep your accounts active with content calendars, scheduled publishing, community engagement and performance summaries.'],
  ['Content Creation', 'Develop post ideas, write captions and create visual stories for brands and creators.'],
  ['Videography', 'Film events, behind-the-scenes moments and short-form brand content, with attention to framing and the details that tell the story.'],
  ['Video Editing', 'Shape your footage into polished vlogs, event highlights, brand videos and social clips with pacing that fits the story.'],
];

export const projects = [
  {
    id: 'jowis', title: 'Jowis Studio', label: 'Brand content · TikTok',
    summary: 'Filming, editing and TikTok management for a creative studio.',
    role: 'I handled filming and editing for studio content and helped manage the TikTok account.',
    work: 'Selected work includes Meet the Team, a short video introducing the people behind the studio that reached approximately 15.6K views on TikTok.',
    external: 'https://www.tiktok.com/@jowis_studio',
    externalLabel: 'Visit Jowis Studio on TikTok',
  },
  {
    id: 'creator-edits', title: 'Creator Video Edits', label: 'Video editing · TikTok & YouTube',
    summary: 'Editing vlogs and other videos from clips supplied by a creator.',
    role: 'The creator sends me her clips and I edit the footage into a finished video.',
    work: 'I select and sequence clips, shape the pacing and adapt the cut to short-form or longer-form viewing.',
  },
  {
    id: 'events', title: 'Event Videography', label: 'Filmed & edited',
    summary: 'Event coverage including a law dinner and a birthday.',
    role: 'I filmed and edited both events.',
    work: 'I captured key moments and assembled the footage into event highlights.',
  },
];

// Add a src for MP4 or a platform URL, and a thumbnail path when available.
export const gallery = [
  { title: 'Meet the Team', role: 'Filmed & edited', category: 'Brand Content', format: 'vertical', src: '', thumbnail: '' },
  { title: 'TikTok Vlog Edit', role: 'Edited supplied footage', category: 'Video Editing', format: 'vertical', src: '', thumbnail: '' },
  { title: 'YouTube Vlog Edit', role: 'Edited supplied footage', category: 'Video Editing', format: 'landscape', src: '', thumbnail: '' },
  { title: 'Law Dinner', role: 'Filmed & edited', category: 'Videography', format: 'vertical', src: '', thumbnail: '' },
  { title: 'Birthday Highlights', role: 'Filmed & edited', category: 'Videography', format: 'vertical', src: '', thumbnail: '' },
  { title: 'Outdoor Birthday Shoot', role: 'Filmed & edited', category: 'Videography', format: 'vertical', src: '', thumbnail: '' },
  { title: 'Personal Mini-vlogs', role: 'Filmed & edited', category: 'Personal Content', format: 'vertical', src: '', thumbnail: '' },
];
