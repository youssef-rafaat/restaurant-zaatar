import { Injectable, signal, computed } from '@angular/core';

export interface MenuItem {
  id: number;
  name: string;
  desc: string;
  price: number;
  cat: string;
  img: string;
  popular?: boolean;
  kcal?: number;
  spicy?: boolean;
}

export interface CartLine {
  item: MenuItem;
  qty: number;
}

export interface Order {
  code: string;
  lines: CartLine[];
  subtotal: number;
  fee: number;
  total: number;
  type: 'delivery' | 'pickup';
  name: string;
  phone: string;
  address: string;
  notes: string;
  eta: string;
  at: number;
}

export const CATEGORIES = ['الكل', 'شاورما', 'مشاوي', 'مقبلات', 'سلطات', 'حلويات', 'مشروبات'];

export const MENU: MenuItem[] = [
  { id: 1, name: 'شاورما لحم بلدي', desc: 'لحم بلدي متبل على الفحم، طحينة، مخلل، عيش بلدي طازة', price: 95, cat: 'شاورما', img: 'img/shawarma-beef.jpg', popular: true, kcal: 520 },
  { id: 2, name: 'شاورما فراخ', desc: 'فراخ متبلة بالزعتر والليمون، صوص تومية، مخلل', price: 75, cat: 'شاورما', img: 'img/shawarma-chicken.jpg', popular: true, kcal: 460 },
  { id: 3, name: 'صحن شاورما لحم', desc: 'شاورما لحم مع أرز أو بطاطس وسلطة وطحينة', price: 165, cat: 'شاورما', img: 'img/shawarma-beef.jpg', kcal: 720 },
  { id: 4, name: 'مشاوي مشكلة', desc: 'كفتة، شيش طاووق، ريش ضاني، طماطم وفلفل مشوي', price: 285, cat: 'مشاوي', img: 'img/mixed-grill.jpg', popular: true, kcal: 980 },
  { id: 5, name: 'كفتة مشوية', desc: 'كفتة لحم مفروم بالبقدونس والبصل، مع أرز بالشعرية', price: 145, cat: 'مشاوي', img: 'img/mixed-grill.jpg', kcal: 640 },
  { id: 6, name: 'شيش طاووق', desc: 'قطع فراخ متبلة بالزبادي والليمون، مشوية على الفحم', price: 135, cat: 'مشاوي', img: 'img/mixed-grill.jpg', kcal: 480 },
  { id: 7, name: 'حمص بالطحينة', desc: 'حمص كريمي بزيت الزيتون والكمون، مع عيش محمص', price: 45, cat: 'مقبلات', img: 'img/hummus.jpg', kcal: 280 },
  { id: 8, name: 'بطاطس مقلية', desc: 'بطاطس مقرمشة مع صوص التومية', price: 40, cat: 'مقبلات', img: 'img/fries.jpg', kcal: 340 },
  { id: 9, name: 'كشري زعتر', desc: 'أرز وعدس ومكرونة، صوص طماطم حار وبصل مقرمش', price: 60, cat: 'مقبلات', img: 'img/koshari.jpg', spicy: true, kcal: 560 },
  { id: 10, name: 'سلطة فتوش', desc: 'خضار طازة، خبز محمص، سمّاق وزيت زيتون', price: 50, cat: 'سلطات', img: 'img/salad.jpg', kcal: 180 },
  { id: 11, name: 'أم علي', desc: 'طبق شرقي دافي بالحليب والمكسرات والزبيب', price: 65, cat: 'حلويات', img: 'img/omali.jpg', popular: true, kcal: 420 },
  { id: 12, name: 'ليمون بالنعناع', desc: 'عصير ليمون طازة مع نعناع وثلج', price: 35, cat: 'مشروبات', img: 'img/lemon-mint.jpg', kcal: 90 }
];

@Injectable({ providedIn: 'root' })
export class RestaurantService {
  readonly menu = MENU;
  readonly categories = CATEGORIES;
  readonly activeCat = signal('الكل');
  readonly cart = signal<CartLine[]>([]);
  readonly cartOpen = signal(false);
  readonly stage = signal<'cart' | 'checkout' | 'done'>('cart');
  readonly theme = signal<'light' | 'dark'>('dark');

