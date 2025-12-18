import { Component, inject, OnInit } from '@angular/core';
import { PollService } from '../../services/pollService';
import { PollState } from '../../state/poll.state';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-poll-list',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatCheckboxModule,
    MatProgressBarModule
  ],
  templateUrl: './poll-list.html',
  styleUrl: './poll-list.scss',
})
export class PollListComponent implements OnInit {

  private pollService = inject(PollService);
  private pollState = inject(PollState);

  // signals from state
  polls = this.pollState.polls;
  loading = this.pollState.loading;
  error = this.pollState.error;

  // per-poll selected options
  selectedOptions = new Map<string, Set<string>>();

  ngOnInit() {
    this.pollService.loadPolls();
  }

  
  // OPTION SELECTION
  
  onOptionChange(pollId: string, optionId: string, checked: boolean) {
    const poll = this.polls().find(p => p._id === pollId);
    if (!poll) return;

    if (!this.selectedOptions.has(pollId)) {
      this.selectedOptions.set(pollId, new Set());
    }

    const set = this.selectedOptions.get(pollId)!;

    // single-select poll → clear previous selection
    if (!poll.allowMultiple && checked) {
      set.clear();
    }

    checked ? set.add(optionId) : set.delete(optionId);
  }

  isSelected(pollId: string, optionId: string): boolean {
    return this.selectedOptions.get(pollId)?.has(optionId) ?? false;
  }

  
  // VOTING
  
  vote(pollId: string) {
    const set = this.selectedOptions.get(pollId);
    if (!set || set.size === 0) return;

    for (const optionId of set) {
      this.pollService.vote(pollId, optionId);
    }

    this.selectedOptions.delete(pollId);
  }

  
  // STATE HELPERS

  hasVoted(pollId: string): boolean {
    return this.pollState.hasVoted(pollId)();
  }

  
  // RESULTS / PERCENTAGES
  
  getTotalVotes(poll: any): number {
    return poll.options.reduce(
      (sum: number, o: any) => sum + o.votes,
      0
    );
  }

  getPercentage(option: any, poll: any): number {
    const total = this.getTotalVotes(poll);
    if (total === 0) return 0;
    return Math.round((option.votes / total) * 100);
  }
}
