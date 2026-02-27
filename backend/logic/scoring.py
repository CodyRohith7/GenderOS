from typing import Dict, Any, List

def parse_time_input(value: Any) -> float:
    """
    Parses time inputs like "8", "8 hours", "8 HOUR", "30 mins", "30m".
    Returns hours as float.
    """
    if not value:
        return 0.0
    
    s = str(value).lower().strip()
    
    # Handle simple numbers
    try:
        return float(s)
    except ValueError:
        pass
    
    # Handle suffixes
    hours = 0.0
    if 'h' in s:
        # distinct "h" or "hour"
        parts = s.split('h')
        try:
            hours += float(parts[0].strip())
        except ValueError:
            pass
    elif 'm' in s and 'h' not in s:
         # Minutes only
         parts = s.split('m')
         try:
             hours += float(parts[0].strip()) / 60.0
         except ValueError:
             pass
    else:
        # Fallback regex or simple extraction could go here, 
        # but for MVP let's try to extract the first number
        import re
        match = re.search(r"(\d+(\.\d+)?)", s)
        if match:
            hours = float(match.group(1))
            
    return hours

def calculate_indices(responses: Dict[str, Any]) -> Dict[str, float]:
    """
    Computes 4 quantified indices:
    1. Unpaid Care & Load
    2. Norm Pressure
    3. Safety & Coercion Risk
    4. Opportunity & Leadership Gap
    """
    
    # --- MAPPING qIDs to Semantic Keys ---
    # Common
    hours_paid = parse_time_input(responses.get('q4'))
    hours_chores = parse_time_input(responses.get('q5')) + parse_time_input(responses.get('q19')) # q19 is Woman branch chores
    hours_care = parse_time_input(responses.get('q6')) + parse_time_input(responses.get('q20')) # q20 is Woman branch care
    hours_personal = parse_time_input(responses.get('q7')) + parse_time_input(responses.get('q17')) # q17 is Men branch hobbies
    
    # Norms (Man: q9-q11, q16; Woman: q24, q27)
    norm_score = 0
    norm_count = 0
    
    # Safety (Man: q15; Woman: q21, q23)
    safety_flags = 0
    
    # Opportunity (Man: q14, q18; Woman: q22, q26)
    opp_score = 50.0

    # --- 1. Unpaid Care & Load ---
    total_unpaid = hours_chores + hours_care
    # Normalize: benchmarks (Female ~4h/day, Male ~1.5h/day). 
    # Let's cap at 12 hours/day for "Extreme" (100).
    unpaid_care_score = min((total_unpaid / 12.0) * 100, 100.0)

    # --- 2. Norm Pressure ---
    # Map text answers to scores 1-5
    agreement_map = {
        'strongly agree': 5, 'agree': 4, 'neutral': 3, 'disagree': 2, 'strongly disagree': 1,
        'very comfortable': 1, 'somewhat': 2, 'uncomfortable': 4, 'very uncomfortable': 5,
        'always': 5, 'often': 4, 'sometimes': 3, 'rarely': 2, 'never': 1,
        'intense': 5, 'strong': 4, 'moderate': 3, 'mild': 2
    }
    
    # Helper to score text
    def get_score(qid):
        ans = str(responses.get(qid, '')).lower()
        for key, val in agreement_map.items():
            if key in ans:
                return val
        return 0

    # Men Norms
    if responses.get('q2') == 'Man':
        norm_score += get_score('q9') # Provider pressure (High=Bad)
        norm_score += get_score('q10') # Vulnerability (High=Bad/Uncomfortable)
        norm_score += get_score('q16') # Real men don't cry (High=Bad)
        norm_count = 3
    
    # Women Norms
    if responses.get('q2') == 'Woman':
        norm_score += get_score('q24') # "Not for girls"
        norm_score += get_score('q27') # Appearance pressure
        norm_count = 2

    # Calculate Norm Score
    if norm_count > 0:
        avg_norm = norm_score / norm_count
        norm_pressure_score = (avg_norm / 5.0) * 100.0
    else:
        norm_pressure_score = 0.0

    # --- 3. Safety & Coercion Risk ---
    # Women Safety
    if responses.get('q2') == 'Woman':
        if 'strict' in str(responses.get('q21', '')).lower() or 'arrest' in str(responses.get('q21', '')).lower(): 
            safety_flags += 2
        if responses.get('q23') == 'Yes': # Unwanted contact
            safety_flags += 3
            
    # Men Safety (Physical)
    if responses.get('q2') == 'Man':
         if get_score('q15') >= 3: # Often/Always unsafe
             safety_flags += 2

    if safety_flags == 0:
        safety_risk_score = 10.0 # Baseline low
        risk_tier = "Low"
    elif safety_flags <= 2:
        safety_risk_score = 50.0
        risk_tier = "Medium"
    else:
        safety_risk_score = 90.0
        risk_tier = "High"

    # --- 4. Opportunity & Leadership Gap ---
    # Lower score = Better opportunity (Gap is low)
    # Higher score = High Gap (Bad)
    gap_score = 50.0 
    
    if responses.get('q2') == 'Man':
        if responses.get('q18') == 'Yes': # Leadership
            gap_score -= 20
        if 'me always' in str(responses.get('q14', '')).lower(): # Financial decision
            gap_score -= 10
            
    if responses.get('q2') == 'Woman':
        if responses.get('q22') == 'Yes': # Independent career decisions
            gap_score -= 20
        # q26 Leadership barriers
        if 'not interested' not in str(responses.get('q26', '')).lower():
            # If they are blocked by something other than interest, gap increases
            gap_score += 20
            
    opportunity_gap_score = max(0.0, min(gap_score, 100.0))

    return {
        "unpaid_care_score": round(unpaid_care_score, 1),
        "norm_pressure_score": round(norm_pressure_score, 1),
        "safety_risk_score": round(safety_risk_score, 1),
        "opportunity_gap_score": round(opportunity_gap_score, 1),
        "derived_risk_tier": risk_tier
    }
