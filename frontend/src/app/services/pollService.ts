import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Poll } from '../models/poll.model';
import { PollState } from '../state/poll.state';
@Injectable({ providedIn: 'root' })
export class PollService {

  private http = inject(HttpClient);
  private pollState = inject(PollState);

  private BASE_API = 'http://localhost:5000/api/polls';

  createPoll(data: { question: string; options: string[] }) {
    this.pollState.setCreating(true);
    this.pollState.setError(null);

    this.http.post<Poll>(`${this.BASE_API}/create`, data).subscribe({
      next: (poll) => {
        this.pollState.addPoll(poll);
        this.pollState.setCreating(false);
      },
      error: (err) => {
        this.pollState.setError(err.error?.message || 'Failed to create poll');
        this.pollState.setCreating(false);
      }
    });
  }

  loadPolls() {
    this.pollState.setLoading(true);
    this.pollState.setError(null);

    this.http.get<Poll[]>(this.BASE_API).subscribe({
      next: (polls) => {
        this.pollState.setPolls(polls);
        this.pollState.setLoading(false);
      },
      error: () => {
        this.pollState.setError('Failed to load polls');
        this.pollState.setLoading(false);
      }
    });
  }

 vote(pollId: string, optionId: string) {
  this.pollState.setLoading(true);
  this.pollState.setError(null);

  this.http
    .post<Poll>(`${this.BASE_API}/${pollId}/vote`, { optionId })
    .subscribe({
      next: (updatedPoll) => {
        this.pollState.updatePoll(updatedPoll);
        this.pollState.setLoading(false);
      },
      error: (err) => {
        this.pollState.setError(err.error?.message || 'Vote failed');
        this.pollState.setLoading(false);
      }
    });
}

}

