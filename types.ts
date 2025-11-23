import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface MarketData {
  isin: string;
  security: string;
  yield: number;
  change: number;
}

export interface AgentStep {
  id: number;
  text: string;
  status: 'completed' | 'active' | 'pending';
}