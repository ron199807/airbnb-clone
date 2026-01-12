import React from 'react';
import { Header } from './Header';

export const HomeHeader: React.FC = () => (
  <Header 
    transparent={true} 
    showSearch={false}
    variant="default"
  />
);

export const SearchHeader: React.FC = () => (
  <Header 
    transparent={false} 
    showSearch={true}
    variant="default"
  />
);

export const PropertyHeader: React.FC = () => (
  <Header 
    transparent={false} 
    showSearch={false}
    variant="compact"
  />
);

export const CompactHeader: React.FC<{ showSearch?: boolean }> = ({ showSearch = false }) => (
  <Header 
    transparent={false} 
    showSearch={showSearch}
    variant="compact"
  />
);