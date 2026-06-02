export const h = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className)
        element.className = className;
    if (text !== undefined)
        element.textContent = text;
    return element;
};
export const clear = (element) => {
    while (element.firstChild)
        element.removeChild(element.firstChild);
};
export const field = (label, control, wide = false) => {
    const wrapper = h('label', wide ? 'wide' : undefined, label);
    wrapper.append(control);
    return wrapper;
};
//# sourceMappingURL=dom.js.map