'use client';
import styled from '@emotion/styled';
import { media } from '@/style/media';

export const NavigationWrapper = styled.div`
  display: flex;
  position: fixed; 
  top: 0;
  left: 0;
  height: 100dvh;
  word-break: keep-all;

  ${media.mobile} {
    background: linear-gradient(to right, white 60%, transparent);
    width: 100dvw;
    z-index: 10;
    pointer-events: ${props => props.$isOpen ? 'auto' : 'none'};
    transition: opacity 0.4s ease-in-out;
    opacity: ${props => props.$isOpen ? 1 : 0};
  }
`;

export const NavigationContainer = styled.nav`
  display: flex;
  flex-direction: column;
  margin-top: 55px;
  margin-left: 63px;
  max-width: 210px;
  position: relative;

  ${media.mobile} {
    margin-top: 10px;
    margin-left: 10px;
    max-width: unset;
    margin-right: 30px;
    width: 100%;
  }
`;

export const NavigationIcon = styled.div`
  display: flex;
  width: 117px;
  height: 80px;
  object-fit: contain;
  margin-bottom: 27px;

  ${media.mobile} {
    display: none;
  }
`;

export const MobileLogo = styled.button`
  display: none;

  ${media.mobile} {
    display: flex;
    position: fixed;
    top: 10px;
    left: 16px;
    z-index: 20;
    width: 94px;
    height: 64px;
    transform: scale(0.8);
    transform-origin: top left;
    cursor: pointer;
  }
`;

export const NavigationList = styled.div`
  display: ${props => props.$isHidden ? 'none' : 'flex'};
  flex-direction: column;
  gap: 13px;
  overflow-y: hidden;
  font-family: var(--font-batang);

  ${media.mobile} {
      margin-left: 10px;
      margin-top: 84px;
  }
`;

export const NavigationItem = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 1.5rem;
  gap: 10px;
  scrollbar-width: none;
  -ms-overflow-style: none; 
  text-stroke: 0.15px black;
  -webkit-text-stroke: 0.15px black;

  &:nth-of-type(2) {
    overflow-y: auto;
    padding-bottom: ${props => props.$isHidden ? 'none' : '60px'};
    position: relative;
    margin-bottom: ${props => props.$isHidden ? 'none' : '40px'};

    ${media.mobile} {
      margin-bottom: 50px;
      padding-bottom: 30px;
    }

    & > a {
      position: sticky;
      top: 0;
      z-index: 3;
    }

    &::before {
      content: '';
      height: 30px;
      width: 100%;
      background: linear-gradient(to bottom, white 70%, transparent);
      position: fixed;
      top: 190px;
      z-index: 2;
      pointer-events: none;
      display: ${props => props.$isHidden ? 'none' : 'block'};

      ${media.mobile} {
        top: 120px;
      }
    }

    &::after {
      content: '';
      height: 30px;
      width: 100%;
      background: linear-gradient(to top, white 70%, transparent);
      position: fixed;
      bottom: 34px;
      z-index: 2;
      display: ${props => props.$isHidden ? 'none' : 'block'};
      pointer-events: none;
    }
  }
`;

export const NavigationYear = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${props => props.$language === 'ko' ? '8px' : '10px'};
  font-size: 1.35rem;
  font-family: var(--font-shippori-mincho);
  margin-bottom: ${props => props.$language === 'ko' ? '14px' : '16px'};
  margin-left: 22px;
  text-stroke: 0.05px black;
  -webkit-text-stroke: 0.05px black;
  opacity: ${props => props.$isVisible ? 1 : 0};
  pointer-events: ${props => props.$isVisible ? 'auto' : 'none'};
  transition: opacity 0.3s ease-in-out;
`;

export const NavigationYearItem = styled.li`
  display: flex;
  font-size: 1.34rem;
  font-family: var(--font-batang);
  line-height: ${props => props.$language === 'ko' ? '1.43' : '1.25'};
  text-stroke: 0px black;
  -webkit-text-stroke: 0px black;
  gap: 7px;

  ${props => props.$isActive && `
    &::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: radial-gradient(circle, red 10%, transparent);
    margin-left: -18px;
    filter: blur(1.5px);
    flex-shrink: 0;
    margin-top: 3px;
    animation: pulse 1.3s infinite alternate ease-in-out;
    @keyframes pulse {
      0% {
        transform: scale(1);
        opacity: 1;
      }
      100% {
        transform: scale(0.95);
        opacity: 0.7;
        }
      }

      ${media.mobile} {
        width: 9px;
        height: 9px;
        margin-top: 3.3px;
      }
    }
  `}

  &:hover {
    font-family: var(--font-batang-bold);
  }
`;

export const LanguageSwitcher = styled.button`
  font-size: 1.3rem;
  font-family: var(--font-batang);
  line-height: 1.5;
  position: absolute;
  bottom: 25px;
  left: 0px;
  color: black;
  z-index: 4;

  ${media.mobile} {
    bottom: 22px;
    left: unset;
    right: 0px;
    font-size: 1.4rem;
  }
`;

export const MobileNavigationButton = styled.button`
  display: none;

  ${media.mobile} {
    display: block;
    position: fixed;
    bottom: 20px;
    left: 24px;
    z-index: 11;
  }
`;
