import { MENU_ITEMS } from '../data/menuData'
import TiffinCard from '../components/TiffinCard'

export default function Menu() {
  return (
    <div className="page">
      <h1 className="section-heading">Today&apos;s Menu</h1>
      <p className="section-subtitle">
        Pick a base tiffin and customise Jain preference, spice level and extras before adding to
        cart.
      </p>
      <div className="grid grid-3">
        {MENU_ITEMS.map((item) => (
          <TiffinCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

