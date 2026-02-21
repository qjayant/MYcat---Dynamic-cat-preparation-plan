import React, { createContext, useContext, useState, useEffect } from "react";
import { generateStudyPlan } from "../utils/planGenerator";
import { BADGES } from "../data/badges";

const StudyContext = createContext();

export const useStudy = () => useContext(StudyContext);

export const StudyProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [plan, setPlan] = useState([]);
  const [progress, setProgress] = useState({
    completedCount: 0,
    streak: 0,
    badges: [],
    subjectCounts: { QA: 0, VARC: 0, DILR: 0 },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load data from local storage
    const savedUser = localStorage.getItem("cat_prep_user");
    const savedPlan = localStorage.getItem("cat_prep_plan");
    const savedProgress = localStorage.getItem("cat_prep_progress");

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedPlan) {
      let parsedPlan = JSON.parse(savedPlan);

      // Data Migration: Convert string subtopics to objects if needed
      let dataMigrated = false;
      parsedPlan = parsedPlan.map((day) => ({
        ...day,
        tasks: day.tasks.map((task) => {
          if (
            task.subtopics &&
            task.subtopics.length > 0 &&
            typeof task.subtopics[0] === "string"
          ) {
            dataMigrated = true;
            return {
              ...task,
              subtopics: task.subtopics.map((s) => ({
                title: s,
                completed: false,
              })),
            };
          }
          return task;
        }),
      }));

      setPlan(parsedPlan);
      if (dataMigrated) {
        localStorage.setItem("cat_prep_plan", JSON.stringify(parsedPlan));
      }
    }
    if (savedProgress) setProgress(JSON.parse(savedProgress));

    setLoading(false);
  }, []);

  const startPrep = (
    name,
    examDate,
    startDate = new Date(),
    targetPercentile = "95+",
  ) => {
    const newUser = {
      name,
      examDate,
      startDate: startDate.toISOString(),
      targetPercentile,
      joinedAt: new Date().toISOString(),
    };
    setUser(newUser);
    localStorage.setItem("cat_prep_user", JSON.stringify(newUser));

    // Calculate days
    const start = new Date(startDate);
    const exam = new Date(examDate);
    const diffTime = Math.abs(exam - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const newPlan = generateStudyPlan(diffDays, start, targetPercentile);
    setPlan(newPlan);
    localStorage.setItem("cat_prep_plan", JSON.stringify(newPlan));

    // Reset progress on new plan
    const newProgress = {
      completedCount: 0,
      streak: 0,
      badges: [],
      subjectCounts: { QA: 0, VARC: 0, DILR: 0 },
    };
    setProgress(newProgress);
    localStorage.setItem("cat_prep_progress", JSON.stringify(newProgress));
  };

  const checkBadges = (currentProgress) => {
    const unlockedBadges = [...(currentProgress.badges || [])];
    let newBadgeUnlocked = false;

    // Calculate total tasks for percentage based badges
    const totalTasks = plan.reduce((acc, day) => acc + day.tasks.length, 0);

    BADGES.forEach((badge) => {
      if (!unlockedBadges.includes(badge.id)) {
        // Check condition
        // Some badges might need total count
        if (badge.id === "half_way") {
          if (badge.condition(currentProgress, totalTasks)) {
            unlockedBadges.push(badge.id);
            newBadgeUnlocked = true;
          }
        } else {
          if (badge.condition(currentProgress)) {
            unlockedBadges.push(badge.id);
            newBadgeUnlocked = true;
          }
        }
      }
    });

    if (newBadgeUnlocked) {
      // Could trigger a toast notification here
      console.log("New Badge Unlocked!", unlockedBadges);
    }

    return unlockedBadges;
  };

  const updateProgress = (task, isCompleted) => {
    const newProgress = { ...progress };

    // Update counts
    newProgress.completedCount =
      (newProgress.completedCount || 0) + (isCompleted ? 1 : -1);

    // Update subject counts
    const subject = task.subject;
    if (!newProgress.subjectCounts)
      newProgress.subjectCounts = { QA: 0, VARC: 0, DILR: 0 };
    newProgress.subjectCounts[subject] =
      (newProgress.subjectCounts[subject] || 0) + (isCompleted ? 1 : -1);

    // Update streak (simplified logic)
    if (isCompleted) {
      newProgress.streak = newProgress.streak || 0;
    }

    // Check Badges
    newProgress.badges = checkBadges(newProgress);

    setProgress(newProgress);
    localStorage.setItem("cat_prep_progress", JSON.stringify(newProgress));
  };

  const toggleSubtopic = (dayIndex, taskId, subtopicIndex) => {
    const newPlan = [...plan];
    const day = newPlan[dayIndex];
    const task = day.tasks.find((t) => t.id === taskId);

    if (task && task.subtopics) {
      const subtopic = task.subtopics[subtopicIndex];
      subtopic.completed = !subtopic.completed;

      // Check if all subtopics are completed
      const allCompleted = task.subtopics.every((s) => s.completed);

      // Only update parent if status changed
      if (task.completed !== allCompleted) {
        task.completed = allCompleted;
        updateProgress(task, allCompleted);
      }

      setPlan(newPlan);
      localStorage.setItem("cat_prep_plan", JSON.stringify(newPlan));
    }
  };

  const markTaskComplete = (dayIndex, taskId) => {
    const newPlan = [...plan];
    const day = newPlan[dayIndex];
    if (day) {
      const task = day.tasks.find((t) => t.id === taskId);
      if (task) {
        // Toggle completion
        const wasCompleted = task.completed;
        task.completed = !wasCompleted;

        // Sync subtopics
        if (task.subtopics) {
          task.subtopics.forEach((s) => (s.completed = task.completed));
        }

        setPlan(newPlan);
        localStorage.setItem("cat_prep_plan", JSON.stringify(newPlan));

        updateProgress(task, task.completed);
      }
    }
  };

  return (
    <StudyContext.Provider
      value={{
        user,
        plan,
        progress,
        loading,
        startPrep,
        markTaskComplete,
        toggleSubtopic,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};
