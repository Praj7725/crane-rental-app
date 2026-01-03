import { Component } from '@angular/core';
import { fadeIn } from '../../shared/animations';
@Component({
  selector: 'app-equipments',
  templateUrl: './equipments.component.html',
  styleUrls: ['./equipments.component.scss'],
  animations: [fadeIn]
})
export class EquipmentsComponent {
equipments = [
    {
      icon: '🏗️',
      name: 'Hydraulic Mobile Crane',
      capacity: '50 Tons',
      boom: '40m',
      features: ['All-terrain capability', 'Quick setup', 'Urban projects']
    },
    {
      icon: '🏗️',
      name: 'Mobile Crane',
      capacity: '100 Tons',
      boom: '50m',
      features: ['Versatile operations', 'Highway approved', 'Medium projects']
    },
    {
      icon: '🏗️',
      name: 'Heavy Mobile Crane',
      capacity: '200 Tons',
      boom: '60m',
      features: ['Heavy lifting', 'Extended reach', 'Large projects']
    },
    {
      icon: '🏗️',
      name: 'Super Heavy Mobile Crane',
      capacity: '300 Tons',
      boom: '75m',
      features: ['Maximum capacity', 'Industrial grade', 'Mega projects']
    },
    {
      icon: '🚜',
      name: 'Crawler Crane 100T',
      capacity: '100 Tons',
      boom: '45m',
      features: ['Superior stability', 'Rough terrain', 'Heavy duty']
    },
    {
      icon: '🚜',
      name: 'Crawler Crane 200T',
      capacity: '200 Tons',
      boom: '60m',
      features: ['High capacity', 'Long boom', 'Complex lifts']
    },
    {
      icon: '🚜',
      name: 'Crawler Crane 350T',
      capacity: '350 Tons',
      boom: '80m',
      features: ['Ultra heavy', 'Maximum reach', 'Specialized']
    },
    {
      icon: '🚜',
      name: 'Crawler Crane 500T',
      capacity: '500 Tons',
      boom: '100m',
      features: ['Extreme capacity', 'Industrial scale', 'Critical lifts']
    },
    {
      icon: '🏢',
      name: 'Tower Crane TC-20',
      capacity: '20 Tons',
      height: '60m',
      features: ['High-rise projects', 'Precision work', 'Urban sites']
    },
    {
      icon: '🏢',
      name: 'Tower Crane TC-40',
      capacity: '40 Tons',
      height: '80m',
      features: ['Tall buildings', 'Heavy loads', 'Long-term']
    },
    {
      icon: '🏢',
      name: 'Tower Crane TC-60',
      capacity: '60 Tons',
      height: '100m',
      features: ['Skyscraper projects', 'Maximum height', 'Premium']
    },
    {
      icon: '🏢',
      name: 'Tower Crane TC-80',
      capacity: '80 Tons',
      height: '120m',
      features: ['Mega structures', 'Heavy capacity', 'Advanced']
    },
    {
      icon: '🚛',
      name: 'Telescopic Crane 30T',
      capacity: '30 Tons',
      boom: '30m',
      features: ['Compact design', 'Quick deployment', 'Tight spaces']
    },
    {
      icon: '🚛',
      name: 'Telescopic Crane 60T',
      capacity: '60 Tons',
      boom: '40m',
      features: ['Flexible reach', 'Fast setup', 'Versatile']
    },
    {
      icon: '🚛',
      name: 'Telescopic Crane 100T',
      capacity: '100 Tons',
      boom: '50m',
      features: ['Extended boom', 'Heavy duty', 'Reliable']
    },
    {
      icon: '🚛',
      name: 'Telescopic Crane 150T',
      capacity: '150 Tons',
      boom: '60m',
      features: ['Maximum reach', 'High capacity', 'Professional']
    }
  ];
}
