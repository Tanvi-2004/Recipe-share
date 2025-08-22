import React from "react";

function RatingStars({ value = 0, onChange, size = "text-xl" }) {
const stars = [1, 2, 3, 4, 5];
return (
<div className={`flex items-center gap-1 ${onChange ? "cursor-pointer" : ""}`}>
{stars.map((s) => (
<span
key={s}
title={`${s} star${s > 1 ? "s" : ""}`}
onClick={() => onChange && onChange(s)}
className={`${size} select-none`}
>
{s <= Math.round(value) ? "★" : "☆"}
</span>
))}
<span className="ml-2 text-sm text-gray-500">{Number(value || 0).toFixed(1)}</span>
</div>
);
}export default RatingStars;