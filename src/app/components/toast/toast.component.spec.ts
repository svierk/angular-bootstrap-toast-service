import type { Mock } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventTypes } from 'src/app/models/event-types';
import { ToastComponent } from './toast.component';

const DELAY = 5000;
const FADE = 100;

describe('ToastComponent', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;
  let emit: Mock;
  let dispose: Mock;
  let onError: Mock;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    vi.useFakeTimers();
    onError = vi.fn();
    window.addEventListener('error', onError);
    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    window.removeEventListener('error', onError);
    vi.useRealTimers();
  });

  const show = (type: EventTypes) => {
    component.type = type;
    component.title = type;
    component.message = type;
    emit = vi.spyOn(component.disposeEvent, 'emit');
    fixture.detectChanges();
    dispose = vi.spyOn(component.toast, 'dispose');
  };

  const close = () => (fixture.nativeElement as HTMLElement).querySelector('button')!.click();

  const expectClosedOnce = () => {
    vi.advanceTimersByTime(FADE);

    expect(emit).toHaveBeenCalledTimes(1);
    expect(dispose).toHaveBeenCalledTimes(1);
    expect(onError).not.toHaveBeenCalled();
  };

  it('should keep an error toast until it is closed', () => {
    // given
    show(EventTypes.Error);

    // when
    vi.advanceTimersByTime(10 * DELAY);

    // then
    expect(emit).not.toHaveBeenCalled();

    // when
    close();

    // then
    expectClosedOnce();
  });

  it('should close other toasts after a while', () => {
    // given
    show(EventTypes.Success);

    // when
    vi.advanceTimersByTime(DELAY);

    // then
    expect(emit).not.toHaveBeenCalled();
    expectClosedOnce();
  });

  it('should close while the toast fades in', () => {
    // given
    show(EventTypes.Info);

    expect(component.toastEl.nativeElement.classList).toContain('showing');

    // when
    close();

    // then
    expectClosedOnce();
  });

  it('should close while the toast fades out', () => {
    // given
    show(EventTypes.Info);
    vi.advanceTimersByTime(FADE);
    component.toast.hide();

    expect(component.toastEl.nativeElement.classList).toContain('showing');

    // when
    close();

    // then
    expectClosedOnce();
  });
});
