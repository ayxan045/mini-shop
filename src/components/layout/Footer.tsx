import { Link } from 'react-router-dom';

const Footer: React.FC = () => (
  <footer className="bg-primary text-white mt-20">
    <div className="container-main py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="md:col-span-2">
        <h2 className="font-display text-2xl mb-3">
          Mini<span className="text-accent">Shop</span>
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
          Curated fashion for the modern wardrobe. Quality pieces, thoughtfully selected.
        </p>
      </div>
      <div>
        <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Shop</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li><Link to="/category/womens-dresses" className="hover:text-white transition-colors">Women</Link></li>
          <li><Link to="/category/mens-shirts" className="hover:text-white transition-colors">Men</Link></li>
          <li><Link to="/category/tops" className="hover:text-white transition-colors">Tops</Link></li>
          <li><Link to="/category/all" className="hover:text-white transition-colors">All Products</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Help</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li><span className="cursor-default">Size Guide</span></li>
          <li><span className="cursor-default">Shipping Info</span></li>
          <li><span className="cursor-default">Returns</span></li>
          <li><span className="cursor-default">Contact Us</span></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-gray-800">
      <div className="container-main py-4 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
        <p>© {new Date().getFullYear()} MiniShop. All rights reserved.</p>
        <p>Powered by DummyJSON API</p>
      </div>
    </div>
  </footer>
);

export default Footer;
