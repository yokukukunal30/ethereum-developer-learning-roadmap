// Verification script to ensure all roadmap lessons have content
import { sections } from './src/data/roadmap.ts';
import { lessonContent } from './src/data/lessons.ts';

const allRoadmapLessonIds = sections.flatMap(section => 
  section.lessons.map(lesson => lesson.id)
);

console.log(`\n✅ LESSON CONTENT VERIFICATION\n`);
console.log(`Total lessons in roadmap: ${allRoadmapLessonIds.length}`);

const missingLessons = [];
const presentLessons = [];

allRoadmapLessonIds.forEach(id => {
  if (lessonContent[id]) {
    presentLessons.push(id);
  } else {
    missingLessons.push(id);
  }
});

console.log(`Lessons with content: ${presentLessons.length}`);
console.log(`Missing lessons: ${missingLessons.length}`);

if (missingLessons.length > 0) {
  console.log(`\n❌ MISSING LESSON CONTENT FOR:`);
  missingLessons.forEach(id => console.log(`  - ${id}`));
  process.exit(1);
} else {
  console.log(`\n✅ ALL LESSONS HAVE CONTENT!`);
  console.log(`\nLesson IDs verified:`);
  presentLessons.forEach(id => console.log(`  ✓ ${id}`));
}
