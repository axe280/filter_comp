import { getModel } from '@/api/apiService';
import { filtersWithOptions } from '@/helpers/filters';
import { FilterUnion } from '@/types/filtert';
import React from 'react';
import AsideFilters from './AsideFilters';
import type { Literals } from '@/types/literals';

export default async function FiltersFetcher({
  params,
  initialPath,
  locale,
  literals,
  isProject,
  IsLabelIcons,
}: Readonly<{
  params: URLSearchParams;
  literals: Literals;
  initialPath: string;
  locale: string;
  isProject?: boolean;
  IsLabelIcons?: boolean;
}>) {
  const [initialFilters, { count }] = await Promise.all([
    getModel(`${initialPath}/filters?${params.toString()}`, locale),
    getModel(`${initialPath}/count?${params.toString()}`, locale),
  ]);
  // const initialFilters = await getModel(
  //   `${initialPath}/filters?${params.toString()}`,
  //   locale
  // );
  // const { count } = await getModel(
  //   `${initialPath}/count?${params.toString()}`,
  //   locale
  // );
  const filters = filtersWithOptions(initialFilters, params);

  return (
    <AsideFilters
      key={params.toString()}
      literals={literals}
      filters={filters}
      count={count}
      isProject={isProject}
      IsLabelIcons={IsLabelIcons}
      searchParams={params}
    />
  );
}
