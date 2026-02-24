export default function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">About WolfWeft</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              WolfWeft was born from a passion for creating comfortable, stylish clothing for every age group.
              We believe that fashion should be accessible, comfortable, and timeless.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Our journey started with a simple idea: to provide high-quality garments that combine modern design
              with traditional comfort. From newborn clothing to men's fashion, we craft each piece with care and attention to detail.
            </p>
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-lg flex items-center justify-center">
            <span className="text-gray-500"><img src="/OIP.webp" alt="Brand Image" className="w-110  h-65 object-cover rounded-lg" /></span>
            
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-4">Built for comfort, styled for life</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            This is our brand philosophy. Every WolfWeft product is designed to provide maximum comfort
            while maintaining a stylish, modern aesthetic that lasts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">Quality Materials</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We use only the finest fabrics and materials to ensure durability and comfort.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">Modern Design</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Our designs blend contemporary fashion trends with timeless elegance.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">Inclusive Sizing</h3>
            <p className="text-gray-600 dark:text-gray-400">
              From newborns to adults, we offer sizes for everyone in the family.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}