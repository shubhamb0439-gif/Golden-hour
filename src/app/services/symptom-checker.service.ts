import { Injectable } from '@angular/core';

export interface Symptom {
  id: string;
  question: string;
  severity: 'high' | 'medium' | 'low';
}

export interface FirstAidVideo {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  priority: number;
}

export interface SymptomAssessment {
  severity: 'critical' | 'urgent' | 'moderate';
  message: string;
  videos: FirstAidVideo[];
  callEmergency: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SymptomCheckerService {
  private symptoms: Symptom[] = [
    {
      id: 'chest_pain',
      question: 'Are you experiencing chest pain or pressure?',
      severity: 'high'
    },
    {
      id: 'shortness_breath',
      question: 'Do you have shortness of breath or difficulty breathing?',
      severity: 'high'
    },
    {
      id: 'arm_pain',
      question: 'Do you have pain in your arm, shoulder, neck, or jaw?',
      severity: 'high'
    },
    {
      id: 'sweating',
      question: 'Are you experiencing unusual sweating or cold sweat?',
      severity: 'medium'
    },
    {
      id: 'nausea',
      question: 'Do you feel nauseous or lightheaded?',
      severity: 'medium'
    },
    {
      id: 'fatigue',
      question: 'Are you experiencing unusual fatigue or weakness?',
      severity: 'medium'
    },
    {
      id: 'irregular_heartbeat',
      question: 'Do you feel irregular heartbeat or palpitations?',
      severity: 'high'
    }
  ];

  private firstAidVideos: FirstAidVideo[] = [
    {
      id: 'cpr',
      title: 'How to Perform CPR',
      description: 'Learn hands-only CPR for heart attack emergencies',
      videoUrl: 'https://www.youtube.com/embed/n5hP4DIBCEE',
      duration: '3:45',
      priority: 1
    },
    {
      id: 'aspirin',
      title: 'Aspirin Administration',
      description: 'Safe way to administer aspirin during heart attack',
      videoUrl: 'https://www.youtube.com/embed/ZhKHDQKp_8w',
      duration: '2:30',
      priority: 2
    },
    {
      id: 'recovery_position',
      title: 'Recovery Position',
      description: 'How to place someone in recovery position',
      videoUrl: 'https://www.youtube.com/embed/lh6KFJNYUp8',
      duration: '2:15',
      priority: 3
    },
    {
      id: 'conscious_care',
      title: 'Care for Conscious Patient',
      description: 'Steps to help someone experiencing heart attack symptoms',
      videoUrl: 'https://www.youtube.com/embed/XJvvOY9xPdg',
      duration: '4:20',
      priority: 4
    },
    {
      id: 'call_emergency',
      title: 'When and How to Call Emergency Services',
      description: 'Critical information to provide when calling for help',
      videoUrl: 'https://www.youtube.com/embed/3qxQc0WJKac',
      duration: '3:00',
      priority: 5
    }
  ];

  getSymptoms(): Symptom[] {
    return this.symptoms;
  }

  assessSymptoms(selectedSymptoms: string[]): SymptomAssessment {
    const highSeverityCount = selectedSymptoms.filter(id => {
      const symptom = this.symptoms.find(s => s.id === id);
      return symptom?.severity === 'high';
    }).length;

    const mediumSeverityCount = selectedSymptoms.filter(id => {
      const symptom = this.symptoms.find(s => s.id === id);
      return symptom?.severity === 'medium';
    }).length;

    if (highSeverityCount >= 2) {
      return {
        severity: 'critical',
        message: 'CRITICAL: Multiple severe symptoms detected. Call emergency services IMMEDIATELY (911/108). You may be experiencing a heart attack.',
        videos: this.firstAidVideos.filter(v => ['cpr', 'aspirin', 'call_emergency', 'conscious_care'].includes(v.id)),
        callEmergency: true
      };
    } else if (highSeverityCount === 1 || mediumSeverityCount >= 3) {
      return {
        severity: 'urgent',
        message: 'URGENT: Concerning symptoms detected. Seek medical attention immediately or call emergency services.',
        videos: this.firstAidVideos.filter(v => ['aspirin', 'call_emergency', 'conscious_care', 'recovery_position'].includes(v.id)),
        callEmergency: true
      };
    } else if (selectedSymptoms.length > 0) {
      return {
        severity: 'moderate',
        message: 'Monitor your symptoms closely. If they worsen or new symptoms appear, seek medical help immediately.',
        videos: this.firstAidVideos.filter(v => ['conscious_care', 'call_emergency'].includes(v.id)),
        callEmergency: false
      };
    } else {
      return {
        severity: 'moderate',
        message: 'No symptoms selected. If you experience any heart-related symptoms, use this checker immediately.',
        videos: [],
        callEmergency: false
      };
    }
  }

  getAllVideos(): FirstAidVideo[] {
    return this.firstAidVideos.sort((a, b) => a.priority - b.priority);
  }
}
