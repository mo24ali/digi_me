import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, Clock3, Leaf, MapPin, Search, Sparkles, Wheat, X } from 'lucide-react'
import './styles.css'

const dishes = [
  { category: 'Small plates', name: 'Whipped ricotta', description: 'Stone fruit, wildflower honey, grilled sourdough', details: 'Cloud-soft house ricotta with ripe stone fruit and a drizzle of local wildflower honey. Served with thick slices of grilled sourdough for scooping.', ingredients: 'House ricotta, seasonal stone fruit, wildflower honey, sourdough, olive oil', allergens: 'Milk, wheat', price: '14', tag: 'A little sweet', image: 'photo-1488477181946-6428a0291777', veg: true },
  { category: 'Small plates', name: 'Heirloom tomato toast', description: 'Cultured butter, basil, flaky sea salt', details: 'Juicy heirloom tomatoes piled over toasted country bread, finished with cultured butter, garden basil and a pinch of flaky sea salt.', ingredients: 'Heirloom tomatoes, country bread, cultured butter, basil, sea salt', allergens: 'Milk, wheat', price: '16', tag: 'Seasonal', image: 'photo-1547592180-85f173990554', veg: true },
  { category: 'Small plates', name: 'Crispy artichokes', description: 'Lemon aioli, parsley, pecorino', details: 'Tender artichoke hearts, lightly crisped until golden. Bright lemon aioli and shaved pecorino bring a little richness and zing.', ingredients: 'Artichokes, lemon, egg, olive oil, parsley, pecorino', allergens: 'Egg, milk', price: '15', image: 'photo-1512621776951-a57141f2eefd', veg: true },
  { category: 'From the garden', name: 'Green goddess bowl', description: 'Avocado, little gem, cucumber, herbed tahini', details: 'A generous bowl of crisp greens and cool cucumber with ripe avocado. Our lemony herb tahini brings it all together; entirely plant-based and satisfying.', ingredients: 'Avocado, little gem lettuce, cucumber, herbs, tahini, lemon, seeds', allergens: 'Sesame', price: '21', tag: 'Plant based', image: 'photo-1512621776951-a57141f2eefd', vegan: true },
  { category: 'From the garden', name: 'Roasted carrots', description: 'Whipped feta, pistachio, dill, sour cherry', details: 'Sweet carrots roasted until just caramelized, served warm over whipped feta with crunchy pistachio, fresh dill and tart sour cherry.', ingredients: 'Carrots, feta, pistachio, dill, sour cherry, olive oil', allergens: 'Milk, tree nuts', price: '19', image: 'photo-1512621776951-a57141f2eefd', veg: true },
  { category: 'From the garden', name: 'Spring pea risotto', description: 'English peas, mint, aged parmesan', details: 'Slow-stirred arborio rice, finished with sweet English peas, fresh mint and a generous snowfall of aged parmesan.', ingredients: 'Arborio rice, English peas, vegetable stock, mint, parmesan, butter', allergens: 'Milk', price: '24', tag: 'A guest favorite', image: 'photo-1476124369491-e7addf5db371', veg: true },
  { category: 'The main event', name: 'Wild mushroom tagliatelle', description: 'Hand-cut pasta, forest mushrooms, thyme cream', details: 'Silky ribbons of fresh, hand-cut pasta tossed with browned wild mushrooms and a light thyme cream. Finished with parmesan and cracked black pepper.', ingredients: 'Wheat pasta, wild mushrooms, cream, thyme, parmesan', allergens: 'Wheat, egg, milk', price: '28', tag: 'House-made pasta', image: 'photo-1473093295043-cdd812d0e601', veg: true },
  { category: 'The main event', name: 'Wood-fired salmon', description: 'Crispy potatoes, fennel, green olive salsa', details: 'A center-cut salmon fillet cooked over our wood fire for smoky edges and a tender center. Served with crisp potatoes, shaved fennel and punchy green olive salsa.', ingredients: 'Salmon, potatoes, fennel, green olives, capers, lemon, herbs', allergens: 'Fish', price: '32', image: 'photo-1467003909585-2f8a72700288' },
  { category: 'The main event', name: 'Sunday roast chicken', description: 'Half chicken, lemon pan jus, market greens', details: 'Half a free-range chicken, roasted until golden and rested in its own juices. Comes with bright market greens and a lemony pan jus for the table.', ingredients: 'Free-range chicken, lemon, market greens, chicken jus, herbs', allergens: 'May contain celery', price: '30', image: 'photo-1532550907401-a500c9a57435' },
  { category: 'Something sweet', name: 'Olive oil cake', description: 'Macerated strawberries, crème fraîche', details: 'A tender, fragrant slice of extra-virgin olive oil cake topped with berries steeped in a little sugar and a cool spoonful of crème fraîche.', ingredients: 'Olive oil, wheat flour, eggs, strawberries, crème fraîche', allergens: 'Wheat, egg, milk', price: '12', tag: 'Made in-house', image: 'photo-1578985545062-69928b1d9587', veg: true },
  { category: 'Something sweet', name: 'Dark chocolate pot', description: 'Maldon salt, softly whipped cream', details: 'Rich, smooth dark chocolate custard with a delicate pinch of Maldon salt and softly whipped cream. Small, deeply chocolatey, and best enjoyed slowly.', ingredients: 'Dark chocolate, cream, egg yolk, sugar, sea salt', allergens: 'Milk, egg', price: '13', image: 'photo-1606313564200-e75d5e30476c', veg: true },
  { category: 'Something sweet', name: 'Scoop of the day', description: 'Ask us what’s churning in the kitchen', details: 'One generous scoop of whatever our kitchen is churning today. The flavor changes with the season—ask your server for today’s pick and any toppings.', ingredients: 'Changes daily; please ask your server', allergens: 'Varies by flavor', price: '8', image: 'photo-1563805042-7684c019e1cb', veg: true },
]

