import 'server-only'; // keeps the story and captions out of the public browser files

// SAMPLE CONTENT. The real photos, captions and story are private and are not in this repository.
export type Photo = { id: number; title: string; text: string; wide?: boolean };
export type Video = { id: number; title: string; text: string; wide?: boolean };

export const photos: Photo[] = [
  { id: 1, title: 'Sample photo 1', text: 'A short caption goes here' },
  { id: 16, title: 'Sample photo 2', text: 'A short caption goes here' },
  { id: 8, title: 'Sample photo 3', text: 'A short caption goes here' },
  { id: 7, title: 'Sample photo 4', text: 'A short caption goes here' },
  { id: 12, title: 'Sample photo 5', text: 'A short caption goes here', wide: true },
  { id: 10, title: 'Sample photo 6', text: 'A short caption goes here' },
  { id: 18, title: 'Sample photo 7', text: 'A short caption goes here' },
  { id: 2, title: 'Sample photo 8', text: 'A short caption goes here' },
  { id: 5, title: 'Sample photo 9', text: 'A short caption goes here', wide: true },
  { id: 3, title: 'Sample photo 10', text: 'A short caption goes here' },
  { id: 4, title: 'Sample photo 11', text: 'A short caption goes here' },
  { id: 6, title: 'Sample photo 12', text: 'A short caption goes here', wide: true },
  { id: 11, title: 'Sample photo 13', text: 'A short caption goes here' },
  { id: 9, title: 'Sample photo 14', text: 'A short caption goes here', wide: true },
  { id: 14, title: 'Sample photo 15', text: 'A short caption goes here' },
  { id: 13, title: 'Sample photo 16', text: 'A short caption goes here', wide: true },
  { id: 15, title: 'Sample photo 17', text: 'A short caption goes here' },
  { id: 17, title: 'Sample photo 18', text: 'A short caption goes here' },
];

export const studyNights = [8, 7, 12, 10];
// The four columns of the photo collage.
export const galleryColumns = [[2, 14, 5], [6, 3, 17], [4, 13, 11], [15, 9, 1]];

export const videos: Video[] = [
  { id: 14, title: 'Sample video 1', text: 'A short caption goes here' },
  { id: 15, title: 'Sample video 2', text: 'A short caption goes here' },
  { id: 11, title: 'Sample video 3', text: 'A short caption goes here' },
  { id: 12, title: 'Sample video 4', text: 'A short caption goes here' },
  { id: 13, title: 'Sample video 5', text: 'A short caption goes here' },
];

export const story =
  'This is sample text. On the real website, the story of a much loved cat is told here, and the words light up one by one as you scroll down the page. The real story, photos and videos are private and can only be seen after signing in.';

export const letter = 'This is sample text. On the real website, a short letter is shown here.';
