import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RestaurantService } from './restaurant.service';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule, IconComponent],
  template: `
    @if (svc.cartOpen()) {
      <div class="fixed inset-0 z-50 flex justify-start bg-black/60 backdrop-blur-sm" (click)="svc.closeCart()">
        <aside class="fade-in flex h-full w-full max-w-md flex-col border-l border-stone-200 bg-[#fbf8f4] dark:border-white/10 dark:bg-ink-950" (click)="$event.stopPropagation()">
          <div class="flex items-center justify-between border-b border-stone-200/80 px-5 py-4 dark:border-white/10">
            <div>
              <p class="text-xs font-bold text-brand-600 dark:text-brand-400">زعتر</p>
              <h3 class="text-lg font-black text-stone-900 dark:text-white">
                @switch (svc.stage()) {
                  @case ('cart') { سلة الطلبات }
                  @case ('checkout') { بيانات الطلب }
                  @default { تم الطلب }
                }
              </h3>
            </div>
            <button (click)="svc.closeCart()" class="rounded-full p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/10 dark:hover:text-white" aria-label="إغلاق">
              <app-icon name="close" [size]="18" />
            </button>
          </div>

          <div class="flex-1 overflow-y-auto px-5 py-4">
            @if (svc.stage() === 'cart') {
              @if (svc.cart().length === 0) {
                <div class="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <span class="grid h-16 w-16 place-items-center rounded-full bg-stone-100 text-stone-400 dark:bg-white/5"><app-icon name="cart" [size]="28" /></span>
                  <p class="font-bold text-stone-800 dark:text-white">السلة فاضية</p>
                  <p class="max-w-xs text-sm text-stone-500 dark:text-stone-400">اختار من المنيو اللي يعجبك، وهيظهر هنا على طول.</p>
                  <button (click)="svc.closeCart()" class="mt-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white">شوف المنيو</button>
                </div>
              } @else {
                <div class="space-y-3">
                  @for (line of svc.cart(); track line.item.id) {
                    <div class="flex gap-3 rounded-2xl border border-stone-200/80 bg-white p-2.5 dark:border-white/10 dark:bg-ink-900">
                      <img [src]="line.item.img" [alt]="line.item.name" class="h-16 w-16 rounded-xl object-cover" />
                      <div class="min-w-0 flex-1">
                        <div class="flex items-start justify-between gap-2">
                          <p class="truncate text-sm font-bold text-stone-900 dark:text-white">{{ line.item.name }}</p>
                          <button (click)="svc.remove(line.item)" class="text-stone-300 transition hover:text-rose-500" aria-label="حذف"><app-icon name="trash" [size]="15" /></button>
                        </div>
                        <p class="text-xs text-stone-400">{{ line.item.price }} ج.م للصنف</p>
                        <div class="mt-2 flex items-center justify-between">
                          <div class="flex items-center gap-2">
                            <button (click)="svc.dec(line.item)" class="grid h-7 w-7 place-items-center rounded-lg border border-stone-200 text-stone-600 dark:border-white/10 dark:text-stone-300"><app-icon name="minus" [size]="13" [weight]="2.4" /></button>
                            <span class="min-w-4 text-center text-sm font-black text-stone-900 dark:text-white">{{ line.qty }}</span>
                            <button (click)="svc.add(line.item)" class="grid h-7 w-7 place-items-center rounded-lg bg-brand-600 text-white"><app-icon name="plus" [size]="13" [weight]="2.4" /></button>
                          </div>
                          <span class="text-sm font-black text-brand-600 dark:text-brand-400">{{ line.qty * line.item.price }} ج.م</span>
                        </div>
                      </div>
                    </div>
                  }
                </div>
                @if (svc.subtotal() < 100) {
                  <p class="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">الحد الأدنى للطلب ١٠٠ ج.م — ناقصك {{ 100 - svc.subtotal() }} ج.م</p>
                }
              }
            }

            @if (svc.stage() === 'checkout') {
              <div class="space-y-4">
                <div class="grid grid-cols-2 gap-2 rounded-2xl bg-stone-100 p-1 dark:bg-white/5">
                  <button (click)="svc.orderType.set('delivery')" class="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition"
                    [class]="svc.orderType() === 'delivery' ? 'bg-white text-stone-900 shadow dark:bg-ink-800 dark:text-white' : 'text-stone-500 dark:text-stone-400'">
                    <app-icon name="bike" [size]="16" /> توصيل
                  </button>
                  <button (click)="svc.orderType.set('pickup')" class="flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition"
                    [class]="svc.orderType() === 'pickup' ? 'bg-white text-stone-900 shadow dark:bg-ink-800 dark:text-white' : 'text-stone-500 dark:text-stone-400'">
                    <app-icon name="bag" [size]="16" /> استلام
                  </button>
                </div>

                <div>
                  <label class="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-200">الاسم</label>
                  <input [ngModel]="svc.customerName()" (ngModelChange)="svc.customerName.set($event)" type="text" placeholder="اسمك إيه؟"
                    class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-stone-500" />
                </div>
                <div>
                  <label class="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-200">الموبايل</label>
                  <input [ngModel]="svc.customerPhone()" (ngModelChange)="svc.customerPhone.set($event)" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx" dir="ltr"
                    class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-left text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-stone-500" />
                  @if (svc.customerPhone().length > 0 && !phoneValid()) {
                    <p class="mt-1.5 text-xs text-rose-500">رقم غير صحيح — لازم ١١ رقم ويبدأ بـ 01</p>
                  }
                </div>
                @if (svc.orderType() === 'delivery') {
                  <div>
                    <label class="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-200">العنوان</label>
                    <textarea [ngModel]="svc.address()" (ngModelChange)="svc.address.set($event)" rows="2" placeholder="الشارع، رقم العمارة، الدور، علامة مميزة"
                      class="w-full resize-none rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-stone-500"></textarea>
                  </div>
                }
                <div>
                  <label class="mb-1.5 block text-sm font-semibold text-stone-700 dark:text-stone-200">ملاحظات <span class="font-normal text-stone-400">(اختياري)</span></label>
                  <input [ngModel]="svc.notes()" (ngModelChange)="svc.notes.set($event)" type="text" placeholder="مثال: من غير بصل، صوص زيادة"
                    class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-stone-500" />
                </div>
                <div class="rounded-2xl bg-stone-100 p-4 text-sm dark:bg-white/5">
                  <div class="flex items-center justify-between py-1"><span class="text-stone-500 dark:text-stone-400">طريقة الدفع</span><span class="font-bold text-stone-800 dark:text-stone-100">كاش عند الاستلام</span></div>
                  <div class="flex items-center justify-between py-1"><span class="text-stone-500 dark:text-stone-400">وقت التجهيز</span><span class="font-bold text-stone-800 dark:text-stone-100">{{ svc.orderType() === 'delivery' ? '٣٥–٤٥ دقيقة' : '٢٠ دقيقة' }}</span></div>
                </div>
              </div>
            }

            @if (svc.stage() === 'done' && svc.placedOrder(); as o) {
              <div class="py-2 text-center">
                <div class="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <app-icon name="check" [size]="30" [weight]="2.4" />
                </div>
                <h4 class="text-xl font-black text-stone-900 dark:text-white">وصلك الطلب</h4>
                <p class="mt-1 text-sm text-stone-500 dark:text-stone-400">رقم الطلب <span class="font-mono font-black text-brand-600 dark:text-brand-400">{{ o.code }}</span> · {{ o.type === 'delivery' ? 'توصيل' : 'استلام' }} · {{ o.eta }}</p>

                <div class="mt-5 rounded-2xl border border-stone-200/80 bg-white p-4 text-right dark:border-white/10 dark:bg-ink-900">
                  <div class="flex items-center justify-between">
                    <span class="text-xs text-stone-500 dark:text-stone-400">الحالة</span>
                    <span class="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-600 dark:bg-amber-500/10 dark:text-amber-300">قيد التحضير</span>
                  </div>
                  <div class="mt-4 space-y-3">
                    @for (s of trackSteps; track s; let i = $index) {
                      <div class="flex items-center gap-3">
                        <span class="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-black"
                          [class]="i === 0 ? 'bg-emerald-500 text-white' : i === 1 ? 'bg-brand-600 text-white' : 'bg-stone-100 text-stone-400 dark:bg-white/10 dark:text-stone-500'">{{ i + 1 }}</span>
                        <span class="text-sm" [class]="i <= 1 ? 'font-bold text-stone-800 dark:text-stone-100' : 'text-stone-400'">{{ s }}</span>
                      </div>
                    }
                  </div>
                </div>

                <div class="mt-4 space-y-1.5 rounded-2xl bg-stone-100 p-4 text-right text-sm dark:bg-white/5">
                  @for (l of o.lines; track l.item.id) {
                    <div class="flex items-center justify-between"><span class="text-stone-500 dark:text-stone-400">{{ l.qty }} × {{ l.item.name }}</span><span class="font-semibold text-stone-800 dark:text-stone-100">{{ l.qty * l.item.price }} ج.م</span></div>
                  }
                  <div class="mt-2 flex items-center justify-between border-t border-stone-200 pt-2 dark:border-white/10"><span class="font-bold text-stone-800 dark:text-stone-100">الإجمالي</span><span class="font-black text-brand-600 dark:text-brand-400">{{ o.total }} ج.م</span></div>
                </div>
              </div>
            }
          </div>

          <div class="border-t border-stone-200/80 px-5 py-4 dark:border-white/10">
            @if (svc.stage() === 'cart') {
              @if (svc.cart().length > 0) {
                <div class="mb-3 space-y-1.5 text-sm">
                  <div class="flex items-center justify-between"><span class="text-stone-500 dark:text-stone-400">المجموع</span><span class="font-semibold text-stone-800 dark:text-stone-100">{{ svc.subtotal() }} ج.م</span></div>
                  <div class="flex items-center justify-between"><span class="text-stone-500 dark:text-stone-400">التوصيل</span><span class="font-semibold text-stone-800 dark:text-stone-100">{{ svc.deliveryFee() === 0 ? 'مجاني' : svc.deliveryFee() + ' ج.م' }}</span></div>
                  <div class="flex items-center justify-between border-t border-stone-200 pt-2 dark:border-white/10"><span class="font-bold text-stone-900 dark:text-white">الإجمالي</span><span class="text-lg font-black text-brand-600 dark:text-brand-400">{{ svc.total() }} ج.م</span></div>
                </div>
                <button (click)="svc.stage.set('checkout')" [disabled]="svc.subtotal() < 100"
                  class="w-full rounded-xl bg-brand-600 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400 dark:disabled:bg-white/10">
                  متابعة الطلب
                </button>
              }
            } @else if (svc.stage() === 'checkout') {
              <div class="mb-3 flex items-center justify-between"><span class="font-bold text-stone-900 dark:text-white">الإجمالي</span><span class="text-lg font-black text-brand-600 dark:text-brand-400">{{ svc.total() }} ج.م</span></div>
              <div class="flex items-center gap-2">
                <button (click)="svc.stage.set('cart')" class="rounded-xl border border-stone-200 px-4 py-3 text-sm font-bold text-stone-600 dark:border-white/10 dark:text-stone-300">رجوع</button>
                <button (click)="svc.placeOrder()" [disabled]="!svc.canOrder()"
                  class="flex-1 rounded-xl bg-brand-600 py-3 text-sm font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400 dark:disabled:bg-white/10">تأكيد الطلب</button>
              </div>
            } @else {
              <button (click)="svc.newOrder()" class="w-full rounded-xl bg-brand-600 py-3 text-sm font-bold text-white transition hover:bg-brand-700">طلب جديد</button>
            }
          </div>
        </aside>
      </div>
    }
  `
})
export class CartComponent {
  svc = inject(RestaurantService);
  trackSteps = ['تم استلام الطلب', 'قيد التحضير على الفحم', 'خرج مع الدليفري'];

  phoneValid(): boolean {
    return /^01\d{9}$/.test(this.svc.customerPhone().replace(/[\s-]/g, ''));
  }
}
