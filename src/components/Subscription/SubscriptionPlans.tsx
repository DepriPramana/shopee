import React, { useState } from 'react';
import { Subscription } from '../../types';
import { Check, Crown, Zap, Rocket, CreditCard } from 'lucide-react';

interface SubscriptionPlansProps {
  currentSubscription: Subscription;
  onUpgrade: (plan: 'lite' | 'intermediate' | 'advanced') => void;
  isDarkMode?: boolean;
}

const SubscriptionPlans: React.FC<SubscriptionPlansProps> = ({ currentSubscription, onUpgrade, isDarkMode = false }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      id: 'lite',
      name: 'Lite',
      icon: Zap,
      description: 'Perfect untuk seller pemula',
      monthlyPrice: 0,
      yearlyPrice: 0,
      productsLimit: 10,
      features: [
        'Analisis 10 produk per hari',
        'Dashboard dasar',
        'Email support',
        'Export data CSV',
        'Notifikasi email'
      ],
      limitations: [
        'Tidak ada AI insights lanjutan',
        'Tidak ada team collaboration',
        'Support terbatas'
      ],
      popular: false,
      color: 'gray'
    },
    {
      id: 'intermediate',
      name: 'Intermediate',
      icon: Crown,
      description: 'Untuk seller yang berkembang',
      monthlyPrice: 299000,
      yearlyPrice: 2990000,
      productsLimit: 50,
      features: [
        'Analisis 50 produk per hari',
        'AI insights lanjutan',
        'Team collaboration (5 anggota)',
        'Priority support',
        'Advanced dashboard',
        'Forecasting & simulasi',
        'Custom reports',
        'Telegram notifications'
      ],
      limitations: [
        'API access terbatas'
      ],
      popular: true,
      color: 'orange'
    },
    {
      id: 'advanced',
      name: 'Advanced',
      icon: Rocket,
      description: 'Untuk seller profesional',
      monthlyPrice: 599000,
      yearlyPrice: 5990000,
      productsLimit: 100,
      features: [
        'Analisis 100 produk per hari',
        'Full AI analysis dengan GPT-5',
        'Unlimited team members',
        '24/7 priority support',
        'White-label dashboard',
        'Advanced forecasting',
        'Custom integrations',
        'API access penuh',
        'Dedicated account manager'
      ],
      limitations: [],
      popular: false,
      color: 'purple'
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const getColorClasses = (color: string, variant: 'border' | 'bg' | 'text' | 'button') => {
    const colors = {
      gray: {
        border: 'border-gray-200',
        bg: 'bg-gray-50',
        text: 'text-gray-600',
        button: 'bg-gray-600 hover:bg-gray-700'
      },
      orange: {
        border: 'border-orange-200',
        bg: 'bg-orange-50',
        text: 'text-orange-600',
        button: 'bg-orange-600 hover:bg-orange-700'
      },
      purple: {
        border: 'border-purple-200',
        bg: 'bg-purple-50',
        text: 'text-purple-600',
        button: 'bg-purple-600 hover:bg-purple-700'
      }
    };
    return colors[color as keyof typeof colors][variant];
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Pilih Paket yang Tepat</h2>
        <p className={`mt-4 text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Upgrade untuk mendapatkan fitur AI yang lebih powerful dan analisis mendalam
        </p>
      </div>

      {/* Current Subscription Status */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-6 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-blue-900/20 to-indigo-900/20 border-blue-700/50' 
          : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-blue-300' : 'text-blue-900'}`}>
              Paket Saat Ini: {currentSubscription.plan.charAt(0).toUpperCase() + currentSubscription.plan.slice(1)}
            </h3>
            <p className={isDarkMode ? 'text-blue-200' : 'text-blue-700'}>
              {currentSubscription.productsAnalyzed} dari {currentSubscription.productsLimit} produk dianalisis bulan ini
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              Berlaku hingga: {currentSubscription.currentPeriodEnd.toLocaleDateString('id-ID')}
            </p>
          </div>
          <div className="text-right">
            <div className="w-24 h-24 relative">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="2"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeDasharray={`${(currentSubscription.productsAnalyzed / currentSubscription.productsLimit) * 100}, 100`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-sm font-semibold ${isDarkMode ? 'text-blue-300' : 'text-blue-900'}`}>
                  {Math.round((currentSubscription.productsAnalyzed / currentSubscription.productsLimit) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className={`p-1 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              billingCycle === 'monthly'
                ? isDarkMode 
                  ? 'bg-gray-700 text-white shadow-sm' 
                  : 'bg-white text-gray-900 shadow-sm'
                : isDarkMode
                  ? 'text-gray-400 hover:text-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Bulanan
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              billingCycle === 'yearly'
                ? isDarkMode 
                  ? 'bg-gray-700 text-white shadow-sm' 
                  : 'bg-white text-gray-900 shadow-sm'
                : isDarkMode
                  ? 'text-gray-400 hover:text-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Tahunan
            <span className="ml-1 text-xs bg-green-100 text-green-800 px-1.5 py-0.5 rounded">
              Hemat 17%
            </span>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
          const isCurrentPlan = currentSubscription.plan === plan.id;
          
          return (
            <div
              key={plan.id}
              className={`relative backdrop-blur-sm rounded-2xl shadow-lg border-2 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                plan.popular 
                  ? isDarkMode 
                    ? 'border-primary-500 bg-gray-800/80' 
                    : 'border-primary-500 bg-white/80'
                  : isDarkMode
                    ? `bg-gray-800/80 ${getColorClasses(plan.color, 'border')}`
                    : `bg-white/80 ${getColorClasses(plan.color, 'border')}`
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Paling Populer
                  </span>
                </div>
              )}

              <div className="p-8">
                <div className="flex items-center justify-center mb-4">
                  <div className={`w-16 h-16 rounded-full ${getColorClasses(plan.color, 'bg')} flex items-center justify-center`}>
                    <Icon className={`w-8 h-8 ${getColorClasses(plan.color, 'text')}`} />
                  </div>
                </div>

                <div className="text-center mb-6">
                  <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                  <p className={`mt-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{plan.description}</p>
                  
                  <div className="mt-4">
                    {price === 0 ? (
                      <span className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Gratis</span>
                    ) : (
                      <div>
                        <span className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {formatPrice(price)}
                        </span>
                        <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                          /{billingCycle === 'monthly' ? 'bulan' : 'tahun'}
                        </span>
                        {billingCycle === 'yearly' && (
                          <div className="text-sm text-green-600 font-medium">
                            Hemat {formatPrice(plan.monthlyPrice * 12 - plan.yearlyPrice)}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className={`mt-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {plan.productsLimit} produk per hari
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className={`font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Fitur Utama:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.limitations.length > 0 && (
                    <div>
                      <h4 className={`font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Keterbatasan:</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, index) => (
                          <li key={index} className="flex items-start">
                            <span className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>×</span>
                            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onUpgrade(plan.id as any)}
                  disabled={isCurrentPlan}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    isCurrentPlan
                      ? isDarkMode 
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                        : 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : `text-white ${getColorClasses(plan.color, 'button')}`
                  }`}
                >
                  {isCurrentPlan ? (
                    'Paket Saat Ini'
                  ) : (
                    <div className="flex items-center justify-center">
                      <CreditCard className="w-4 h-4 mr-2" />
                      {price === 0 ? 'Mulai Gratis' : 'Upgrade Sekarang'}
                    </div>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-8 ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        <h3 className={`text-xl font-bold mb-6 text-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Pertanyaan Umum</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Apakah bisa upgrade/downgrade kapan saja?</h4>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Ya, Anda bisa mengubah paket kapan saja. Perubahan akan berlaku pada periode billing berikutnya.
            </p>
          </div>
          
          <div>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Bagaimana cara pembayaran?</h4>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Kami menerima transfer bank, e-wallet (GoPay, OVO, DANA), dan kartu kredit.
            </p>
          </div>
          
          <div>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Apakah ada trial period?</h4>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Paket Lite gratis selamanya. Paket berbayar memiliki garansi 30 hari uang kembali.
            </p>
          </div>
          
          <div>
            <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Bagaimana jika melebihi limit produk?</h4>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Data tetap bisa diupload, tapi AI analysis akan dihentikan sampai periode berikutnya.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;