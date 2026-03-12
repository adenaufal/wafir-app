export type MessageRole = 'user' | 'assistant';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  type?: 'text' | 'ziswaf-result' | 'readiness-result' | 'quick-reply';
}

export interface ZakatResult {
  wajibZakat: boolean;
  jumlahZakat: number;
  nisabIDR: number;
  asetBersih?: number;
}

export interface ZiswafResult {
  type: 'zakat_mal' | 'zakat_penghasilan' | 'infaq';
  result: ZakatResult;
  formattedOutput: string;
}

export interface ReadinessAnswer {
  [questionId: string]: number;
}

export interface ReadinessResult {
  skor: number;
  level: string;
  rekomendasi: string[];
}

export interface QuickReply {
  id: string;
  label: string;
  value: string;
}
