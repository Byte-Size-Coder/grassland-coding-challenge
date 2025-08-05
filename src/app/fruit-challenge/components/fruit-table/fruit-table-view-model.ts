import {Injectable} from '@angular/core';
import {FruityViceService} from '../../services/fruity-vice-service';
import {BehaviorSubject, combineLatest} from 'rxjs';
import {Fruit} from '../../models/fruit';
import { map } from 'rxjs/operators';
import { SortOption } from '../../models/sort';

@Injectable()
export class FruitTableViewModel {

  fruitData$ = new BehaviorSubject<Fruit[]>(null);
  loadingFruit$ = new BehaviorSubject<boolean>(false);
  filterText$ = new BehaviorSubject<string>('');
  sortOption$ = new BehaviorSubject<string>('');

  filteredFruit$ = combineLatest([
    this.fruitData$,
    this.filterText$,
    this.sortOption$
  ]).pipe(
    map(([fruits, filter, sort]) => {
      let filtered = fruits;

      if (filter?.trim()) {
        const cleanfilter = filter.toLocaleLowerCase();

        filtered =fruits.filter(fruit =>
          ['genus', 'name', 'family', 'order'].some(key =>
            fruit[key]?.toLowerCase().includes(cleanfilter)
          )
        );
      }

      const sortFnMap: Record<string, (a: Fruit, b: Fruit) => number> = {
        [SortOption.NAME_ASCEND]: (a, b) => a.name.localeCompare(b.name),
        [SortOption.NAME_DESCEND]: (a, b) => b.name.localeCompare(a.name),
        [SortOption.CARB_ASCEND]: (a, b) => a.nutritions.carbohydrates - b.nutritions.carbohydrates,
        [SortOption.CARB_DESEND]: (a, b) => b.nutritions.carbohydrates - a.nutritions.carbohydrates,
      };

      if (sort && sortFnMap[sort]) {
        filtered = [...filtered].sort(sortFnMap[sort]);
      }

      return filtered;

    })
  )

  constructor(private fruitService: FruityViceService) {
    this.loadingFruit$.next(true);
    this.fruitService.getAllFruits().subscribe(fruitResponse => {
      this.loadingFruit$.next(false);
      this.fruitData$.next(fruitResponse);
    });
  }

  setFilterText(text: string) {
    this.filterText$.next(text);
  }

  setSortOption(option: string) {
    this.sortOption$.next(option);
  }
}
