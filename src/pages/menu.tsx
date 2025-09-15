import React from 'react';
import { Clock, DollarSign, Utensils, ChefHat, Star, Leaf } from 'lucide-react';

interface MenuDayProps {
  day: string;
  main: string;
  variations: string[];
  isToday?: boolean;
}

interface MenuItemProps {
  title: string;
  price: string;
  description: string;
  isSpecial?: boolean;
}

function MenuDay({ day, main, variations, isToday = false }: MenuDayProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
        isToday
          ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 shadow-md'
          : 'bg-white border border-gray-200'
      }`}
    >
      {isToday && (
        <div className="absolute top-0 right-0 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
          TODAY
        </div>
      )}
      <div className="p-5 flex flex-col h-full gap-3">
        <div className="flex items-center gap-2">
          <div
            className={`p-2 rounded-full ${
              isToday ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-600'
            }`}
          >
            <Utensils size={20} />
          </div>
          <h2 className={`font-bold text-lg ${isToday ? 'text-amber-800' : 'text-gray-800'}`}>
            {day}
          </h2>
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-gray-700 mb-1 text-sm">Main Course</h3>
          <p className="text-gray-600 bg-gray-50 px-3 py-1 rounded-md text-sm font-medium">{main}</p>
        </div>

        {variations.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-700 mb-2 text-sm">Preparation Options</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {variations.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-gray-50 hover:bg-amber-50 px-2 py-1 rounded-md transition-colors duration-200 text-sm"
                >
                  <ChefHat size={14} className="text-amber-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MenuItem({ title, price, description, isSpecial = false }: MenuItemProps) {
  return (
    <div
      className={`p-3 rounded-lg border transition-all duration-300 hover:shadow-md ${
        isSpecial
          ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200'
          : 'bg-white border-gray-200 hover:border-amber-200'
      }`}
    >
      <div className="flex justify-between items-start mb-1">
        <h3 className="font-semibold text-gray-800 flex items-center gap-1 text-sm">
          {isSpecial && <Star size={14} className="text-amber-500 fill-current" />}
          {title}
        </h3>
        <span className="font-bold text-amber-600 text-sm">{price}</span>
      </div>
      <p className="text-xs text-gray-600">{description}</p>
    </div>
  );
}

export default function Menu() {
  const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.

  const menuDays = [
    {
      day: 'Monday',
      main: 'Beef / Sadza / Rice',
      variations: ['Beef Stew', 'Beef Stroganoff', 'Beef Steaks', 'Beef Bones'],
      dayIndex: 1,
    },
    {
      day: 'Tuesday',
      main: 'Chicken / Sadza / Potato',
      variations: ['Roast Chicken', 'Stir-fry', 'Ala-king', 'Schnitzel'],
      dayIndex: 2,
    },
    {
      day: 'Wednesday',
      main: "Pork / Fish / Sadza / Rice",
      variations: ["Sweet n' Sour", 'Marinated', 'Fish Stew', 'Trotters'],
      dayIndex: 3,
    },
    {
      day: 'Thursday',
      main: 'Mince',
      variations: [],
      dayIndex: 4,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 pt-32 px-4 sm:px-6 lg:px-8 pb-24">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-1">Executive Canteen Menu</h1>
        <p className="text-gray-600 text-sm sm:text-base">Delicious, fresh meals prepared daily</p>

        <div className="flex flex-wrap justify-center gap-3 mt-3 text-xs sm:text-sm">
          <div className="flex items-center gap-1 bg-green-50 px-3 py-1 rounded-full">
            <DollarSign size={14} className="text-green-600" />
            <span className="font-semibold text-green-700">$5.00 per Head</span>
          </div>
          <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full">
            <Clock size={14} className="text-blue-600" />
            <span className="text-blue-700">Mon - Fri, 11:30 AM - 2:30 PM</span>
          </div>
          <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full">
            <Leaf size={14} className="text-amber-600" />
            <span className="text-amber-700">Fresh Daily</span>
          </div>
        </div>
      </div>

      {/* Weekly Menu */}
      <div className="grid grid-cols-1 text-black sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {menuDays.map((menu) => (
          <MenuDay
            key={menu.day}
            day={menu.day}
            main={menu.main}
            variations={menu.variations}
            isToday={today === menu.dayIndex}
          />
        ))}
      </div>

      {/* Additional Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-xl shadow p-4 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-1">
            <Star className="text-amber-500" size={18} /> What's Included
          </h3>
          <div className="space-y-2">
            <MenuItem title="Complete Meal" price="$5.00" description="Main course with your choice of side" />
            <MenuItem title="Vegetables" price="Included" description="1 portion of cooked vegetables" isSpecial />
            <MenuItem title="Salad" price="Included" description="Fresh garden salad of the day" isSpecial />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Quick Info</h3>
          <div className="space-y-2 text-xs sm:text-sm">
            <div className="flex items-start gap-2">
              <Clock className="text-blue-500 mt-0.5" size={16} />
              <div>
                <h4 className="font-semibold text-gray-700">Operating Hours</h4>
                <p className="text-gray-600">Monday to Friday, 11:30 AM - 2:30 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <DollarSign className="text-green-500 mt-0.5" size={16} />
              <div>
                <h4 className="font-semibold text-gray-700">Payment</h4>
                <p className="text-gray-600">Cash and card accepted</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Utensils className="text-amber-500 mt-0.5" size={16} />
              <div>
                <h4 className="font-semibold text-gray-700">Special Dietary</h4>
                <p className="text-gray-600">Vegetarian options available on request</p>
              </div>
            </div>
          </div>
        </div>
      </div>

     </div>
  );
}
