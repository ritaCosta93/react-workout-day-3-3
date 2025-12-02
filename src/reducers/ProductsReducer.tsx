import type { FilterAction, FilterState } from '../types/Products';

export const filterReducer = (
  state: FilterState,
  action: FilterAction,
): FilterState => {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'RESET':
      return { ...state, search: '' };
    default:
      return state;
  }
};
