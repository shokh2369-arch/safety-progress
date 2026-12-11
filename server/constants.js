// Allowed values — must match the lists in public/app.js
export const CATEGORIES = ['inspection', 'training', 'compliance', 'audit', 'admin', 'testing', 'action', 'incident'];
export const ENTRY_STATUS = ['done', 'progress', 'planned'];
export const PRIORITY = ['low', 'medium', 'high'];
export const DOCS = ['cdl', 'med', 'clearinghouse', 'mvr', 'psp', 'drug', 'application', 'contract'];
export const DOC_STATUS = ['missing', 'pending', 'done', 'issue', 'na'];
export const DRIVER_TYPES = ['owner', 'company', 'lease'];
export const STAGES = ['applicant', 'onboarding', 'hired', 'rejected', 'inactive'];
export const INSURANCE = ['not', 'checking', 'insured'];
export const GOAL_KEYS = [...CATEGORIES, 'hires'];
export const REPORT_FIELDS = ['summary', 'achievements', 'challenges', 'next'];
export const AUTO_LOCK = [0, 5, 15, 30, 60];
