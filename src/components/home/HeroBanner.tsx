import { Link } from 'react-router-dom';

const HeroBanner: React.FC = () => (
  <section className="relative bg-beige overflow-hidden">
    <div className="container-main py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.3em] text-accent font-medium">New Collection 2024</p>
        <h1 className="text-5xl md:text-6xl leading-tight">
          Dress for<br />
          <em className="not-italic text-accent">Every</em> Moment
        </h1>
        <p className="text-gray-500 text-lg max-w-md leading-relaxed">
          Discover curated pieces for every occasion. From everyday essentials to statement looks.
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link to="/category/womens-dresses" className="btn-primary">
            Shop Women
          </Link>
          <Link to="/category/mens-shirts" className="btn-outline">
            Shop Men
          </Link>
        </div>
      </div>
      <div className="relative hidden md:block">
        <div className="aspect-[4/5] bg-gray-200 rounded-sm overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80"
            alt="Fashion hero"
            className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
        <div className="absolute -bottom-4 -left-4 bg-white p-4 shadow-lg">
          <p className="text-xs text-gray-400 uppercase tracking-wider">This Season</p>
          <p className="font-display text-lg font-semibold">Up to 40% Off</p>
        </div>
      </div>
    </div>
  </section>
);

export default HeroBanner;
