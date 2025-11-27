import React from 'react';

export type Page = 'home' | 'record' | 'report' | 'history';

export interface ReportData {
  id: string;
  date: string;
  score: number;
  balance: string;
  cadence: string;
  stride: number;
  symmetry: string;
}

export interface NavItemProps {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
}