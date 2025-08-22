export default function FiltersBar({ categories, selectedCategory, setSelectedCategory, sortBy, setSortBy }) {
return (
<div className="mb-4 flex flex-wrap items-center gap-2">
<select
className="rounded-xl border px-3 py-2"
value={selectedCategory}
onChange={(e) => setSelectedCategory(e.target.value)}
>
<option value="">All Categories</option>
{categories.map((c) => (
<option key={c} value={c}>{c}</option>
))}
</select>
<select
className="rounded-xl border px-3 py-2"
value={sortBy}
onChange={(e) => setSortBy(e.target.value)}
>
<option value="newest">Newest</option>
<option value="rating">Top Rated</option>
<option value="popular">Most Favorited</option>
</select>
</div>
);
}