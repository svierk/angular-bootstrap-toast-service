import { TestBed } from '@angular/core/testing';
import { EventTypes } from '../models/event-types';
import { ToastEvent } from '../models/toast-event';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  let service: ToastService;
  let events: ToastEvent[];

  beforeEach(() => {
    service = TestBed.inject(ToastService);
    events = [];
    service.toastEvents.subscribe((event) => events.push(event));
  });

  it('should fire a success toast event', () => {
    // when
    service.showSuccessToast('title', 'message');

    // then
    expect(events).toEqual([{ type: EventTypes.Success, title: 'title', message: 'message' }]);
  });

  it('should fire an info toast event', () => {
    // when
    service.showInfoToast('title', 'message');

    // then
    expect(events).toEqual([{ type: EventTypes.Info, title: 'title', message: 'message' }]);
  });

  it('should fire a warning toast event', () => {
    // when
    service.showWarningToast('title', 'message');

    // then
    expect(events).toEqual([{ type: EventTypes.Warning, title: 'title', message: 'message' }]);
  });

  it('should fire an error toast event', () => {
    // when
    service.showErrorToast('title', 'message');

    // then
    expect(events).toEqual([{ type: EventTypes.Error, title: 'title', message: 'message' }]);
  });
});
