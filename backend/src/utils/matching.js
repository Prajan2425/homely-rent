const accepts = (a, b) => a.preferredGender === "ANY" || a.preferredGender === b.gender;

// Returns 0-100. 0 means not compatible at all.
export const matchScore = (a, b) => {
    if (a.city !== b.city || !accepts(a, b) || !accepts(b, a)) return 0;
    const overlap = Math.min(a.budgetMax, b.budgetMax) - Math.max(a.budgetMin, b.budgetMin);
    if (overlap < 0) return 0;

    let score = 35; // budgets overlap
    if (a.areas.some((area) => b.areas.includes(area))) score += 20;
    if (a.sleepSchedule === b.sleepSchedule || [a.sleepSchedule, b.sleepSchedule].includes("FLEXIBLE")) score += 15;
    if (a.smoker === b.smoker) score += 15;
    if (a.hasPets === b.hasPets) score += 5;
    score += 10 - Math.abs(a.cleanliness - b.cleanliness) * 2.5;
    return Math.round(score);
};
