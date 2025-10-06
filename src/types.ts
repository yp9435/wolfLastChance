export type SceneType = 'intro' | 'main' | 'end';

export type Speaker = 'wolf' | 'pigs';

export interface DialogueMessage {
  speaker: Speaker;
  text: string;
  timestamp?: number;
}

export interface GameState {
  scene: SceneType;
  dialogueHistory: DialogueMessage[];
  timer: number;
  result: 'win' | 'lose' | null;
  isProcessing: boolean;
}

export interface GeminiRequest {
  userText: string;
  dialogueHistory: DialogueMessage[];
}

export interface GeminiResponse {
  response: string;
  shouldOpenDoor: boolean;
}
