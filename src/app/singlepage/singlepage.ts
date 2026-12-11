import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../api';

@Component({
  imports: [],
  selector: 'app-singlepage',
  styleUrl: './singlepage.css',
  templateUrl: './singlepage.html',
})
export class Singlepage {
  product: any;
  id: any;
  constructor(private api_service: Api, private cdr: ChangeDetectorRef, private ar: ActivatedRoute){}
  ngOnInit() {
    this.id = this.ar.snapshot.params['id'];
    this.api_service.getproductId(this.id).subscribe((data) => {
      this.product = data;
      this.cdr.detectChanges();
    });

}}
