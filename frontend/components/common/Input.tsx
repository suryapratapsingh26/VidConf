import { clsx } from "clsx";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label?: string };
type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string };

export function Input({ label, className, ...props }: InputProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-gray-700">
      {label}
      <input
        className={clsx("h-11 rounded-md border border-gray-200 bg-white px-3 text-gray-900 outline-none transition focus:border-zoom-blue focus:ring-4 focus:ring-blue-100", className)}
        {...props}
      />
    </label>
  );
}

export function Textarea({ label, className, ...props }: TextareaProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-gray-700">
      {label}
      <textarea
        className={clsx("min-h-24 rounded-md border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none transition focus:border-zoom-blue focus:ring-4 focus:ring-blue-100", className)}
        {...props}
      />
    </label>
  );
}
