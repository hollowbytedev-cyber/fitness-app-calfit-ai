import { create } from 'zustand';

interface CampaignStore {
  campaign: string;
  setCampaign: (campaign: string) => void;
}

export const useCampaignStore = create<CampaignStore>((set) => ({
  campaign: '',
  setCampaign: (campaign) => set({ campaign }),
}));