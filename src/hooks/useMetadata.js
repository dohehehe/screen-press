'use client';

import { useEffect } from 'react';
import useLanguageStore from '@/store/useLanguageStore';

/**
 * 기본 메타데이터 정의
 */
export const defaultMetadata = {
  ko: {
    title: '스크린 프레스',
    description: '스크린 프레스는 스크린에 투사되는 이미지를 퍼블리싱 하는 사이트 입니다. 스크린 프레스는 매년 주제를 바탕으로 기획된 온라인 스크리닝을 진행하며 작업을 이해할 수 있는 다양한 도구들을 함께 업로드할 예정입니다. 장기적으로는 당해 주제를 다룬 책을 출판하는 것, 작품 프로덕션을 지원하는 것, 그리고 오프라인 공간을 운영하는 것을 계획하고 있습니다.',
  },
  en: {
    title: 'Screen Press',
    description: 'Screen Press is a site that publishes images that are projected on a screen. Each year, Screen Press will host a curated online screening based on a theme and upload a variety of tools to help you understand the work. Our long term goal is to publish a publication, support the production of audiovisual works, and run a project space.',
  },
};

/**
 * 언어에 따라 메타데이터를 동적으로 업데이트하는 훅
 * @param {Object} metadata - { ko: { title, description }, en: { title, description } } 형태의 메타데이터 객체
 */
export function useMetadata(metadata) {
  const { language } = useLanguageStore();

  useEffect(() => {
    if (!metadata) return;

    const currentMetadata = metadata[language];
    if (currentMetadata) {
      // document.title 업데이트
      if (currentMetadata.title) {
        document.title = currentMetadata.title;
      }

      // meta description 업데이트
      if (currentMetadata.description) {
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
          metaDescription = document.createElement('meta');
          metaDescription.setAttribute('name', 'description');
          document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute('content', currentMetadata.description);
      }

      // meta og:title 업데이트 (선택사항)
      if (currentMetadata.ogTitle) {
        let ogTitle = document.querySelector('meta[property="og:title"]');
        if (!ogTitle) {
          ogTitle = document.createElement('meta');
          ogTitle.setAttribute('property', 'og:title');
          document.head.appendChild(ogTitle);
        }
        ogTitle.setAttribute('content', currentMetadata.ogTitle);
      }

      // meta og:description 업데이트 (선택사항)
      if (currentMetadata.ogDescription) {
        let ogDescription = document.querySelector('meta[property="og:description"]');
        if (!ogDescription) {
          ogDescription = document.createElement('meta');
          ogDescription.setAttribute('property', 'og:description');
          document.head.appendChild(ogDescription);
        }
        ogDescription.setAttribute('content', currentMetadata.ogDescription);
      }
    }
  }, [language, metadata]);
}

/**
 * 서버 컴포넌트에서 사용할 수 있는 메타데이터 컴포넌트
 * 페이지에서 <Metadata metadata={...} /> 형태로 사용
 */
export function Metadata({ metadata }) {
  useMetadata(metadata);
  return null;
}

