import { Component } from '@angular/core';
import { fadeIn } from '../../shared/animations';
@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.scss'],
  animations: [fadeIn]
})
export class ClientsComponent {
clientLogos = [
    { name: 'L&T', icon: '🏢' },
    { name: 'Tata Projects', icon: '🏗️' },
    { name: 'Shapoorji Pallonji', icon: '🏛️' },
    { name: 'NCC Limited', icon: '🏘️' },
    { name: 'GMR Group', icon: '✈️' },
    { name: 'Adani Group', icon: '⚡' },
    { name: 'Reliance Industries', icon: '🏭' },
    { name: 'JSW Group', icon: '🔩' }
  ];

  testimonials = [
    {
      name: 'Rajesh Kumar',
      position: 'Project Manager, L&T Construction',
      rating: 5,
      text: 'Premium Cranes has been our go-to partner for heavy lifting operations. Their professionalism, safety standards, and equipment quality are unmatched in the industry.'
    },
    {
      name: 'Priya Sharma',
      position: 'Site Engineer, Tata Projects',
      rating: 5,
      text: 'Working with Premium Cranes has been a seamless experience. Their operators are skilled, equipment is well-maintained, and they always deliver on time.'
    },
    {
      name: 'Amit Patel',
      position: 'Operations Head, NCC Limited',
      rating: 5,
      text: 'The zero-accident record speaks volumes about their commitment to safety. We trust Premium Cranes for all our critical lifting requirements.'
    }
  ];
}
