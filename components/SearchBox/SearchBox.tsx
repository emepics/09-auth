"use client";
import css from "./SearchBox.module.css";
import type { ChangeEvent } from "react";
interface SearchBoxProps {
  onSearch: (text: string) => void;
}
export default function SearchBox({ onSearch }: SearchBoxProps) {
  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search notes"
      onChange={(e: ChangeEvent<HTMLInputElement>) => onSearch(e.target.value)}
    />
  );
}
