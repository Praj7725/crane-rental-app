import { Component } from '@angular/core';
import { fadeIn } from '../../shared/animations';
@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  animations: [fadeIn]
})
export class AboutComponent {
  milestones = [
    { year: '2003', title: 'Company Founded', description: 'Started with a vision to revolutionize crane rental services' },
    { year: '2008', title: 'Fleet Expansion', description: 'Expanded our fleet to 50+ modern cranes' },
    { year: '2015', title: 'National Presence', description: 'Established operations across 15 states' },
    { year: '2023', title: 'Industry Leader', description: '150+ cranes and 500+ successful projects' }
  ];
}
