export interface User {
    id: number;
    username: string;
    email: string;
    gender: string;
    age_range: string;
    role: string;
    organization_id?: string;
    is_active: boolean;
    household_id?: string;
}

export interface UserCreate {
    username: string;
    email: string;
    password: string;
    gender: string;
    age_range: string;
    role: string;
}

export interface SurveyResponse {
    id: number;
    user_id: number;
    responses: Record<string, any>;
    timestamp: string;
}

export interface SurveyResponseCreate {
    responses: Record<string, any>;
}

export interface Score {
    id: number;
    user_id: number;
    unpaid_care_score: number;
    norm_pressure_score: number;
    safety_risk_score: number;
    opportunity_gap_score: number;
    derived_risk_tier: string;
    timestamp: string;
}

export interface AnalyticsData {
    unpaid_care_by_gender: { gender: string; score: number }[];
    risk_distribution: { tier: string; count: number }[];
    opportunity_gap_by_gender: { gender: string; score: number }[];
}
