import { SYLLABUS } from '../data/syllabus';

export const generateStudyPlan = (daysAvailable, startDate = new Date(), targetPercentile = '95+') => {
  const plan = [];
  
  // 1. Flatten all topics into a granular list of "Learning Units"
  // Each subtopic becomes a unit to allow fine-grained scheduling
  let learningUnits = [];
  
  const subjects = ['QA', 'VARC', 'DILR'];
  
  subjects.forEach(subject => {
      SYLLABUS[subject].forEach(topic => {
          // Add Main Topic Intro
          // learningUnits.push({ ...topic, type: 'learning', isMain: true, completed: false });
          
          // Add Subtopics
          topic.subtopics.forEach(sub => {
             learningUnits.push({
                 id: `${topic.id}_${sub.replace(/\s+/g, '_').toLowerCase()}`,
                 topic: topic.topic,
                 title: sub, // Display title for subtopic
                 subject: subject,
                 weight: topic.weight,
                 difficulty: topic.difficulty,
                 type: 'learning',
                 completed: false
             });
          });
          
          // Add Practice Unit for this topic
          // Intensity of practice depends on percentile
          const practiceCount = targetPercentile === '99+' ? 2 : 1; 
          for(let p=0; p<practiceCount; p++) {
             learningUnits.push({
                 id: `${topic.id}_practice_${p}`,
                 topic: `${topic.topic} - Practice Set ${p+1}`,
                 subject: subject,
                 type: 'practice',
                 isPractice: true,
                 weight: topic.weight,
                 completed: false,
                 subtopics: [{ title: `Solve ${targetPercentile === '99+' ? '30' : '15'} questions`, completed: false }]
             });
          }
      });
  });

  // 2. Sort/Shuffle logic based on Strategy
  // For now, we want to mix subjects. 
  // Let's create a balanced queue: QA, VARC, DILR, QA, VARC, DILR...
  // But strictly respecting the order within the subject (Topic 1 -> Topic 2)
  
  const queues = {
      QA: learningUnits.filter(u => u.subject === 'QA'),
      VARC: learningUnits.filter(u => u.subject === 'VARC'),
      DILR: learningUnits.filter(u => u.subject === 'DILR')
  };
  
  const balancedUnits = [];
  let maxLength = Math.max(queues.QA.length, queues.VARC.length, queues.DILR.length);
  
  for(let i=0; i<maxLength; i++) {
      if(queues.VARC[i]) balancedUnits.push(queues.VARC[i]); // Start with VARC/Reading
      if(queues.DILR[i]) balancedUnits.push(queues.DILR[i]);
      if(queues.QA[i]) balancedUnits.push(queues.QA[i]);
  }
  
  // 3. Determine Slot Strategy based on Duration
  // Short plan (3 months = ~90 days) -> Needs to compress units
  // Long plan (12 months = ~365 days) -> Spread out
  
  const totalUnits = balancedUnits.length;
  // Factor in Mock Tests: Every 14 days?
  const mockFrequency = daysAvailable < 100 ? 7 : 14; 
  
  const slotsPerDay = Math.ceil((totalUnits * 1.2) / daysAvailable); // 1.2 buffer for revisions/mocks
  
  // Cap slots to avoid burnout, but warn? 
  // For 3 months, this might be 3-4 units/day.
  
  let unitIndex = 0;
  
  for (let d = 0; d < daysAvailable; d++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + d);
    const dayTasks = [];
    
    // Check for Revision / Mock Test Day
    if ((d + 1) % mockFrequency === 0) {
        plan.push({
            day: d + 1,
            date: currentDate.toISOString(),
            isRevision: true,
            tasks: [{
                id: `mock_${d}`,
                topic: `Full Length Mock Test #${(d+1)/mockFrequency}`,
                subject: 'General',
                type: 'mock',
                completed: false,
                subtopics: [
                    { title: 'Take Test (2 hrs)', completed: false },
                    { title: 'Analyze Performance', completed: false }
                ]
            }]
        });
        continue;
    }
    
    // Fill daily slots
    // If < 4 months, we mix subjects aggressively (2-3 topics/day)
    // If > 6 months, maybe just 1 topic/day depending on slotsPerDay
    
    const todaysSlots = Math.max(1, slotsPerDay); // Ensure at least 1
    
    for (let s = 0; s < todaysSlots && unitIndex < balancedUnits.length; s++) {
        let unit = balancedUnits[unitIndex];
        
        // Re-structure unit for the UI
        // If it's a learning unit (subtopic), we group it under its Main Topic if possible?
        // UI expects: Task -> Subtopics.
        // Our 'unit' is effectively a subtopic. 
        // We need to group them if they belong to the same Topic to avoid UI clutter?
        
        // Simplification: Each 'unit' becomes a Task. 
        // For learning units: Task Title = Main Topic, Subtopic = The specific subtopic title
        
        // Check if we already have a task for this Topic today
        const existingTask = dayTasks.find(t => t.topic === unit.topic && !t.isPractice);
        
        if (existingTask && unit.type === 'learning') {
             existingTask.subtopics.push({ title: unit.title, completed: false });
        } else {
             dayTasks.push({
                 id: unit.id,
                 topic: unit.topic, // Main Topic Name
                 subject: unit.subject,
                 type: unit.type,
                 completed: false,
                 subtopics: unit.subtopics || [{ title: unit.title, completed: false }]
             });
        }
        
        unitIndex++;
    }
    
    if (dayTasks.length > 0) {
        plan.push({
            day: d + 1,
            date: currentDate.toISOString(),
            isRevision: false,
            tasks: dayTasks
        });
    } else if (unitIndex >= balancedUnits.length) {
        // Buffer days at end
         plan.push({
            day: d + 1,
            date: currentDate.toISOString(),
            isRevision: true,
            tasks: [{
                id: `buffer_${d}`,
                topic: 'Revision / Buffer Day',
                subject: 'General',
                type: 'revision',
                completed: false,
                subtopics: [{ title: 'Revise weak areas', completed: false }]
            }]
        });
    }
  }
  
  return plan;
};
