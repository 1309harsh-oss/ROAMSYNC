export type LocationId = 'cp' | 'hkv' | 'cc';

export interface Location {
  id: LocationId;
  name: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export type CategoryId = 'all' | 'food' | 'stays' | 'gems' | 'scams';

export type PriceTier = 'affordable' | 'premium';

export interface Place {
  id: string;
  name: string;
  locationId: LocationId;
  category: 'food' | 'stays' | 'gems' | 'scams';
  priceTier?: PriceTier;
  priceLabel: string;
  distance: string;
  image?: string;
  localVerdict: string;
  detailDescription: string;
  coordinate: { x: number; y: number }; // Percentage coordinate on our interactive visual map (0-100)
  iconName: string; // Material Symbols Outlined icon name (e.g., 'verified', 'photo_camera', 'bed', 'warning')
  tips: string[];
  safetyRating: number; // 1 to 5 star rating
  address: string;
  scamWarningDetails?: string; // High-alert details if it's a scam/danger card
}

export interface ScamReport {
  id: string;
  title: string;
  locationId: LocationId;
  scamType: 'Unlicensed Guide' | 'Overpricing' | 'Fake Ticket' | 'Transport Scam' | 'Other';
  distance: string;
  description: string;
  advice: string;
  date: string;
  severity: 'low' | 'medium' | 'high';
  aiAudit?: {
    threatLevel: 'Low' | 'Medium' | 'High';
    confidence: number;
    localSafetyTip: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}
