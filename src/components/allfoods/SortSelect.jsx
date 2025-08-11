import React from 'react';
import { FaSort } from 'react-icons/fa';

const SortSelect = ({ sortBy, setSortBy }) => {
  const sortOptions = [
    { value: '', label: 'Default' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'name_asc', label: 'Name: A to Z' },
    { value: 'name_desc', label: 'Name: Z to A' }
  ];

  return (
    <div className="flex items-center gap-2">
      <FaSort className="text-base-content/60" />
      <select
        className="select select-bordered select-sm w-full max-w-xs"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        {sortOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortSelect;
