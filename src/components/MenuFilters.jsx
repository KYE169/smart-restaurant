import { CATEGORIES, DIETARY_OPTIONS } from "../config";
import { capitalize } from "../utils/format";


function MenuFilters({ filters, setFilters }) {
    function handleChange(e) {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    }

    return (
        <div>
            <input name="search" placeholder="search item..." value={filters.search} onChange={handleChange} />
            <select name="category" value={filters.category} onChange={handleChange}>
                <option value="all">All categories</option>
                {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{capitalize(c)}</option>
                ))}
            </select>

            <select name="dietary" value={filters.dietary} onChange={handleChange}>
                <option value="">Any diet</option>
                {DIETARY_OPTIONS.map((d) => (
                    <option key={d} value={d}>{capitalize(d)}</option>
                ))}
            </select>

            <input name="maxPrice" type="number" placeholder="Max price" value={filters.maxPrice} onChange={handleChange} />
        </div>
    );


}

export default MenuFilters;