const categories = ['All', 'Small plates', 'From the garden', 'The main event', 'Something sweet']
const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=82`

function App() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState([])
  const [selectedDish, setSelectedDish] = useState(null)
  const visible = useMemo(() => dishes.filter(d => (active === 'All' || d.category === active) && `${d.name} ${d.description}`.toLowerCase().includes(query.toLowerCase())), [active, query])
  const sections = active === 'All' ? categories.slice(1) : [active]
  const toggleSaved = name => setSaved(old => old.includes(name) ? old.filter(n => n !== name) : [...old, name])

  return <main className="page-shell">
    <header className="topbar">
      <a className="wordmark" href="#top" aria-label="Juniper and Stone home"><span className="mark">j<span>·</span>s</span><span>juniper <i>&</i> stone</span></a>
      <div className="top-right"><span className="open-status"><span /> Open today</span><a href="#visit" className="reserve-link">Find us <ArrowUpRight size={15}/></a></div>
    </header>

    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> A neighborhood table <span className="eyebrow-line"/></div>
        <h1>Good things,<br/><em>in season.</em></h1>
        <p className="intro">A little garden, a little fire, and a lot of love for what’s growing right now.</p>
        <div className="hero-meta"><span><Clock3 size={15}/> Lunch & dinner, daily</span><span className="meta-dot">·</span><span>Made with the season</span></div>
      </div>
      <div className="hero-art">
        <img src={imageUrl('photo-1512621776951-a57141f2eefd')} alt="Fresh seasonal greens and vegetables" />
        <div className="image-note"><Sparkles size={14}/> The early summer table</div>
        <div className="hero-stamp"><span>GROWN<br/>WITH CARE</span><Leaf size={17}/></div>
      </div>
      <a className="scroll-cue" href="#menu"><span>Explore the menu</span><ArrowDown size={15}/></a>
    </section>

    <section className="menu-section" id="menu">
      <div className="section-heading">
        <div><div className="eyebrow left"><span className="eyebrow-line"/> THE GOOD STUFF</div><h2>Made to be <em>shared.</em></h2></div>
        <p>Thoughtful plates, familiar flavors.<br/>Everything tastes better together.</p>
      </div>
      <div className="menu-controls">
        <div className="category-tabs" role="tablist" aria-label="Menu categories">{categories.map(c => <button key={c} onClick={() => setActive(c)} className={active === c ? 'tab active' : 'tab'} role="tab" aria-selected={active === c}>{c}</button>)}</div>
        <label className="search-box"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a dish" aria-label="Search dishes"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={14}/></button>}</label>
      </div>
      {visible.length ? sections.map(category => {
        const items = visible.filter(d => d.category === category)
        if (!items.length) return null
        return <div className="menu-group" key={category}>
          <div className="group-title"><h3>{category}</h3><span>{String(items.length).padStart(2, '0')} dishes</span></div>
          <div className="dish-grid">{items.map(d => <article className="dish-card" key={d.name}>
            <button className="dish-open" onClick={() => setSelectedDish(d)} aria-label={`View details for ${d.name}`}><div className="dish-image"><img src={imageUrl(d.image)} alt={d.name} loading="lazy"/>{d.tag && <span className="dish-tag">{d.tag}</span>}</div></button>
            <button className={`save-button ${saved.includes(d.name) ? 'saved' : ''}`} onClick={() => toggleSaved(d.name)} aria-label={`${saved.includes(d.name) ? 'Remove' : 'Save'} ${d.name}`}>{saved.includes(d.name) ? '♥' : '♡'}</button>
            <div className="dish-info"><div className="dish-title"><h4>{d.name}</h4><span className="price">{d.price}</span></div><p>{d.description}</p>{(d.vegan || d.veg) && <div className="diet"><Leaf size={12}/>{d.vegan ? 'Vegan' : 'Vegetarian'}</div>}</div>
            <button className="details-link" onClick={() => setSelectedDish(d)}>Dish details <ArrowUpRight size={13}/></button>
          </article>)}</div>
        </div>
      }) : <div className="empty-state">No dishes found. Try another search.</div>}
      <div className="menu-footnote"><Wheat size={15}/><span>Please let us know about any allergies. We’re happy to help.</span></div>
    </section>

    <section className="visit" id="visit"><div className="visit-icon"><MapPin size={20}/></div><div><div className="eyebrow left">COME ON IN</div><h2>Your table <em>awaits.</em></h2><p>18 Orchard Lane, Brooklyn · Open every day, 11am–10pm</p></div><a className="directions" href="https://maps.google.com/?q=18+Orchard+Lane+Brooklyn" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></section>
    <footer><a className="wordmark footer-mark" href="#top"><span className="mark">j<span>·</span>s</span><span>juniper <i>&</i> stone</span></a><span>Good food. Good company. <span className="footer-heart">♥</span></span><span>© Juniper & Stone 2025</span></footer>
    {selectedDish && <div className="modal-backdrop" onClick={() => setSelectedDish(null)}><section className="dish-modal" role="dialog" aria-modal="true" aria-labelledby="dish-modal-title" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedDish(null)} aria-label="Close dish details"><X size={18}/></button><img className="modal-image" src={imageUrl(selectedDish.image)} alt={selectedDish.name}/><div className="modal-content"><div className="eyebrow left">{selectedDish.category.toUpperCase()}</div><div className="modal-title-row"><h2 id="dish-modal-title">{selectedDish.name}</h2><span className="price">{selectedDish.price}</span></div><p className="modal-description">{selectedDish.details}</p><div className="detail-rule"/><div className="detail-row"><span>Made with</span><p>{selectedDish.ingredients}</p></div><div className="detail-row"><span>Allergens</span><p>{selectedDish.allergens}</p></div>{(selectedDish.vegan || selectedDish.veg) && <div className="diet"><Leaf size={13}/>{selectedDish.vegan ? 'Vegan' : 'Vegetarian'}</div>}<p className="allergy-note">Have an allergy or dietary question? Please ask our team—we’re happy to help.</p></div></section></div>}
  </main>
}

createRoot(document.getElementById('root')).render(<App />)
