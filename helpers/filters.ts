import type {
  FilterCheckbox,
  FilterCheckboxInitial,
  FilterRange,
  FilterSelect,
  FilterUnion,
} from '@/types/filtert';

export const filtersWithOptions = (
  filters: FilterUnion[],
  searchParams: URLSearchParams
): FilterUnion[] => {
  return filters.map((filter) => {
    if (filter.items && !filter.type) {
      // for nested filters
      return {
        ...filter,
        items: filtersWithOptions(filter.items, searchParams),
      };
    } else if (filter.type === 'select' || filter.type === 'radio') {
      const value = searchParams.get(filter.key);

      // TODO: remove when back will be fixed
      // fix for commissioning_date select on commercial page
      // .filter((el) => el.key !== 'commissioning_date')
      if (!Array.isArray(filter.values)) {
        const values = Object.keys((filter as FilterSelect).values).map(
          (z, i) => ({
            id: z,
            title: z,
          })
        );
        return {
          ...filter,
          values,
          selected:
            values?.find((el) => el.id?.toString() === value?.toString()) ||
            null,
        };
      }
      return {
        ...filter,
        selected:
          (filter as FilterSelect).values?.find(
            (el) => el.id?.toString() === value?.toString()
          ) || null,
      } as FilterSelect;
    } else if (filter.type === 'checkbox' || filter.type === 'tile') {
      const value = searchParams.get(filter.key);

      return {
        ...filter,
        selected: Object.keys(filter.values!).map((key) => ({
          key,
          label: (filter as FilterCheckboxInitial).values[key],
          checked: value
            ?.split(',')
            .some((k) => k.toString() === key.toString()),
        })),
      } as FilterCheckbox;
    } else if (filter.type === 'range') {
      const value = searchParams.get(filter.key);

      return {
        ...filter,
        selected: {
          from: value?.split('-')[0] || (filter as FilterRange).values.from,
          to: value?.split('-')[1] || (filter as FilterRange).values.to,
        },
      } as FilterRange;
    }
    return { ...filter };
  });

  // return mappedFilters;
};
