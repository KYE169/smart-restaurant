import { money } from "../utils/format";

function MenuItemCard({ item, onAdd }) {
    return (
        <div className="card">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p className="muted">{item.ingredients.join(", ")}</p>
            <p>
                {item.dietary.map((d) => (
                    <span key={d} className="tag">{d} </span>
                ))}
            </p>
            <strong>{money(item.price)}</strong>{" "}
            {item.available ? (<button onClick={() => onAdd(item)}>Add to cart</button>) : (<span>Sold out</span>)}
        </div>
    );
}


export default MenuItemCard;