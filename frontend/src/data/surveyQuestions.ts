export interface Question {
    id: string;
    text: string;
    type: 'text' | 'number' | 'scale' | 'choice' | 'boolean';
    options?: string[];
    next?: string;
    category?: 'time' | 'norm' | 'safety' | 'power' | 'demographics' | 'other' | 'money' | 'health';
    variations?: {
        gender?: string; // 'Man', 'Woman', 'Non-binary'
        age?: string;    // '18-25', '46+'
        text: string;
    }[];
}

export const surveyQuestions: Question[] = [
    // --- CORE FLOW (Q1-Q8) ---
    {
        id: 'q1',
        text: "Hi! I'm GenderOS. This is a quick, anonymous chat to understand your daily life. No personal info stored. First, how old are you?",
        type: 'choice',
        options: ['18-25', '26-35', '36-45', '46+'],
        next: 'q2',
        category: 'demographics'
    },
    {
        id: 'q2',
        text: "What term best describes your gender identity?",
        type: 'choice',
        options: ['Man', 'Woman', 'Non-binary', 'Prefer not to say', 'Other'],
        next: 'q3',
        category: 'demographics'
    },
    {
        id: 'q3',
        text: "Where do you spend most of your day?",
        type: 'choice',
        options: ['University campus', 'Workplace', 'Home', 'Other'],
        next: 'q4',
        category: 'other',
        variations: [
            { gender: 'Man', text: "Where does your daily grind usually happen, bro?" }, // Example of informal tone for younger men if we had age logic combined, but keeping simple for now
            { gender: 'Woman', text: "Where do you spend the majority of your day?" }
        ]
    },
    {
        id: 'q4',
        text: "Yesterday, roughly how many hours did you spend on PAID work or STUDY?",
        type: 'number',
        next: 'q5',
        category: 'time',
        variations: [
            { gender: 'Man', text: "How many hours did you clock in for work or study yesterday?" },
            { gender: 'Woman', text: "How much time did you dedicate to your job or studies yesterday?" }
        ]
    },
    {
        id: 'q5',
        text: "Roughly how many hours did you spend on UNPAID household chores (cooking, cleaning, laundry)?",
        type: 'number',
        next: 'q6',
        category: 'time',
        variations: [
            { gender: 'Man', text: "Be honest - how much time did you actually spend on chores like cleaning or cooking yesterday?" },
            { gender: 'Woman', text: "How many hours went into household chores (cooking, cleaning, laundry) yesterday?" }
        ]
    },
    {
        id: 'q6',
        text: "Roughly how many hours did you spend on CAREGIVING (children, elders, family)?",
        type: 'number',
        next: 'q7',
        category: 'time'
    },
    {
        id: 'q7',
        text: "Roughly how many hours did you have for PERSONAL time (hobbies, rest, friends)?",
        type: 'number',
        next: 'q8',
        category: 'time',
        variations: [
            { gender: 'Woman', text: "Did you manage to find any time for yourself? If so, how many hours?" }
        ]
    },
    {
        id: 'q8',
        text: "Do you feel your daily routine is balanced?",
        type: 'boolean',
        options: ['Yes', 'No'],
        next: 'BRANCH_POINT', // Special marker for logic
        category: 'other'
    },

    // --- MAN BRANCH (Q9-Q18) ---
    {
        id: 'q9',
        text: "Do you feel pressure to be the main financial provider for your family/household?",
        type: 'choice',
        options: ['Strongly agree', 'Agree', 'Neutral', 'Disagree', 'Strongly disagree'],
        next: 'q10',
        category: 'norm'
    },
    {
        id: 'q10',
        text: "How comfortable are you sharing emotions/vulnerability with friends or family?",
        type: 'choice',
        options: ['Very comfortable', 'Somewhat', 'Neutral', 'Uncomfortable', 'Very uncomfortable'],
        next: 'q11',
        category: 'norm'
    },
    {
        id: 'q11',
        text: "Have you ever been discouraged from taking caregiving roles (childcare, elder care) because 'that's women's work'?",
        type: 'choice',
        options: ['Yes often', 'Yes sometimes', 'No', 'Never thought about it'],
        next: 'q12',
        category: 'norm'
    },
    {
        id: 'q12',
        text: "Do you feel pressure to choose 'high-status' careers (engineering, medicine, business) over what interests you most?",
        type: 'choice',
        options: ['Yes always', 'Often', 'Sometimes', 'Rarely', 'Never'],
        next: 'q13',
        category: 'money'
    },
    {
        id: 'q13',
        text: "How likely are you to seek professional mental health help if struggling?",
        type: 'choice',
        options: ['Very likely', 'Likely', 'Maybe', 'Unlikely', 'Very unlikely'],
        next: 'q14',
        category: 'health'
    },
    {
        id: 'q14',
        text: "In your household, who usually decides on MAJOR money spending?",
        type: 'choice',
        options: ['Me always', 'Me usually', 'Shared', 'Others usually', 'Others always'],
        next: 'q15',
        category: 'power'
    },
    {
        id: 'q15',
        text: "In the past month, have you felt physically unsafe?",
        type: 'choice',
        options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'],
        next: 'q16',
        category: 'safety'
    },
    {
        id: 'q16',
        text: "Do you agree with the statement: 'Real men don't cry'?",
        type: 'choice',
        options: ['Strongly agree', 'Agree', 'Neutral', 'Disagree', 'Strongly disagree'],
        next: 'q17',
        category: 'norm'
    },
    {
        id: 'q17',
        text: "How many hours/week do you get for hobbies/relaxing WITHOUT guilt?",
        type: 'choice',
        options: ['0-2h', '3-5h', '6-10h', '11-15h', '15h+'],
        next: 'q35', // New question link
        category: 'time'
    },
    {
        id: 'q35',
        text: "Have you ever felt judged for not being 'muscular' or 'strong' enough?",
        type: 'choice',
        options: ['Often', 'Sometimes', 'Rarely', 'Never'],
        next: 'q18',
        category: 'norm'
    },
    {
        id: 'q18',
        text: "Are you currently in any leadership position?",
        type: 'choice',
        options: ['Yes', 'No', 'Interested but haven\'t tried'],
        next: 'q28', // Jump to Common
        category: 'power'
    },

    // --- WOMAN BRANCH (Q19-Q27) ---
    {
        id: 'q19',
        text: "How many hours/week do you spend on ALL household chores total (cooking, cleaning, laundry, etc)?",
        type: 'choice',
        options: ['0-5h', '6-10h', '11-20h', '21-30h', '30h+'],
        next: 'q20',
        category: 'time'
    },
    {
        id: 'q20',
        text: "Do you provide care for children, elders, or disabled family members?",
        type: 'choice',
        options: ['No', 'Yes 1-10h', 'Yes 11-20h', 'Yes 21h+'],
        next: 'q21',
        category: 'time'
    },
    {
        id: 'q21',
        text: "Are there rules/restrictions about when or how late you can stay out?",
        type: 'choice',
        options: ['No restrictions', 'Soft rules', 'Strict curfew', 'House arrest level'],
        next: 'q22',
        category: 'safety',
        variations: [
            { age: '18-25', text: "Do your parents or guardians have strict rules about what time you must be home?" }
        ]
    },
    {
        id: 'q22',
        text: "Can you make independent decisions about your own Career/Study choices?",
        type: 'boolean',
        options: ['Yes', 'No'],
        next: 'q23',
        category: 'power'
    },
    {
        id: 'q23',
        text: "In the past 6 months, have you experienced unwanted physical contact or controlling behavior?",
        type: 'boolean',
        options: ['Yes', 'No'],
        next: 'q36', // New question link
        category: 'safety'
    },
    {
        id: 'q36',
        text: "Do you feel safe walking alone in your neighborhood at night?",
        type: 'choice',
        options: ['Very safe', 'Safe', 'Unsafe', 'Very unsafe'],
        next: 'q24',
        category: 'safety'
    },
    {
        id: 'q24',
        text: "Have you faced comments like 'That's not for girls' about your career/study choice?",
        type: 'choice',
        options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'],
        next: 'q25',
        category: 'norm'
    },
    {
        id: 'q25',
        text: "How often do you manage others' emotions/schedules to keep peace (Emotional Labor)?",
        type: 'choice',
        options: ['Never', 'Rarely', 'Often', 'Always', 'Constantly'],
        next: 'q37', // New question link
        category: 'time'
    },
    {
        id: 'q37',
        text: "Do you often prioritize others' needs over your own well-being?",
        type: 'choice',
        options: ['Always', 'Often', 'Sometimes', 'Rarely', 'Never'],
        next: 'q26',
        category: 'health'
    },
    {
        id: 'q26',
        text: "What prevents you from leadership roles?",
        type: 'choice',
        options: ['Not interested', 'No opportunity', 'Discouraged by others', 'Lack confidence', 'Other'],
        next: 'q27',
        category: 'power'
    },
    {
        id: 'q27',
        text: "Do you feel pressure about your clothing, weight, or appearance?",
        type: 'choice',
        options: ['Never', 'Mild', 'Moderate', 'Strong', 'Intense'],
        next: 'q28', // Jump to Common
        category: 'norm'
    },

    // --- COMMON ENDING (Q28-Q32) ---
    {
        id: 'q28',
        text: "On a scale of 1-10, how satisfied are you with how your time/energy is distributed? (1=Drained, 10=Balanced)",
        type: 'scale',
        next: 'q29',
        category: 'other'
    },
    {
        id: 'q29',
        text: "How willing are you to change your current arrangements?",
        type: 'choice',
        options: ['Very willing', 'Willing', 'Neutral', 'Resistant', 'Very resistant'],
        next: 'q30',
        category: 'other',
        variations: [
            { gender: 'Man', text: "Are you open to shaking things up to get better balance?" }
        ]
    },
    {
        id: 'q30',
        text: "What's your biggest daily challenge right now? (Short phrase)",
        type: 'text',
        next: 'q31',
        category: 'other'
    },
    {
        id: 'q31',
        text: "Who would you go to if you needed to talk about personal struggles?",
        type: 'choice',
        options: ['No one', 'Friend', 'Family', 'Professional', 'Multiple people'],
        next: 'q38', // New question
        category: 'health'
    },
    {
        id: 'q38',
        text: "Do you believe gender roles in society need to change?",
        type: 'choice',
        options: ['Yes, drastically', 'Yes, somewhat', 'No, they are fine', 'No, return to tradition'],
        next: 'q32',
        category: 'norm'
    },
    {
        id: 'q32',
        text: "On a scale of 1-10, how hopeful are you that your situation can improve?",
        type: 'scale',
        next: 'end',
        category: 'other'
    }
];
