import { Component, inject } from '@angular/core';
import { RestaurantService } from './restaurant.service';
import { IconComponent } from './icon.component';
import { CartComponent } from './cart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IconComponent, CartComponent],
  template: `
    <header class="sticky top-0 z-40 border-b border-stone-200/70 bg-[#fbf8f4]/85 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/85">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" class="flex items-center gap-2.5">
          <span class="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-lg shadow-brand-600/30">
            <app-icon name="flame" [size]="20" [filled]="true" />
          </span>
          <span class="leading-tight">
            <span class="block text-lg font-black text-stone-900 dark:text-white">زعتر</span>
            <span class="block text-[11px] font-semibold text-stone-400">شاورما ومشاوي</span>
          </span>
        </a>

        <nav class="hidden items-center gap-1 md:flex">
          <a href="#menu" class="rounded-lg px-3 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-white">المنيو</a>
          <a href="#why" class="rounded-lg px-3 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-white">ليه زعتر</a>
          <a href="#contact" class="rounded-lg px-3 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-white">الفرع والمواعيد</a>
        </nav>

        <div class="flex items-center gap-2">
          <button (click)="svc.toggleTheme()" class="grid h-10 w-10 place-items-center rounded-xl border border-stone-200 text-stone-600 transition hover:bg-stone-100 dark:border-white/10 dark:text-stone-300 dark:hover:bg-white/5" [attr.aria-label]="svc.theme() === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'">
            <app-icon [name]="svc.theme() === 'dark' ? 'sun' : 'moon'" [size]="18" />
          </button>
          <button (click)="svc.openCart()" class="relative flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700">
            <app-icon name="cart" [size]="18" />
            <span class="hidden sm:inline">السلة</span>
            @if (svc.count() > 0) {
              <span class="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-[11px] font-black text-brand-700">{{ svc.count() }}</span>
            }
          </button>
        </div>
      </div>
    </header>

    <main id="top">
      <!-- HERO -->
      <section class="relative overflow-hidden">
        <div class="pointer-events-none absolute -right-32 -top-24 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl"></div>
        <div class="pointer-events-none absolute -left-24 top-52 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"></div>
        <div class="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:py-16">
          <div class="text-right">
            <span class="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3.5 py-1.5 text-xs font-bold text-brand-600 dark:text-brand-300">
              <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500"></span>
              مفتوح دلوقتي · التوصيل ٣٠ دقيقة
            </span>
            <h1 class="mt-5 text-[2.05rem] font-black leading-[1.45] tracking-tight text-stone-900 dark:text-white sm:text-5xl sm:leading-[1.4] lg:text-[3.05rem]">
              شاورما ومشاوي
              <span class="mt-1 block bg-gradient-to-l from-brand-500 to-amber-300 bg-clip-text text-transparent">على الفحم</span>
            </h1>
            <p class="mt-4 max-w-xl text-base leading-relaxed text-stone-600 dark:text-stone-300">
              لحمة بلدي بتتتبل كل يوم، وفراخ بتتشوى على الفحم قدامك. اطلب من المنيو وهيوصلك لحد باب البيت سخن، أو استلم من الفرع من غير انتظار.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-3">
              <a href="#menu" class="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700">
                شوف المنيو واطلب
                <app-icon name="arrow" [size]="18" />
              </a>
              <a href="tel:19999" class="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3.5 text-sm font-bold text-stone-700 transition hover:border-brand-300 hover:text-brand-700 dark:border-white/10 dark:bg-white/5 dark:text-stone-200">
                <app-icon name="phone" [size]="17" />
                ١٩٩٩٩
              </a>
            </div>
            <div class="mt-8 flex flex-wrap items-center gap-6 text-sm">
              <div class="flex items-center gap-2">
                <span class="flex text-amber-400">
                  @for (s of [1,2,3,4,5]; track s) { <app-icon name="star" [size]="15" [filled]="true" /> }
                </span>
                <span class="font-semibold text-stone-600 dark:text-stone-300"><span class="font-black text-stone-900 dark:text-white">٤.٨</span> من ٢٬٤٠٠ تقييم</span>
              </div>
              <span class="flex items-center gap-1.5 font-semibold text-stone-600 dark:text-stone-300"><app-icon name="bike" [size]="18" /> توصيل لحد ٨ كم</span>
            </div>
          </div>

          <div class="relative">
            <div class="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
              <img src="img/mixed-grill.jpg" alt="مشاوي مشكلة على الفحم" class="h-[300px] w-full object-cover sm:h-[420px]" />
            </div>
            <div class="absolute bottom-4 right-4 rounded-2xl border border-white/15 bg-ink-900/85 px-4 py-3 text-white backdrop-blur-md">
              <p class="text-xs font-semibold text-stone-300">الأكثر طلبًا</p>
              <p class="text-sm font-black">مشاوي مشكلة · ٢٨٥ ج.م</p>
            </div>
            <div class="absolute -top-3 left-4 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-stone-800 shadow-xl dark:bg-ink-800 dark:text-white">
              <span class="grid h-6 w-6 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300"><app-icon name="check" [size]="13" [weight]="2.6" /></span>
              على الفحم طازة
            </div>
          </div>
        </div>
      </section>

      <!-- CATEGORY BAR -->
      <div class="sticky top-16 z-30 border-y border-stone-200/70 bg-[#fbf8f4]/90 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/90">
        <div class="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          @for (c of svc.categories; track c) {
            <button (click)="svc.activeCat.set(c)" class="shrink-0 rounded-full px-4 py-2 text-sm font-bold transition"
              [class]="svc.activeCat() === c ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25' : 'bg-white text-stone-600 hover:bg-stone-100 dark:bg-white/5 dark:text-stone-300 dark:hover:bg-white/10'">{{ c }}</button>
          }
        </div>
      </div>

      <!-- MENU -->
      <section id="menu" class="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-sm font-bold text-brand-600 dark:text-brand-400">المنيو</p>
            <h2 class="mt-1 text-3xl font-black tracking-tight text-stone-900 dark:text-white sm:text-4xl">{{ svc.activeCat() === 'الكل' ? 'كل اللي على الفحم' : svc.activeCat() }}</h2>
          </div>
          <p class="text-sm text-stone-500 dark:text-stone-400">الحد الأدنى للطلب ١٠٠ ج.م · التوصيل مجاني فوق ٣٥٠ ج.م</p>
        </div>

        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (item of svc.filtered(); track item.id) {
            <article class="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-warm">
              <div class="relative">
                <img [src]="item.img" [alt]="item.name" class="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                <div class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent"></div>
                @if (item.popular) {
                  <span class="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-lg">
                    <app-icon name="flame" [size]="12" [filled]="true" /> الأكثر طلبًا
                  </span>
                }
                @if (item.spicy) {
                  <span class="absolute left-3 top-3 rounded-full bg-rose-600/90 px-2.5 py-1 text-[11px] font-bold text-white">حار</span>
                }
                <span class="absolute bottom-3 right-3 rounded-xl bg-white/95 px-2.5 py-1 text-sm font-black text-stone-900 dark:bg-ink-900/90 dark:text-white">{{ item.price }} <span class="text-[11px] font-bold">ج.م</span></span>
              </div>
              <div class="p-4">
                <h3 class="font-bold text-stone-900 dark:text-white">{{ item.name }}</h3>
                <p class="mt-1 text-sm leading-relaxed text-stone-500 dark:text-stone-400">{{ item.desc }}</p>
                <div class="mt-4 flex items-center justify-between">
                  @if (item.kcal) {
                    <span class="text-xs font-semibold text-stone-400">{{ item.kcal }} كالوري</span>
                  } @else {
                    <span></span>
                  }
                  @if (svc.qtyOf(item.id) === 0) {
                    <button (click)="svc.add(item)" class="flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-600 dark:bg-white dark:text-ink-900 dark:hover:bg-brand-500 dark:hover:text-white">
                      <app-icon name="plus" [size]="16" [weight]="2.4" />
                      أضف
                    </button>
                  } @else {
                    <div class="flex items-center gap-3 rounded-xl bg-brand-50 p-1 dark:bg-brand-500/15">
                      <button (click)="svc.add(item)" class="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white transition hover:bg-brand-700"><app-icon name="plus" [size]="15" [weight]="2.4" /></button>
                      <span class="min-w-4 text-center text-sm font-black text-brand-700 dark:text-brand-300">{{ svc.qtyOf(item.id) }}</span>
                      <button (click)="svc.dec(item)" class="grid h-8 w-8 place-items-center rounded-lg border border-brand-300 bg-white text-brand-700 transition hover:bg-brand-100 dark:border-brand-500/40 dark:bg-transparent dark:text-brand-300"><app-icon name="minus" [size]="15" [weight]="2.4" /></button>
                    </div>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </section>

      <!-- WHY -->
      <section id="why" class="border-y border-stone-200/70 bg-white/60 py-14 dark:border-white/10 dark:bg-white/[0.02]">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <div class="mx-auto max-w-2xl text-center">
            <p class="text-sm font-bold text-brand-600 dark:text-brand-400">ليه زعتر</p>
            <h2 class="mt-1 text-3xl font-black tracking-tight text-stone-900 dark:text-white sm:text-4xl">أكل بيتي بمعايير مطعم</h2>
          </div>
          <div class="mt-10 grid gap-4 md:grid-cols-3">
            @for (f of features; track f.title) {
              <div class="card p-6">
                <span class="grid h-11 w-11 place-items-center rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-300"><app-icon [name]="f.icon" [size]="21" /></span>
                <h3 class="mt-4 font-bold text-stone-900 dark:text-white">{{ f.title }}</h3>
                <p class="mt-1.5 text-sm leading-relaxed text-stone-500 dark:text-stone-400">{{ f.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-l from-brand-700 via-brand-600 to-amber-500 p-8 text-center text-white sm:p-12">
          <div class="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/10"></div>
          <div class="pointer-events-none absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-white/10"></div>
          <h2 class="relative text-2xl font-black sm:text-3xl">جعان؟ الطلب بياخد دقيقتين</h2>
          <p class="relative mx-auto mt-2 max-w-lg text-sm text-white/85">اختار من المنيو، ادفع كاش عند الاستلام أو بالكارت، وهيوصلك سخن لحد باب البيت.</p>
          <a href="#menu" class="relative mt-6 inline-block rounded-xl bg-white px-6 py-3.5 text-sm font-black text-brand-700 transition hover:-translate-y-0.5">اطلب دلوقتي</a>
        </div>
      </section>
    </main>

    <footer id="contact" class="border-t border-stone-200/70 bg-white dark:border-white/10 dark:bg-ink-950">
      <div class="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div class="md:col-span-2">
          <div class="flex items-center gap-2.5">
            <span class="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-white"><app-icon name="flame" [size]="20" [filled]="true" /></span>
            <span class="text-lg font-black text-stone-900 dark:text-white">زعتر</span>
          </div>
          <p class="mt-3 max-w-sm text-sm leading-relaxed text-stone-500 dark:text-stone-400">مطعم شرقي بيقدم شاورما ومشاوي على الفحم، ومقبلات وحلويات بيتي. فرع واحد، ونهتم بالتفاصيل.</p>
          <div class="mt-4 flex items-center gap-2">
            <a href="tel:19999" class="grid h-9 w-9 place-items-center rounded-xl border border-stone-200 text-stone-500 transition hover:border-brand-300 hover:text-brand-600 dark:border-white/10 dark:text-stone-400"><app-icon name="phone" [size]="16" /></a>
            <a href="https://wa.me/201234567890" target="_blank" rel="noopener" class="grid h-9 w-9 place-items-center rounded-xl border border-stone-200 text-stone-500 transition hover:border-brand-300 hover:text-brand-600 dark:border-white/10 dark:text-stone-400"><app-icon name="whatsapp" [size]="16" /></a>
          </div>
        </div>
        <div>
          <p class="text-sm font-bold text-stone-900 dark:text-white">الفرع</p>
          <ul class="mt-3 space-y-2 text-sm text-stone-500 dark:text-stone-400">
            <li>٣١ شارع عباس العقاد، مدينة نصر</li>
            <li>القاهرة، مصر</li>
            <li dir="ltr" class="text-right">Daily · 12:00 – 02:00</li>
            <li>توصيل لحد ٨ كم</li>
          </ul>
        </div>
        <div>
          <p class="text-sm font-bold text-stone-900 dark:text-white">روابط</p>
          <ul class="mt-3 space-y-2 text-sm text-stone-500 dark:text-stone-400">
            <li><a href="#menu" class="transition hover:text-brand-600">المنيو</a></li>
            <li><a href="#why" class="transition hover:text-brand-600">ليه زعتر</a></li>
            <li><a href="#top" class="transition hover:text-brand-600">فوق</a></li>
          </ul>
        </div>
      </div>
      <div class="border-t border-stone-200/70 py-5 text-center text-xs text-stone-400 dark:border-white/10">
        © ٢٠٢٦ مطعم زعتر · موقع تجريبي (Demo)
      </div>
    </footer>

    @if (svc.count() > 0 && !svc.cartOpen()) {
      <div class="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 p-3 backdrop-blur dark:border-white/10 dark:bg-ink-950/95 sm:hidden">
        <button (click)="svc.openCart()" class="flex w-full items-center justify-between rounded-xl bg-brand-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/25">
          <span class="flex items-center gap-2"><app-icon name="cart" [size]="17" /> {{ svc.count() }} أصناف</span>
          <span>{{ svc.subtotal() }} ج.م</span>
        </button>
      </div>
    }

    <app-cart />
  `
})
export class AppComponent {
  svc = inject(RestaurantService);

  features = [
    { icon: 'flame', title: 'على الفحم مش على الكهربا', desc: 'كل حاجة بتتشوى على الفحم، وده اللي بيدي الطعم اللي مش هتلاقيه في مكان تاني.' },
    { icon: 'leaf', title: 'مكونات طازة كل يوم', desc: 'بنشتري لحمة وخضار كل صباح، ومفيش حاجة بتتحفظ من يوم ليوم.' },
    { icon: 'bike', title: 'توصيل في ٣٠ دقيقة', desc: 'شنطة حرارية تحفظ السخونة، ومنطقة تغطية لحد ٨ كم من الفرع.' }
  ];
}
