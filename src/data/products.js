import smartphoneImg from '../images/smartphone.jpg';
import laptopImg from '../images/laptop.jpg';
import headphonesImg from '../images/wirelessheadphones.jpg';
import shirtImg from '../images/casualshirt.jpg';

export const products = [
  {
    id: 'mobile001',
    title: 'Smartphone X Pro',
    price: 799.99,
    rating: 5,
    category: 'Mobile',
    image: smartphoneImg,
    description: 'High-performance smartphone with 120Hz display and 48MP camera.'
  },
  {
    id: 'laptop001',
    title: 'Laptop Ultra 15"',
    price: 1199.5,
    rating: 4,
    category: 'Laptop',
    image: laptopImg,
    description: 'Thin-and-light laptop with 16GB RAM and 512GB SSD.'
  },
  {
    id: 'clothes001',
    title: 'Casual Shirt',
    price: 39.99,
    rating: 4,
    category: 'Clothes',
    image: shirtImg,
    description: 'Comfortable cotton shirt available in multiple colors.'
  },
  {
    id: 'accessory001',
    title: 'Wireless Headphones',
    price: 89.99,
    rating: 5,
    category: 'Accessories',
    image: headphonesImg,
    description: 'Bluetooth noise-canceling headphones with 30h battery.'
  }
];