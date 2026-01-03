import { Component, ElementRef, ViewChild } from '@angular/core';
import { fadeIn } from '../../shared/animations';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [fadeIn]
})

export class HomeComponent {
    @ViewChild('heroVideo') heroVideo!: ElementRef<HTMLVideoElement>;

features = [
    {
      icon: '👨‍🔧',
      title: 'Experienced Operators',
      description: 'Certified professionals with years of expertise in crane operations and heavy lifting.'
    },
    {
      icon: '🏗️',
      title: 'Modern Fleet',
      description: 'Latest equipment and cranes maintained to highest industry standards for optimal performance.'
    },
    {
      icon: '🛡️',
      title: 'Safety First',
      description: 'Zero accident record with strict safety protocols and regular equipment inspections.'
    },
    {
      icon: '🕐',
      title: '24/7 Support',
      description: 'Round-the-clock availability for emergency services and technical assistance.'
    }
  ];

  equipments = [
    { name: 'Mobile Crane', capacity: '50-300 Tons', image: '🏗️' },
    { name: 'Crawler Crane', capacity: '100-500 Tons', image: '🚜' },
    { name: 'Tower Crane', capacity: '20-80 Tons', image: '🏢' },
    { name: 'Telescopic Crane', capacity: '30-150 Tons', image: '🚛' }
  ];



  ngAfterViewInit(): void {
    const video = this.heroVideo.nativeElement;

    video.muted = true;
    video.play().catch(() => {
      // autoplay blocked → ignore silently
    });
  }

}
