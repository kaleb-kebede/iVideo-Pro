import { VideoSettings, Idea, ProductionPackage, ResearchResult } from '../services/ai';

export type Step = 'brief' | 'ideating' | 'ideas' | 'producing' | 'package';
export type ViewType = 'create' | 'history' | 'ideation' | 'production' | 'library';

export interface AgentLog {
  text: string;
  status: 'pending' | 'loading' | 'completed';
}
