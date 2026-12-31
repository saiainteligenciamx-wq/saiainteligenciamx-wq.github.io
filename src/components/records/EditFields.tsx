import { useState, type ReactNode } from "react";
import { Image, Lock, LockOpen, Minus, Plus } from "lucide-react";
import ImageWithFallback from "../common/ImageWithFallback";

interface FieldProps {
  label: string;
  /** Name used to read the value when the form is saved. */
  name: string;
}

export function TextField({
  label,
  name,
  defaultValue,
}: FieldProps & { defaultValue: string }) {
  return (
    <label className="edit-field editable">
      <span>{label}</span>
      <span className="edit-input">
        <input name={name} defaultValue={defaultValue} />
      </span>
    </label>
  );
}

/** The value uses the YYYY-MM-DD format; the browser shows it in its language. */
export function DateField({
  label,
  name,
  defaultValue,
}: FieldProps & { defaultValue: string }) {
  return (
    <label className="edit-field editable">
      <span>{label}</span>
      <span className="edit-input">
        <input type="date" name={name} defaultValue={defaultValue} required />
      </span>
    </label>
  );
}

/** Options shown as buttons. A single option can be turned on and off. */
export function ChoiceField({
  label,
  name,
  defaultValue,
  options,
}: FieldProps & { defaultValue?: string; options: string[] }) {
  return (
    <fieldset className="edit-field edit-choices">
      <legend>{label}</legend>
      <div>
        {options.map((option) => (
          <label key={option}>
            <input
              type={options.length > 1 ? "radio" : "checkbox"}
              name={name}
              value={option}
              defaultChecked={option === defaultValue}
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function NumberField({
  label,
  name,
  defaultValue,
  prefix,
  allowDecimals,
}: FieldProps & {
  defaultValue: number;
  prefix?: ReactNode;
  allowDecimals?: boolean;
}) {
  const [value, setValue] = useState(String(defaultValue));
  const change = (step: number) =>
    setValue(String(Math.max(0, (Number(value) || 0) + step)));

  return (
    <div className="edit-field editable">
      <label htmlFor={`edit-${name}`}>{label}</label>
      <div className="edit-input">
        {prefix && <span>{prefix}</span>}
        <input
          id={`edit-${name}`}
          name={name}
          type="number"
          min={0}
          step={allowDecimals ? "any" : 1}
          required
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button
          type="button"
          aria-label={`Restar 1 a ${label}`}
          onClick={() => change(-1)}
        >
          <Minus size={20} strokeWidth={3} />
        </button>
        <button
          type="button"
          aria-label={`Sumar 1 a ${label}`}
          onClick={() => change(1)}
        >
          <Plus size={20} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}

export function SelectField({
  label,
  name,
  defaultValue,
  options,
}: FieldProps & { defaultValue: string; options: string[] }) {
  return (
    <label className="edit-field editable">
      <span>{label}</span>
      <select className="edit-select" name={name} defaultValue={defaultValue}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

export function ImageField({ label, src }: { label: string; src?: string }) {
  const [isLocked, setIsLocked] = useState(true);

  return (
    <div className="edit-field">
      <span>{label}</span>
      <button
        type="button"
        className={`edit-image ${isLocked ? "locked" : ""}`}
        onClick={() => setIsLocked(!isLocked)}
      >
        {isLocked ? <Lock size={20} /> : <LockOpen size={20} />}
        <ImageWithFallback
          src={src}
          alt=""
          fallback={
            <span className="thumbnail-empty">
              <Image size={56} strokeWidth={1.2} />
            </span>
          }
        />
        {isLocked && <strong>Tap to unlock</strong>}
      </button>
    </div>
  );
}
