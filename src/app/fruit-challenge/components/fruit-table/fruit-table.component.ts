import { Component, OnInit } from '@angular/core';
import { FruitDetailDialogComponent } from '../fruit-detail-dialog/fruit-detail-dialog.component';
import {FruitTableViewModel} from './fruit-table-view-model';
import { MatDialog } from '@angular/material/dialog';
import { Fruit } from '../../models/fruit';

@Component({
  selector: 'app-fruit-table',
  templateUrl: './fruit-table.component.html',
  styleUrls: ['./fruit-table.component.scss'],
  providers: [FruitTableViewModel]
})

export class FruitTableComponent implements OnInit {
  columnsToDisplay = ['id', 'name', 'genus', 'calories', 'carbohydrates',  'sugar'];

  constructor(public viewModel: FruitTableViewModel, private dialog: MatDialog) {

  }

  
  ngOnInit(): void {
  }

  onFilterChange(event: any) {
    this.viewModel.setFilterText(event.target.value);
  }

  onSortChange(sort: string) {
    this.viewModel.setSortOption(sort);
  }

  openFruitDetails(fruit: Fruit) {
    this.dialog.open(FruitDetailDialogComponent, {
      data: fruit,
      width: '500px',
      panelClass: 'fruit-detail-dialog-panel',
      disableClose: false,
      autoFocus: false,
    });
  }

}
