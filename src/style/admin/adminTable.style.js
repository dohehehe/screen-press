'use client';
import styled from '@emotion/styled';
import { media } from '@/style/media';

export const ContainerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  // box-shadow: inset 0 0 10px 10px red;
  margin-left: 220px;
  position: absolute;
  top: 0;
  margin-top: 170px;
  width: calc(100dvw - 220px);
  height: calc(100dvh - 170px);
  overflow: hidden;
`;

export const TableContainer = styled.div`
  width: 100%;
  border-top: 1px solid #000;
  font-family: var(--font-batang);
  font-size: 1.3rem;
  height: 100%;
  overflow-y: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TableHeader = styled.thead`
  background-color: #f5f5f5;
  position: sticky;
  top: 0px;
  border-bottom: 1px solid #000;
`;

export const TableHeaderCell = styled.th`
  padding: 12px 10px;
  text-align: left;
`;

export const TableBody = styled.tbody`
 
`;

export const TableRow = styled.tr`
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};

  &:not(:last-child) {
    border-bottom: 1px solid #ddd;
  }

  &:hover {
    background-color: ${({ $clickable }) => ($clickable ? '#f0f0f0' : '#f9f9f9')};
  }
`;

export const TableCell = styled.td`
  padding: 12px 10px;
  text-align: left;
`;

export const Checkbox = styled.input`
  width: 14px;
  height: 14px;
  cursor: pointer;
  accent-color: #000;
`;
