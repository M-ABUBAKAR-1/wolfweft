'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, Trash2, ArrowLeft, Share2 } from 'lucide-react';

interface WishlistItem {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  category: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
}

export default function Wishlist() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Sample wishlist data - in real app, this would come from API
  const sampleWishlist: WishlistItem[] = [
    {
      id: '1',
      name: 'Premium Cotton T-Shirt',
      image: '/placeholder.jpg',
      price: 29.99,
      originalPrice: 39.99,
      category: 'men',
      inStock: true,
      rating: 4.5,
      reviewCount: 127,
    },
    {
      id: '2',
      name: 'Kids Denim Jacket',
      image: '/placeholder.jpg',
      price: 45.99,
      category: 'boys',
      inStock: true,
      rating: 4.2,
      reviewCount: 89,
    },
    {
      id: '3',
      name: 'Baby Onesie Set',
      image: '/placeholder.jpg',
      price: 24.99,
      originalPrice: 34.99,
      category: 'newborn',
      inStock: false,
      rating: 4.8,
      reviewCount: 203,
    },
  ];

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      // In a real app, fetch wishlist from API
      setWishlistItems(sampleWishlist);
      setIsLoading(false);
    }
  }, [status, router]);

  const removeFromWishlist = (id: string) => {
    setWishlistItems(items => items.filter(item => item.id !== id));
    // In real app, make API call to remove from wishlist
  };

  const addToCart = (item: WishlistItem) => {
    // In real app, add to cart logic
    console.log('Added to cart:', item);
    // Show success message
  };

  const shareWishlist = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: 'My WolfWeft Wishlist',
        text: 'Check out my wishlist on WolfWeft!',
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      // Show toast notification
    }
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Page Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
              <ArrowLeft size={20} />
              Back to Home
            </Link>
            <div className="h-6 border-l border-gray-300 dark:border-gray-600"></div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Wishlist</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved for later
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {wishlistItems.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-16 text-center">
            <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={32} className="text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Your wishlist is empty
            </h3>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              Save items you love for later. Start browsing our collection to add items to your wishlist.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Start Shopping
              </Link>
              <button
                onClick={shareWishlist}
                className="inline-flex items-center gap-3 px-8 py-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 font-semibold"
              >
                <Share2 size={20} />
                Share Wishlist
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Actions Bar */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Saved Items ({wishlistItems.length})
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Items you've saved for later
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={shareWishlist}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Share2 size={16} />
                    Share
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Add All to Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Wishlist Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
                  {/* Product Image */}
                  <div className="relative aspect-square bg-gray-200 dark:bg-gray-700">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-gray-400 text-sm">Product Image</span>
                    </div>
                    {/* Wishlist Heart */}
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-4 right-4 w-10 h-10 bg-white bg-opacity-80 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200 shadow-lg"
                    >
                      <Heart size={20} className="text-red-500 fill-current" />
                    </button>
                    {/* Sale Badge */}
                    {item.originalPrice && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                        SALE
                      </div>
                    )}
                    {/* Stock Status */}
                    {!item.inStock && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="text-white font-semibold">Out of Stock</span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="mb-3">
                      <span className="inline-block px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium rounded-full capitalize">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {item.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={`text-sm ${star <= Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {item.rating} ({item.reviewCount})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      {item.originalPrice ? (
                        <>
                          <span className="text-2xl font-bold text-red-600">${item.price}</span>
                          <span className="text-lg text-gray-500 line-through">${item.originalPrice}</span>
                        </>
                      ) : (
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">${item.price}</span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => addToCart(item)}
                        disabled={!item.inStock}
                        className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                      <Link
                        href={`/products/${item.id}`}
                        className="px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors font-medium"
                      >
                        View
                      </Link>
                    </div>

                    {/* Stock Status */}
                    <div className="mt-3 text-center">
                      <span className={`text-sm font-medium ${item.inStock ? 'text-green-600' : 'text-red-600'}`}>
                        {item.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Love what you see?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Continue browsing our collection to add more items to your wishlist
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}