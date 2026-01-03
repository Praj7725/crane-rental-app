import { Component } from '@angular/core';
import { fadeIn } from '../../shared/animations';
@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  animations: [fadeIn]
})
export class ServicesComponent {
services = [
    {
      icon: '🏗️',
      title: 'Mobile Crane Rental',
      description: 'Versatile mobile cranes for construction, industrial, and infrastructure projects. Available in various capacities from 50 to 300 tons.',
      features: ['All-terrain capability', 'Quick mobilization', 'Flexible configurations', 'Experienced operators']
    },
    {
      icon: '🚜',
      title: 'Crawler Crane Services',
      description: 'Heavy-duty crawler cranes for large-scale projects requiring maximum lifting capacity and stability on challenging terrains.',
      features: ['100-500 ton capacity', 'Superior stability', 'Heavy load handling', 'Complex project support']
    },
    {
      icon: '🏢',
      title: 'Tower Crane Rental',
      description: 'High-rise construction solutions with tower cranes for vertical building projects and restricted access sites.',
      features: ['20-80 ton capacity', 'Height advantage', 'Precise positioning', 'Long-term projects']
    },
    {
      icon: '🚛',
      title: 'Telescopic Crane Hire',
      description: 'Compact and efficient telescopic cranes ideal for tight spaces and projects requiring quick setup and breakdown.',
      features: ['30-150 ton range', 'Extended reach', 'Fast deployment', 'Urban applications']
    },
    {
      icon: '⚙️',
      title: 'Heavy Lifting Solutions',
      description: 'Specialized heavy lifting services for industrial machinery, plant equipment, and oversized cargo handling.',
      features: ['Engineering support', 'Rigging services', 'Load calculations', 'Safety planning']
    },
    {
      icon: '🏭',
      title: 'Industrial Erection',
      description: 'Complete erection services for industrial plants, factories, and manufacturing facilities with precision execution.',
      features: ['Plant machinery erection', 'Structural installation', 'Equipment positioning', 'Project management']
    },
    {
      icon: '📦',
      title: 'Logistics Support',
      description: 'End-to-end logistics solutions including transportation, storage, and coordination for heavy equipment and materials.',
      features: ['Transport coordination', 'Route planning', 'Permit handling', 'Storage facilities']
    },
    {
      icon: '🔧',
      title: 'Maintenance & Support',
      description: '24/7 technical support and maintenance services ensuring optimal equipment performance and minimizing downtime.',
      features: ['Preventive maintenance', 'Emergency repairs', 'Technical consultation', 'Parts supply']
    }
  ];
}
