import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Comheader } from '../comheader/comheader';
import { Commenu } from '../commenu/commenu';

@Component({
  imports: [RouterModule, Comheader, Commenu],
  selector: 'app-comdashboard',
  templateUrl: './comdashboard.html',
  styleUrl: './comdashboard.css'
})
export class Comdashboard {

}
