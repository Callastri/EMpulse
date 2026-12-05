import {
  auth, db, googleProvider,
  signInWithPopup, signInWithRedirect, getRedirectResult,
  setPersistence, browserLocalPersistence, onAuthStateChanged, signOut,
  doc, getDoc, setDoc, collection, getDocs
} from "./config/firebase.js";

import {
  I18N, CATEGORY_TRANSLATIONS, getCategoryLabel, normalizeCategory
} from "./data/i18n.js";

import {
  EXCEL_PRODUCTS_286, ALL_DEFAULT_PRODUCTS
} from "./data/products.js";

import {
  DEFAULT_EXERCISES_CATALOG, EXERCISE_CATEGORIES, EXERCISE_TYPES,
  normalizeExerciseCategory, normalizeExerciseType
} from "./data/exercises.js";

// ==================== 4. APP STATE ====================
let currentLang = localStorage.getItem("empulse_lang") || "nl";
let currentUser = null;
let activeTab = "dashboard";
let selectedDate = new Date().toISOString().slice(0, 10);
let activeMealSlotIndex = 0;
let addFoodSourceMode = "products";
let selectedFoodForMeal = null;
let tempPrepIngredients = [];
let tempRoutineExercises = [];

// Seed productsMap once in memory; Cloud shared_products & userData.customProducts merge non-destructively on top!
let productsMap = new Map();
ALL_DEFAULT_PRODUCTS.forEach(p => productsMap.set(p.id, { ...p }));

const DEFAULT_DASHBOARD_WIDGETS = {
  dailyScore: true,
  streak: true,
  steps: true,
  dailyGoals: true,
  macros: true,
  quickActions: true,
  cycle: true,
  body: true,
  goals: true,
  fridge: true,
  sport: true,
  prs: true
};

const DEFAULT_WIDGET_ORDER = [
  "dailyScore",
  "streak",
  "steps",
  "dailyGoals",
  "macros",
  "quickActions",
  "cycle",
  "body",
  "goals",
  "fridge",
  "sport",
  "prs"
];

let tempWorkoutSets = [{ reps: 10, weight: 20 }];
let tempWidgetOrder = [...DEFAULT_WIDGET_ORDER];

let userData = {
  schemaVersion: 5,
  lang: currentLang,
  waterGoal: 2500,
  stepGoal: 10000,
  customExercises: [],
  exerciseCatalogOverrides: {},
  customProducts: {},
  workoutRoutines: [],
  mealSlots: ["Breakfast 1", "Morning snack", "Lunch", "Afternoon snack", "Dinner", "Evening snack", "Breakfast 2"],
  macroProfiles: [
    { id: "prof_standard", name: "Standaard / Standard", kcal: 2100, protein: 155, carbs: 210, fat: 65, fiber: 30 },
    { id: "prof_training", name: "Trainingsdag / Training Day", kcal: 2450, protein: 170, carbs: 275, fat: 70, fiber: 35 },
    { id: "prof_rest", name: "Rustdag / Rest Day", kcal: 1850, protein: 150, carbs: 155, fat: 65, fiber: 28 }
  ],
  weeklySchedule: { 0: "prof_rest", 1: "prof_training", 2: "prof_standard", 3: "prof_training", 4: "prof_standard", 5: "prof_training", 6: "prof_rest" },
  days: {},
  mealPreps: [],
  fridge: [],
  workouts: [],
  goals: [],
  photos: [],
  bodyMeasurements: [],
  bodySchedule: {
    weighFreq: "weekly",
    weighDay: 1,
    measureFreq: "monthly",
    measureDay: 1
  },
  cycleSettings: {
    avgCycleLength: 28,
    avgPeriodLength: 5
  },
  cycleLogs: [],
  dashboardWidgets: { ...DEFAULT_DASHBOARD_WIDGETS },
  dashboardWidgetOrder: [...DEFAULT_WIDGET_ORDER]
};
