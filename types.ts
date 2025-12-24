
export interface SEOInputValues {
  deityName: string;
  contentType: string;
  videoType: string;
  artistName: string;
  lyricsAuthor: string;
  language: string;
  englishLyricsAvailable: boolean;
  useCase: string;
  isAiGenerated: boolean;
  videoDuration: string;
  targetYear: string;
}

export interface SEOOutput {
  titles: string[];
  description: string;
  meaningSection?: string;
  hashtags: string[];
  tags: string[];
  shortHook: string;
  ctaOptions: string[];
}
