import { Injectable, signal, computed, inject } from '@angular/core';
import { PollService } from '../services/pollService';
import { Poll } from '../models/poll.model';
import { AuthState } from './auth-state';

@Injectable({ providedIn: 'root' })
export class PollState {
private authState = inject(AuthState)
  private readonly _polls = signal<Poll[]>([]);
  private readonly _loading = signal(false);
  private readonly _creating = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly polls = this._polls.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly creating = this._creating.asReadonly();
  readonly error = this._error.asReadonly();

  setPolls(polls: Poll[]) {
    this._polls.set(polls);
  }

  addPoll(poll: Poll) {
    this._polls.update(p => [poll, ...p]);
  }

  updatePoll(updated: Poll) {
    this._polls.update(polls =>
      polls.map(p => p._id === updated._id ? updated : p)
    );
  }

  setLoading(v: boolean) {
    this._loading.set(v);
  }

  setCreating(v: boolean) {
    this._creating.set(v);
  }

  setError(msg: string | null) {
    this._error.set(msg);
  }
hasVoted = (pollId: string) =>
  computed(() => {
    const userId = this.authState.userId();
    if (!userId) return false;

    const poll = this._polls().find(p => p._id === pollId);
    if (!poll) return false;

   
    return poll.voters?.includes(userId) ?? false;
  });

}
