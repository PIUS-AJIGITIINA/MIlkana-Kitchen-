export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  tags: string[];
  featured: boolean;
  in_stock: boolean;
}

export interface BusinessSettings {
  business: {
    name: string;
    tagline: string;
    phone: string;
    whatsapp: string;
    address: string;
    maps_embed_url: string;
    currency: string;
    delivery_fee: number;
    estimated_delivery_minutes: number;
  };
  hours: {
    day: string;
    open: string;
    close: string;
    active: boolean;
  }[];
  deals: {
    id: string;
    title: string;
    original_price: number;
    deal_price: number;
    image: string;
    expires: string;
  }[];
  reviews: {
    name: string;
    rating: number;
    quote: string;
    date: string;
  }[];
  admin: {
    username: string;
    password?: string;
  };
}

export interface CartItem extends MenuItem {
  quantity: number;
}
