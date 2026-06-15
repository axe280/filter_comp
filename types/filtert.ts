type FilterType = 'tile' | 'select' | 'radio' | 'range' | 'checkbox';

interface Filter {
  key: string;
  label: string | null;
  type: FilterType;
  column_layout?: 'one' | 'two' | 'three';
  items?: FilterUnion[];
}

export interface FilterRange extends Filter {
  values: {
    from: number;
    to: number;
  };
  selected?: {
    from: number;
    to: number;
  };
}
export interface FilterCheckboxInitial extends Filter {
  values: {
    [key: string]: string | number;
  };
}
export interface FilterCheckbox extends Filter {
  values?: {
    [key: string]: string | number;
  };
  selected?: {
    key: string;
    label: string;
    checked?: boolean;
  }[];
}
// same as radio
export interface FilterSelect extends Filter {
  values: {
    id: string;
    title: string;
  }[];
  selected?: {
    id: string;
    title: string;
  } | null;
}
export type FilterUnion =
  | FilterRange
  | FilterSelect
  | FilterCheckbox
  | FilterCheckboxInitial;

export interface SortItem {
  id: string | null;
  label: string;
}
export interface Sort {
  key: string;
  values: SortItem[];
}