  readonly orderType = signal<'delivery' | 'pickup'>('delivery');
  readonly customerName = signal('');
  readonly customerPhone = signal('');
  readonly address = signal('');
  readonly notes = signal('');
  readonly placedOrder = signal<Order | null>(null);

  readonly filtered = computed(() => {
    const c = this.activeCat();
    return c === 'الكل' ? this.menu : this.menu.filter((m) => m.cat === c);
  });

  readonly count = computed(() => this.cart().reduce((s, l) => s + l.qty, 0));
  readonly subtotal = computed(() => this.cart().reduce((s, l) => s + l.qty * l.item.price, 0));
  readonly deliveryFee = computed(() => {
    if (this.orderType() === 'pickup') return 0;
    return this.subtotal() >= 350 ? 0 : 25;
  });
  readonly total = computed(() => this.subtotal() + this.deliveryFee());
  readonly canOrder = computed(() => {
    const name = this.customerName().trim();
    const phone = this.customerPhone().replace(/[\s-]/g, '');
    const addrOk = this.orderType() === 'pickup' || this.address().trim().length >= 6;
    return this.cart().length > 0 && name.length >= 3 && /^01\d{9}$/.test(phone) && addrOk;
  });

  constructor() {
    try {
      const raw = localStorage.getItem('zaatar-cart');
      if (raw) this.cart.set(JSON.parse(raw) as CartLine[]);
      const t = localStorage.getItem('zaatar-theme');
      if (t) this.theme.set(t === 'dark' ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
    this.applyTheme(this.theme());
  }

  toggleTheme(): void {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.applyTheme(next);
    try {
      localStorage.setItem('zaatar-theme', next);
    } catch {
      /* ignore */
    }
  }

  private applyTheme(t: 'light' | 'dark'): void {
    document.documentElement.classList.toggle('dark', t === 'dark');
  }

  qtyOf(id: number): number {
    return this.cart().find((l) => l.item.id === id)?.qty ?? 0;
  }

  add(item: MenuItem): void {
    this.cart.update((lines) => {
      const found = lines.find((l) => l.item.id === item.id);
      return found ? lines.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l)) : [...lines, { item, qty: 1 }];
    });
    this.persist();
  }

  dec(item: MenuItem): void {
    this.cart.update((lines) =>
      lines
        .map((l) => (l.item.id === item.id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0)
    );
    this.persist();
  }

  remove(item: MenuItem): void {
    this.cart.update((lines) => lines.filter((l) => l.item.id !== item.id));
    this.persist();
  }

  openCart(): void {
    this.stage.set(this.cart().length ? 'cart' : 'cart');
    this.cartOpen.set(true);
  }

  closeCart(): void {
    this.cartOpen.set(false);
  }

  placeOrder(): void {
    if (!this.canOrder()) return;
    const order: Order = {
      code: `ZT-${Math.floor(1000 + Math.random() * 9000)}`,
      lines: this.cart(),
      subtotal: this.subtotal(),
      fee: this.deliveryFee(),
      total: this.total(),
      type: this.orderType(),
      name: this.customerName().trim(),
      phone: this.customerPhone().trim(),
      address: this.address().trim(),
      notes: this.notes().trim(),
      eta: this.orderType() === 'delivery' ? '٣٥–٤٥ دقيقة' : '٢٠ دقيقة',
      at: Date.now()
    };
    this.placedOrder.set(order);
    this.stage.set('done');
    this.cart.set([]);
    this.persist();
  }

  newOrder(): void {
    this.cartOpen.set(false);
    this.stage.set('cart');
    this.placedOrder.set(null);
    this.customerName.set('');
    this.customerPhone.set('');
    this.address.set('');
    this.notes.set('');
  }

  private persist(): void {
    try {
      localStorage.setItem('zaatar-cart', JSON.stringify(this.cart()));
    } catch {
      /* ignore */
    }
  }
}
