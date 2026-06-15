'use client';

import styles from './AsideFilters.module.scss';

import type {
  FilterUnion,
  FilterSelect,
  FilterCheckbox,
  FilterRange,
} from '@/types/filtert';
import type { Literals } from '@/types/literals';

import Checkbox from '../shared/Checkbox';
import FilterButton from '../shared/FilterButton';
import RangeSlider from '../shared/RangeSlider';
import SelectComponent from '../shared/Select';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { setFiltersSearchParams } from '@/helpers/filtersHandlers';
import Loading from '@/app/[locale]/loading';
import { useEffect, useState } from 'react';
import PubSub from 'pubsub-js';

interface Props {
  isColsDesk?: boolean;
  isProject?: boolean;
  isBottomBtnsHiden?: boolean;
  isRangeAccentColor?: boolean;
  filters: FilterUnion[];
  count: number;
  IsLabelIcons?: boolean;
  literals: Literals;
  searchParams: URLSearchParams;
  onChange?: (query: URLSearchParams) => void;
}

export default function AsideFilters({
  isColsDesk,
  isProject,
  isBottomBtnsHiden,
  isRangeAccentColor = false,
  filters: filtersList,
  count,
  IsLabelIcons,
  literals,
  searchParams,
  onChange,
}: Props) {
  const router = useRouter();
  const pathName = usePathname();
  const setSearchParams = setFiltersSearchParams(searchParams);
  const [isLoading, setIsLoading] = useState(false);

  const splitArrayIntoChunks = () => {
    const commonArray: [FilterUnion[], FilterUnion[], FilterUnion[]] = [
      [],
      [],
      [],
    ];
    filtersList.forEach((el) => {
      if (el.column_layout === 'one') {
        commonArray[0].push(el);
      } else if (el.column_layout === 'two') {
        commonArray[1].push(el);
      } else {
        commonArray[2].push(el);
      }
    });
    return commonArray;
  };

  const filters = !isProject ? filtersList : splitArrayIntoChunks();

  useEffect(() => {
    setIsLoading(false);
  }, [searchParams]);

  const selectHandler = (filter: FilterSelect) => {
    const params = setSearchParams.selectHandler(filter);
    if (onChange) {
      onChange(params);
      return;
    }
    setIsLoading(true);
    router.push(`${pathName}?${params.toString()}`, { scroll: false });
  };

  const checkboxHandler = (filter: FilterCheckbox) => {
    const params = setSearchParams.checkboxHandler(filter);
    if (onChange) {
      onChange(params);
      return;
    }
    if (searchParams.toString() !== params.toString()) {
      setIsLoading(true);
    }
    router.push(`${pathName}?${params.toString()}`, { scroll: false });
  };

  const rangeHandler = (filter: FilterRange) => {
    const params = setSearchParams.rangeHandler(filter);
    if (onChange) {
      onChange(params);
      return;
    }
    setIsLoading(true);
    router.push(`${pathName}?${params.toString()}`, { scroll: false });
  };

  const clearHandler = () => {
    if (searchParams.toString()) {
      setIsLoading(true);
    }
    router.push(`${pathName}`, { scroll: false });
  };

  const emitShowResults = () => {
    PubSub.publish('ShowFiltersPopup', false);
  };

  const renderFilterItem = (elem: FilterUnion) => {
    if (elem.type === 'select' || elem.type === 'radio') {
      return (
        <SelectComponent
          key={elem.key + searchParams.toString()}
          filter={elem as FilterSelect}
          onChange={(filter) => selectHandler(filter)}
          literals={literals}
        />
      );
    } else if (elem.type === 'tile' || elem.type === 'checkbox') {
      if (
        elem.key === 'metro_proximity_on_foot' ||
        elem.key === 'metro_proximity_on_auto' ||
        elem.key === 'metro_proximity_on_bus'
      ) {
        return (
          <div key={elem.key} className={styles.metro}>
            <div className={styles.metro__image}>
              <img
                src={`/icons/${elem.key}.svg`}
                alt={elem.key}
                loading="lazy"
              />
            </div>
            <Checkbox
              key={elem.key + searchParams.toString()}
              filter={elem as FilterCheckbox}
              onChange={(filter) => checkboxHandler(filter)}
              isIcon={IsLabelIcons}
            />
          </div>
        );
      }
      return (
        <Checkbox
          key={elem.key + searchParams.toString()}
          filter={elem as FilterCheckbox}
          onChange={(filter) => checkboxHandler(filter)}
          isIcon={IsLabelIcons}
        />
      );
    } else if (elem.type === 'range') {
      return (
        <RangeSlider
          key={elem.key + searchParams.toString()}
          isRangeAccentColor={isRangeAccentColor}
          filter={elem as FilterRange}
          onChange={rangeHandler}
          literals={literals}
        />
      );
    } else if (elem.items && !elem.type) {
      return (
        <div key={elem.key}>
          <div className="filter-label">{elem.label}</div>
          {elem.items.map((z) => renderFilterItem(z))}
        </div>
      );
    }
  };

  return (
    <div
      className={`${styles.wrapp} ${isColsDesk ? styles.cols : ''} ${
        isProject ? styles.projectCols : ''
      }`}
    >
      {isProject
        ? filters.map((filterCol, i) => (
            <div key={i}>
              {(filterCol as FilterUnion[]).map((elem) =>
                renderFilterItem(elem)
              )}
            </div>
          ))
        : (filters as FilterUnion[]).map((elem) => renderFilterItem(elem))}

      {isLoading && (
        <span className={styles.preloader}>
          <Loading />
        </span>
      )}

      {isBottomBtnsHiden ? null : (
        <div className={styles.btns_group}>
          <FilterButton variant="danger" size="lg" onClick={clearHandler}>
            {literals?.global?.clear}
            <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 4L4 12M4 4L12 12"
                fill="none"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </FilterButton>

          <FilterButton variant="default" disabled onClick={emitShowResults}>
            {literals?.global?.show} <strong>{count || 0}</strong>{' '}
            {literals?.filters?.suffix_results_label}
            <svg
              width="15"
              height="8"
              viewBox="0 0 15 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.5 3.15827L12.5132 3.15827L10.1777 0.755123L10.9116 0L14.5 3.69231L10.9116 7.38462L10.1777 6.62949L12.5132 4.22634L0.5 4.22634V3.15827Z"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </FilterButton>

          {/* <div className={styles.showBtn} onClick={emitShowResults}>
            {literals?.global?.show} <strong>{count || 0}</strong>
          </div> */}
        </div>
      )}
    </div>
  );
}
