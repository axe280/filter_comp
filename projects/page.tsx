import styles from './Projects.module.scss';

import type { IProject, Meta } from '@/types/projects';
import type { City, Page } from '@/types/common';
import type { Literals } from '@/types/literals';

import BreadCrumbs from '@/components/BreadCrumbs';
import HeaderNegativeSection from '@/components/HeaderNegativeSection';
import MainTitleGroup from '@/components/MainTitleGroup';
import MainTitle from '@/components/MainTitle';
import QuestionSection from '@/components/QuestionSection';
import { getPage, getModel, getLiterals } from '@/api/apiService';
import CityTabsNav from '@/components/CityTabsNav';
import CitySelectHead from '@/components/CitySelectHead';
import ProjectsList from '@/components/ProjectsList';
import { Suspense } from 'react';
import Loading from '../loading';
import FiltersFetcher from '@/components/AsideFilters/FiltersFetcher';
import ProjectFiltersPopup from '@/components/ProjectFiltersPopup';
import { generateMetadataWithArgs } from '@/api/generateMetadataWithArgs';

export const generateMetadata = generateMetadataWithArgs('/projects');

export default async function Projects({
  params: { locale },
  searchParams,
}: Page) {
  const params = new URLSearchParams(searchParams);

  const [{ title }, literals, cities]: [{ title: string }, Literals, City[]] =
    await Promise.all([
      getPage('projects', locale),
      getLiterals(locale),
      getModel('cities', locale),
    ]);

  return (
    <>
      <HeaderNegativeSection>
        <div className="wrapper">
          <div className="container">
            <BreadCrumbs breadcrumbs={[{ title }]} />

            <div className={styles.head}>
              <MainTitleGroup
                TitleComponent={MainTitle}
                titleStr={title}
                maxTabsComp={
                  <CityTabsNav
                    key={searchParams.toString()}
                    literals={literals}
                    isLight={true}
                    cities={[
                      {
                        id: 'all',
                        title: literals?.global?.all || 'All',
                        country_flat_code: undefined,
                        has_metro: undefined,
                      },
                      ...cities,
                    ]}
                  />
                }
              >
                <div className={styles.filter}>
                  <ProjectFiltersPopup literals={literals} isButtonHide={true}>
                    <div className={styles.filterModal}>
                      <Suspense
                        fallback={<Loading></Loading>}
                        key={`${params.get('city')}`}
                      >
                        <CitySelectHead
                          filterSelectView={true}
                          key={searchParams.toString()}
                          literals={literals}
                          cities={[
                            {
                              id: 'all',
                              title: literals?.global?.all || 'All',
                              country_flat_code: undefined,
                              has_metro: undefined,
                            },
                            ...cities,
                          ]}
                        />

                        <FiltersFetcher
                          params={params}
                          literals={literals}
                          locale={locale}
                          isProject={true}
                          IsLabelIcons={true}
                          initialPath="projects"
                        />
                      </Suspense>
                    </div>
                  </ProjectFiltersPopup>
                </div>
              </MainTitleGroup>
            </div>
          </div>
        </div>
      </HeaderNegativeSection>

      <Suspense fallback={<Loading></Loading>} key={params.toString()}>
        <ProjectsList {...{ params: { locale }, searchParams, literals }} />
      </Suspense>

      <QuestionSection literals={literals} />
    </>
  );
}
