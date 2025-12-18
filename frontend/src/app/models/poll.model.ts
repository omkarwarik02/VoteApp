export interface PollOption {
  _id: string;
  text: string;
  votes: number;
}

export interface Poll {
  _id: string;
  question: string;
  options: {
    _id: string;
    text: string;
    votes: number;
  }[];
  allowMultiple: boolean;   // ✅ REQUIRED
  voters: string[];
}

