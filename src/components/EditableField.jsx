import { useState } from "react";

export default function EditableField({ value, onChange, admin }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(value);

  const save = () => {
    onChange(text);
    setEditing(false);
  };

  if (!admin) return <span>{value}</span>;

  return editing ? (
    <span>
      <input
        className="bg-black/40 border border-white/20 rounded px-2"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={save}
        className="ml-2 text-xs bg-green-500 text-white px-2 py-0.5 rounded">
        Save
      </button>
    </span>
  ) : (
    <span
      onClick={() => setEditing(true)}
      className="cursor-pointer border-b border-dashed border-white/40">
      {value}
    </span>
  );
}
