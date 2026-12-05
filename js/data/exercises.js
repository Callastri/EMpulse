export const DEFAULT_EXERCISES_CATALOG = [
  ["Ab Wheel Rollout", "Core", "Bodyweight"],
  ["Band-Assisted Pull-Ups", "Back", "Compound"],
  ["Barbell Bench Press", "Chest", "Compound"],
  ["Barbell Bicep Curls", "Biceps", "Isolation"],
  ["Barbell Row", "Back", "Compound"],
  ["Battle Ropes", "Cardio", "Cardio"],
  ["Bear Walk (Bear Crawl)", "Core / Functional", "Bodyweight"],
  ["Bicep Curl Machine", "Biceps", "Isolation"],
  ["Bulgarian Split Squat", "Legs & Glutes", "Compound"],
  ["Burpees", "Bodyweight", "Bodyweight"],
  ["Cable Crunch", "Core", "Isolation"],
  ["Calf Raises", "Legs & Glutes", "Isolation"],
  ["Chest Fly", "Chest", "Isolation"],
  ["Chin-Ups", "Back", "Compound"],
  ["Close-Grip Lat Pulldown", "Back", "Compound"],
  ["Cycling", "Cardio", "Cardio"],
  ["Dancing", "Cardio", "Cardio"],
  ["Dead Bugs", "Core", "Bodyweight"],
  ["Deadlift", "Legs & Glutes", "Compound"],
  ["Dumbbell Bench Press", "Chest", "Compound"],
  ["Dumbbell Bicep Curls", "Biceps", "Isolation"],
  ["Dumbbell Shoulder Press", "Shoulders", "Compound"],
  ["Elliptical Cross-Trainer", "Cardio", "Cardio"],
  ["EZ-Bar Upright Row", "Shoulders", "Compound"],
  ["Face Pulls", "Shoulders & Rear Delts", "Isolation"],
  ["Farmer's Carry", "Core / Functional", "Functional"],
  ["Gorilla Rows", "Back", "Compound"],
  ["Hammer Curl", "Biceps", "Isolation"],
  ["Hanging Leg Raises", "Core", "Bodyweight"],
  ["HIIT Sprints", "Cardio", "Cardio"],
  ["Hip Abduction", "Legs & Glutes", "Isolation"],
  ["Hip Adduction", "Legs & Glutes", "Isolation"],
  ["Hip Thrust", "Legs & Glutes", "Compound"],
  ["Incline Dumbbell Bench Press", "Chest", "Compound"],
  ["Incline Treadmill Walk (12-3-30)", "Cardio", "Cardio"],
  ["Jump Rope", "Cardio", "Cardio"],
  ["Kettlebell Swings", "Core / Functional", "Functional"],
  ["Lat Pulldown", "Back", "Compound"],
  ["Lat Pullover", "Back", "Isolation"],
  ["Lateral Raises", "Shoulders", "Isolation"],
  ["Leg Extension", "Legs & Glutes", "Isolation"],
  ["Leg Press", "Legs & Glutes", "Compound"],
  ["Lying Leg Curl", "Legs & Glutes", "Isolation"],
  ["Machine Shoulder Press", "Shoulders", "Compound"],
  ["Overhead Press (Barbell)", "Shoulders", "Compound"],
  ["Overhead Tricep Extension", "Triceps", "Isolation"],
  ["Plank", "Core", "Bodyweight"],
  ["Pull-ups", "Back", "Compound"],
  ["Push-Ups", "Bodyweight", "Bodyweight"],
  ["Rear Delt Fly", "Shoulders & Rear Delts", "Isolation"],
  ["Romanian Deadlift (RDL)", "Legs & Glutes", "Compound"],
  ["Rowing", "Cardio", "Cardio"],
  ["Running", "Cardio", "Cardio"],
  ["Russian Twists", "Core", "Bodyweight"],
  ["Seated Cable Row", "Back", "Compound"],
  ["Seated Leg Curl", "Legs & Glutes", "Isolation"],
  ["Single-Arm Cable Plank Row", "Core", "Functional"],
  ["Single-Arm Cable Pushdown", "Triceps", "Isolation"],
  ["Single-Arm Dumbbell Row", "Back", "Compound"],
  ["Sit-Ups", "Core", "Bodyweight"],
  ["Skullcrushers", "Triceps", "Isolation"],
  ["Squat (Barbell)", "Legs & Glutes", "Compound"],
  ["Stairclimber", "Cardio", "Cardio"],
  ["Standing Cable Rotation / Rotational Cable Push", "Core", "Functional"],
  ["Suitcase Carry", "Core / Functional", "Functional"],
  ["Supine Bench Press", "Chest", "Compound"],
  ["Tricep Dips", "Triceps", "Compound"],
  ["Tricep Rope Pushdown", "Triceps", "Isolation"],
  ["Triceps Bar Pushdown", "Triceps", "Isolation"],
  ["Walking", "Cardio", "Cardio"],
  ["Zercher Bench Squat", "Legs & Glutes", "Compound"]
];

export const EXERCISE_CATEGORIES = [
  "Legs & Glutes", "Back", "Chest", "Shoulders", "Shoulders & Rear Delts",
  "Biceps", "Triceps", "Core", "Core / Functional", "Bodyweight", "Cardio"
];

export const EXERCISE_TYPES = ["Compound", "Isolation", "Bodyweight", "Functional", "Cardio"];

export function normalizeExerciseCategory(cat) {
  if (!cat) return "Core / Functional";
  const s = String(cat).trim();
  const lower = s.toLowerCase();
  if (lower === "legs" || lower === "glutes" || lower === "legs & glutes" || lower === "benen") return "Legs & Glutes";
  if (lower === "back" || lower === "rug") return "Back";
  if (lower === "chest" || lower === "borst") return "Chest";
  if (lower === "shoulders" || lower === "schouders") return "Shoulders";
  if (lower === "shoulders & rear delts" || lower === "rear delts") return "Shoulders & Rear Delts";
  if (lower === "biceps") return "Biceps";
  if (lower === "triceps") return "Triceps";
  if (lower === "core" || lower === "abs" || lower === "buik") return "Core";
  if (lower === "core / functional" || lower === "functional") return "Core / Functional";
  if (lower === "bodyweight") return "Bodyweight";
  if (lower === "cardio") return "Cardio";
  return s;
}

export function normalizeExerciseType(tp) {
  if (!tp) return "Compound";
  const s = String(tp).trim();
  const lower = s.toLowerCase();
  if (lower === "compound") return "Compound";
  if (lower === "isolation" || lower === "isolatie") return "Isolation";
  if (lower === "bodyweight") return "Bodyweight";
  if (lower === "functional" || lower === "functioneel") return "Functional";
  if (lower === "cardio") return "Cardio";
  return s;
}
