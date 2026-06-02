export const h = <K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};

export const clear = (element: HTMLElement): void => {
  while (element.firstChild) element.removeChild(element.firstChild);
};

export const field = (label: string, control: HTMLElement, wide = false): HTMLLabelElement => {
  const wrapper = h('label', wide ? 'wide' : undefined, label);
  wrapper.append(control);
  return wrapper;
};
