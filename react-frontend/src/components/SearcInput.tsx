import React from "react";
type Props = {
  value: string;
  onChange: (next: string) => void;
};

const SearcInput = ({ value, onChange }: Props) => {
  return (
    <div>
      <div>
        <label htmlFor="search"> Search</label>
      </div>
      <div>
        <input
          type="text"
          name="search"
          className="input outline-1 p-2"
          placeholder="search by email or name"
          onChange={(e) => {
            onChange(e.target.value);
          }}
        />
      </div>
    </div>
  );
};

export default SearcInput;
