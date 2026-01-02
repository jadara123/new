
import React, { useState } from 'react';
import { ViewState, Beverage, OrderItem, PaymentMethod, DrinkSize, FeedbackEntry } from './types';
import { MENU_ITEMS, SIZE_MODIFIERS, CREAM_PRICE } from './constants';
import { feedbackService } from './api';
import WelcomeScreen from './components/WelcomeScreen';
import MenuScreen from './components/MenuScreen';
import CustomizeScreen from './components/CustomizeScreen';
import CheckoutScreen from './components/CheckoutScreen';
import PreparationScreen from './components/PreparationScreen';
import FeedbackScreen from './components/FeedbackScreen';
import FinalScreen from './components/FinalScreen';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('welcome');
  const [selectedDrink, setSelectedDrink] = useState<Beverage | null>(null);
  const [currentOrder, setCurrentOrder] = useState<OrderItem | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.VISA);
  const [windowNumber, setWindowNumber] = useState(1);
  const [isSending, setIsSending] = useState(false);

  const startOrder = () => {
    setWindowNumber(Math.floor(Math.random() * 3) + 1);
    setView('menu');
  };
  
  const handleSelectDrink = (drink: Beverage) => {
    setSelectedDrink(drink);
    setView('customize');
  };

  const handleConfirmCustomization = (size: DrinkSize, hasCream: boolean) => {
    if (!selectedDrink) return;
    const totalPrice = selectedDrink.price + SIZE_MODIFIERS[size] + (hasCream ? CREAM_PRICE : 0);
    setCurrentOrder({ drink: selectedDrink, size, hasCream, totalPrice });
    setView('checkout');
  };

  const handleProcessPayment = (method: PaymentMethod) => {
    setPaymentMethod(method);
    setView('preparing');
    setTimeout(() => {
      setView('feedback');
    }, 6000);
  };

  const handleFeedback = async (rating: number, comment: string) => {
    setIsSending(true);
    const newEntry: FeedbackEntry = {
      id: Date.now().toString(),
      rating,
      comment: comment.trim() || "تجربة ممتازة!",
      date: new Date().toLocaleString('ar-JO')
    };

    await feedbackService.sendEmail(newEntry);
    setIsSending(false);
    setView('finished');
  };

  const resetApp = () => {
    setSelectedDrink(null);
    setCurrentOrder(null);
    setPaymentMethod(PaymentMethod.VISA);
    setView('welcome');
  };

  return (
    <div className="h-screen bg-[#1a120b] flex flex-col max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-[#3e2723]">
      <header className="shrink-0 bg-[#2D1E17] p-4 text-center shadow-lg z-20 border-b border-[#3e2723]">
        <h1 className="text-xl font-bold tracking-widest text-[#d7ccc8]">Jadara Coffee</h1>
        <p className="text-[9px] text-[#c5a059] uppercase tracking-[0.2em] font-light">إدارة الخدمة الذاتية</p>
      </header>

      <main className="flex-1 relative overflow-y-auto overflow-x-hidden">
        {view === 'welcome' && <WelcomeScreen onStart={startOrder} />}
        <div className="pb-32"> 
          {view === 'menu' && <MenuScreen items={MENU_ITEMS} onSelect={handleSelectDrink} />}
          {view === 'customize' && selectedDrink && (
            <CustomizeScreen drink={selectedDrink} onBack={() => setView('menu')} onConfirm={handleConfirmCustomization} />
          )}
          {view === 'checkout' && currentOrder && (
            <CheckoutScreen order={currentOrder} paymentMethod={paymentMethod} onMethodChange={setPaymentMethod} onConfirm={() => handleProcessPayment(paymentMethod)} onBack={() => setView('customize')} />
          )}
          {view === 'preparing' && currentOrder && <PreparationScreen order={currentOrder} />}
          {view === 'feedback' && <FeedbackScreen onFinish={handleFeedback} isSubmitting={isSending} />}
          {view === 'finished' && <FinalScreen windowNumber={windowNumber} onReset={resetApp} />}
        </div>
      </main>

      {['menu', 'customize', 'checkout'].includes(view) && (
        <footer className="shrink-0 bg-[#2D1E17] border-t border-[#3e2723] p-4 flex justify-between items-center shadow-[0_-8px_25px_rgba(0,0,0,0.6)] z-30">
          <div className="text-right">
            <p className="text-[10px] text-[#a1887f] uppercase">Total / الإجمالي</p>
            <p className="text-xl font-bold text-[#c5a059]">
              {currentOrder ? currentOrder.totalPrice.toFixed(2) : selectedDrink?.price.toFixed(2) || '0.00'} <span className="text-xs">د.أ</span>
            </p>
          </div>
          <button onClick={resetApp} className="bg-[#3e2723] text-[#a1887f] px-4 py-2 rounded-lg text-xs hover:text-white transition-colors">إلغاء</button>
        </footer>
      )}
    </div>
  );
};

export default App;
