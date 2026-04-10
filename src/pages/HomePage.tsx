import HeroBanner from '../components/home/HeroBanner';
import CategoryBanner from '../components/home/CategoryBanner';
import FeaturedProducts from '../components/home/FeaturedProducts';

const HomePage: React.FC = () => (
  <>
    <HeroBanner />
    <CategoryBanner />
    <FeaturedProducts />
  </>
);

export default HomePage;
