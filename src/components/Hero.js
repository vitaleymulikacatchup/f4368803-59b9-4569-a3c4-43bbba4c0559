import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration, ease: "easeOut" }
});

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return (
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 purple-gradient rounded-full opacity-80 -translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 purple-gradient rounded-full opacity-80 translate-x-20 translate-y-20"></div>
        
        <div className="container mx-auto px-4 py-16 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-brand-purple mb-4">
              ДЛЯ ВЧИТЕЛІВ
            </h1>
            <p className="text-2xl md:text-3xl lg:text-4xl text-brand-purple mb-12">
              ЯКІ ЦІНУЮТЬ СВІЙ ЧАС
            </p>
            
            <div className="yellow-gradient rounded-3xl p-8 md:p-12 mb-12 shadow-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-purple mb-4">
                ГОТОВІ УРОКИ
              </h2>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-purple mb-4">
                ЕЛЕКТРОННІ ПІДРУЧНИКИ
              </h3>
              <p className="text-lg md:text-xl text-brand-purple">
                згідно з програмою МОН України
              </p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-2xl p-6 mb-12 max-w-5xl mx-auto">
              <div className="bg-gray-100 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="text-sm text-gray-600">WOW уроки</div>
                </div>
                
                <div className="bg-white rounded-lg p-6">
                  <div className="grid grid-cols-3 md:grid-cols-9 gap-2 mb-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((grade) => (
                      <div key={grade} className="text-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg mb-2 mx-auto flex items-center justify-center">
                          <span className="text-xs font-semibold">{grade}</span>
                        </div>
                        <span className="text-xs">{grade} клас</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-orange-100 rounded-lg p-4 text-center">
                      <div className="w-full h-24 bg-orange-200 rounded mb-2"></div>
                      <p className="text-xs font-semibold">Освітньо-електронний ресурс з Мистецтва 1 клас</p>
                      <p className="text-xs text-orange-600">240 грн.</p>
                    </div>
                    <div className="bg-red-100 rounded-lg p-4 text-center">
                      <div className="w-full h-24 bg-red-200 rounded mb-2"></div>
                      <p className="text-xs font-semibold">Освітньо-електронний ресурс з української мови та читання 1 клас</p>
                      <p className="text-xs text-red-600">240 грн.</p>
                    </div>
                    <div className="bg-purple-100 rounded-lg p-4 text-center">
                      <div className="w-full h-24 bg-purple-200 rounded mb-2"></div>
                      <p className="text-xs font-semibold">Підготовка та удосконалення вивчення логічного мислення математики</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="yellow-gradient rounded-3xl p-8 md:p-12 shadow-lg">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-purple">
                Ознайомтесь за посиланням
              </h2>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <motion.div 
      className="min-h-screen gradient-bg relative overflow-hidden"
      {...fadeUpPreset(0, 0.8)}
    >
      <div className="absolute top-0 left-0 w-32 h-32 purple-gradient rounded-full opacity-80 -translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 purple-gradient rounded-full opacity-80 translate-x-20 translate-y-20"></div>
      
      <div className="container mx-auto px-4 py-16 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-brand-purple mb-4"
            {...fadeUpPreset(0.1, 1.0)}
          >
            ДЛЯ ВЧИТЕЛІВ
          </motion.h1>
          <motion.p 
            className="text-2xl md:text-3xl lg:text-4xl text-brand-purple mb-12"
            {...fadeUpPreset(0.2, 1.0)}
          >
            ЯКІ ЦІНУЮТЬ СВІЙ ЧАС
          </motion.p>
          
          <motion.div 
            className="yellow-gradient rounded-3xl p-8 md:p-12 mb-12 shadow-lg"
            {...fadeUpPreset(0.3, 1.2)}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-purple mb-4">
              ГОТОВІ УРОКИ
            </h2>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-purple mb-4">
              ЕЛЕКТРОННІ ПІДРУЧНИКИ
            </h3>
            <p className="text-lg md:text-xl text-brand-purple">
              згідно з програмою МОН України
            </p>
          </motion.div>
          
          <motion.div 
            className="bg-white rounded-2xl shadow-2xl p-6 mb-12 max-w-5xl mx-auto"
            {...fadeUpPreset(0.4, 1.2)}
          >
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-sm text-gray-600">WOW уроки</div>
              </div>
              
              <div className="bg-white rounded-lg p-6">
                <div className="grid grid-cols-3 md:grid-cols-9 gap-2 mb-6">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((grade) => (
                    <div key={grade} className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg mb-2 mx-auto flex items-center justify-center">
                        <span className="text-xs font-semibold">{grade}</span>
                      </div>
                      <span className="text-xs">{grade} клас</span>
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-orange-100 rounded-lg p-4 text-center">
                    <div className="w-full h-24 bg-orange-200 rounded mb-2"></div>
                    <p className="text-xs font-semibold">Освітньо-електронний ресурс з Мистецтва 1 клас</p>
                    <p className="text-xs text-orange-600">240 грн.</p>
                  </div>
                  <div className="bg-red-100 rounded-lg p-4 text-center">
                    <div className="w-full h-24 bg-red-200 rounded mb-2"></div>
                    <p className="text-xs font-semibold">Освітньо-електронний ресурс з української мови та читання 1 клас</p>
                    <p className="text-xs text-red-600">240 грн.</p>
                  </div>
                  <div className="bg-purple-100 rounded-lg p-4 text-center">
                    <div className="w-full h-24 bg-purple-200 rounded mb-2"></div>
                    <p className="text-xs font-semibold">Підготовка та удосконалення вивчення логічного мислення математики</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="yellow-gradient rounded-3xl p-8 md:p-12 shadow-lg"
            {...fadeUpPreset(0.5, 1.2)}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-purple">
              Ознайомтесь за посиланням
            </h2>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;