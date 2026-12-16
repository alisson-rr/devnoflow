// Observers and animation frames belong to this visit, including on client-side navigation.
export function createEffects(motion = new EventTarget()) {
  const controller = new AbortController();
  const { signal } = controller;
  const observers = [];
  const pending = new Set();

  function track(observer) {
    observers.push(observer);
    return observer;
  }

  return {
    signal,
    motion,
    on(element, event, callback, options) {
      element.addEventListener(event, callback, { ...options, signal });
    },
    resize(callback) {
      return track(new ResizeObserver(callback));
    },
    intersection(callback, options) {
      return track(new IntersectionObserver(callback, options));
    },
    request(callback) {
      if (signal.aborted) return 0;
      const frame = requestAnimationFrame((time) => {
        pending.delete(frame);
        callback(time);
      });
      pending.add(frame);
      return frame;
    },
    cancel(frame) {
      pending.delete(frame);
      cancelAnimationFrame(frame);
    },
    dispose() {
      controller.abort();
      for (const observer of observers) observer.disconnect();
      for (const frame of pending) cancelAnimationFrame(frame);
      pending.clear();
    },
  };
}
