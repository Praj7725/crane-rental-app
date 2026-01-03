import { Component } from '@angular/core';
import { fadeIn } from '../../shared/animations';

@Component({
  selector: 'app-safety',
  templateUrl: './safety.component.html',
  styleUrls: ['./safety.component.scss'],
  animations: [fadeIn]
})
export class SafetyComponent {
safetyPolicies = [
    {
      icon: '📋',
      title: 'Comprehensive Safety Protocols',
      description: 'Detailed SOPs for every operation covering pre-checks, execution, and post-operation procedures.'
    },
    {
      icon: '👷',
      title: 'Mandatory PPE Compliance',
      description: 'All personnel must wear appropriate safety gear including helmets, safety boots, gloves, and harnesses.'
    },
    {
      icon: '🎓',
      title: 'Regular Training Programs',
      description: 'Continuous training and certification programs for operators and support staff on latest safety practices.'
    },
    {
      icon: '🔍',
      title: 'Daily Equipment Inspections',
      description: 'Thorough pre-operation inspections of all equipment to ensure mechanical integrity and safety compliance.'
    },
    {
      icon: '📡',
      title: 'Real-time Monitoring',
      description: 'Advanced monitoring systems track equipment performance and operator compliance during operations.'
    },
    {
      icon: '🚨',
      title: 'Emergency Response Plan',
      description: 'Well-defined emergency protocols with trained first responders available at all project sites.'
    }
  ];
}
