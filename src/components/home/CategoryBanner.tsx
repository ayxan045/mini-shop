import { Link } from 'react-router-dom';

const categories = [
  {
    slug: 'womens-dresses',
    label: "Women's Dresses",
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
  },
  {
    slug: 'mens-shirts',
    label: "Men's Shirts",
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
  },
  {
    slug: 'tops',
    label: 'Tops',
    image: 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=600&q=80',
  },
];

const CategoryBanner: React.FC = () => (
  <section className="container-main py-16">
    <div className="flex items-end justify-between mb-8">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2">Browse</p>
        <h2 className="text-3xl">Shop by Category</h2>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          to={`/category/${cat.slug}`}
          className="group relative aspect-[3/4] overflow-hidden bg-beige block"
        >
          <img
            src={cat.image}
            alt={cat.label}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-white font-display text-2xl">{cat.label}</h3>
            <p className="text-white/80 text-sm mt-1 group-hover:underline">Shop Now →</p>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default CategoryBanner;
