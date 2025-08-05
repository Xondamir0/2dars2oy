import React, { useState } from 'react';
import { 
  Search, User, Globe, ShoppingBag, Menu, X, MapPin, Truck, 
  Clock, Zap, ChevronRight, ChevronLeft, Utensils, CreditCard, Mail 
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState('English');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setEmail('');
  };

  const steps = [
    {
      icon: MapPin,
      title: 'Select location',
      description: 'Choose the location where your food will be delivered.'
    },
    {
      icon: Menu,
      title: 'Choose order',
      description: 'Check over hundreds of menus to pick your favorite food'
    },
    {
      icon: CreditCard,
      title: 'Pay advanced',
      description: "It's quick, safe, and simple. Select several methods of payment"
    },
    {
      icon: Utensils,
      title: 'Enjoy meals',
      description: 'Food is made and delivered directly to your home.'
    }
  ];

  const popularItems = [
    {
      name: 'Cheese Burger',
      restaurant: 'Burger Arena',
      price: '$3.88',
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: "Toffe's Cake",
      restaurant: 'Cake World',
      price: '$4.00',
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dancake',
      restaurant: 'Top Sticks',
      price: '$1.99',
      image: 'https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Crispy Sandwich',
      restaurant: 'Fastfood Dine',
      price: '$3.00',
      image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Thai Soup',
      restaurant: 'Foody man',
      price: '$2.79',
      image: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const categories = [
    { name: 'Pizza', image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Burger', image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Noodles', image: 'https://images.pexels.com/photos/884600/pexels-photo-884600.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Sub-sandwich', image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Chowmein', image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Steak', image: 'https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=400' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-orange-500 p-2 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-800">FoodWagon</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search Food"
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent w-64"
                />
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <button
                    onClick={() => setLanguage(language === 'English' ? 'Russian' : 'English')}
                    className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>{language}</span>
                  </button>
                </div>
                
                <button className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition-colors">
                  <User className="h-4 w-4" />
                  <span>Login</span>
                </button>
              </div>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-orange-500"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search Food"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div className="flex justify-between">
                  <button className="flex items-center space-x-1 text-gray-700">
                    <Globe className="h-4 w-4" />
                    <span>{language}</span>
                  </button>
                  <button className="flex items-center space-x-1 text-gray-700">
                    <User className="h-4 w-4" />
                    <span>Login</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-orange-50 to-orange-100 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
                Are you starving?
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Within a few clicks, find meals that are accessible near you
              </p>

              {/* Delivery Options */}
              <div className="flex justify-center items-center space-x-8 mb-12">
                <div className="flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-md">
                  <Truck className="h-5 w-5 text-orange-500" />
                  <span className="font-medium">Delivery</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-md">
                  <ShoppingBag className="h-5 w-5 text-orange-500" />
                  <span className="font-medium">Pickup</span>
                </div>
              </div>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="flex bg-white rounded-full shadow-lg overflow-hidden">
                  <div className="flex items-center px-4">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter Your Address"
                    className="flex-1 px-4 py-4 focus:outline-none text-gray-700"
                  />
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 font-medium transition-colors">
                    SEARCH
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                How does it work
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
                  <div className="bg-orange-100 group-hover:bg-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                    <step.icon className="h-8 w-8 text-orange-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Items */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Popular items</h2>
              <div className="flex space-x-2">
                <button className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
                  <ChevronLeft className="h-5 w-5 text-gray-600" />
                </button>
                <button className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
                  <ChevronRight className="h-5 w-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {popularItems.map((item, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-orange-500 text-white px-2 py-1 rounded-full text-sm font-medium">
                      6 Days Remaining
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 mb-2">{item.name}</h3>
                    <div className="flex items-center text-gray-600 mb-3">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm">{item.restaurant}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-orange-500">{item.price}</span>
                      <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Search by Food */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Search by Food
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((category, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">{category.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Daily Deals */}
        <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="text-center text-white">
                <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Daily Discounts</h3>
              </div>
              <div className="text-center text-white">
                <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Live Tracking</h3>
              </div>
              <div className="text-center text-white">
                <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Quick Delivery</h3>
              </div>
            </div>

            {/* Deal Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <div className="flex">
                  <div className="flex-1 p-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Best deals Crispy Sandwiches</h3>
                    <p className="text-gray-600 mb-6">
                      Enjoy the large size of sandwiches. Complete perfect slice of sandwiches.
                    </p>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors">
                      <span>Proceed to order</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="w-48 h-48">
                    <img
                      src="https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Crispy Sandwich"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <div className="flex">
                  <div className="flex-1 p-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Celebrate parties with Fried Chicken</h3>
                    <p className="text-gray-600 mb-6">
                      Get the best fried chicken smeared with a lip smacking lemon chili flavor. Check out best deals for fried chicken.
                    </p>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors">
                      <span>Proceed to order</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="w-48 h-48">
                    <img
                      src="https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Fried Chicken"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Team</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help & Support</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Partner with us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Ride with us</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Refund & Cancellation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <p className="text-gray-400 mb-4">Receive exclusive offers in your mailbox</p>
              <form onSubmit={handleSubscribe} className="flex">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your email"
                    className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-white"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-r-lg font-medium transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2025 FoodWagon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;