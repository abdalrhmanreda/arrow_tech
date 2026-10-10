export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isHttpUrl = (value: string) => value.trim().startsWith("http");

/** Moves focus to the first control flagged invalid, once React has rendered the errors. */
export const focusFirstInvalid = (form: HTMLElement) => {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
};
