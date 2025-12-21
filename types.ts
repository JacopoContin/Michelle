export interface HouseTip {
  id: string;
  title: string;
  description: string;
  icon: 'wifi' | 'trash' | 'coffee' | 'thermostat' | 'key' | 'shopping' | 'heart' | 'wind' | 'pizza' | 'monitor';
}

export interface Note {
  id: string;
  imageUrl: string;
  text: string;
  rotation: number;
  actionText?: string;
  link?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  groundingMetadata?: GroundingMetadata;
  isError?: boolean;
}

export interface GroundingMetadata {
  groundingChunks?: Array<{
    maps?: {
      sourcePlace?: {
        name?: string;
        uri?: string;
      };
      uri?: string;
      title?: string;
    };
    web?: {
      uri?: string;
      title?: string;
    };
  }>;
}