import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Party, Item, AuctionEntry, BardanaLog } from './types';
import { MOCK_PARTIES, MOCK_ITEMS, MOCK_AUCTIONS, MOCK_BARDANA } from './mockData';

interface AppContextType {
  parties: Party[];
  items: Item[];
  auctions: AuctionEntry[];
  bardana: BardanaLog[];
  addAuction: (auction: AuctionEntry) => void;
  addBardanaLog: (log: BardanaLog) => void;
  deleteBardanaLog: (id: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [parties] = useState<Party[]>(MOCK_PARTIES);
  const [items] = useState<Item[]>(MOCK_ITEMS);
  const [auctions, setAuctions] = useState<AuctionEntry[]>(MOCK_AUCTIONS);
  const [bardana, setBardana] = useState<BardanaLog[]>(MOCK_BARDANA);
  const [searchTerm, setSearchTerm] = useState('');

  const addAuction = (auction: AuctionEntry) => {
    setAuctions([auction, ...auctions]);
  };

  const addBardanaLog = (log: BardanaLog) => {
    setBardana([log, ...bardana]);
  };

  const deleteBardanaLog = (id: string) => {
    setBardana(bardana.filter(b => b.id !== id));
  };

  return (
    <AppContext.Provider value={{
      parties,
      items,
      auctions,
      bardana,
      addAuction,
      addBardanaLog,
      deleteBardanaLog,
      searchTerm,
      setSearchTerm
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
