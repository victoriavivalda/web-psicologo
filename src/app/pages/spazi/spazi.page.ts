import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-spazi',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslatePipe, NgOptimizedImage],
  templateUrl: './spazi.page.html',
  styleUrls: ['./spazi.page.scss']
})
export class SpaziPage {}
