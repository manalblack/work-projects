import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ArrowRight, ShieldCheck, Star, Calendar, MapPin, X, ArrowLeft, CheckCircle2, Info, SaudiRiyal } from 'lucide-react';
import {Link} from 'react-router-dom';
import { useState } from 'react';
import TourInfoModal from './TourInfoModal';

// Testing dark background with the client

/*

  Fetched object shape

cover_image: "https://yezaymucpmnzguaoftrc.supabase.co/storage/v1/object/public/tours_images/tourCover-1796069859089-yankari-room.png"
created_at: "2026-11-30T20:17:46.668034+00:00"
description: {ar: 'وصف اختبار 1 تعديل بسيط', en: 'test tour 1 dscription minor edit'}
duration_days: "12"
early_birds: {ngn: 300000, sar: 1000}
end_date: "2026-11-30"
family_couples: {ngn: 480000, sar: 1600}
gallery_images: (3) ['https://yezaymucpmnzguaoftrc.supabase.co/storage/v…images/tourGallery-1796069861502-yankari-room.png', 'https://yezaymucpmnzguaoftrc.supabase.co/storage/v…llery-1796069863328-rudi_nel-namibia-10183496.jpg', 'https://yezaymucpmnzguaoftrc.supabase.co/storage/v…es/tourGallery-1796069864039-red-velvet-piece.png']
id: "5f99bc88-4e17-4e3b-974a-10f7a16746df"
inclusions: (6) [{…}, {…}, {…}, {…}, {…}, {…}]
individual_room: {ngn: 450000, sar: 1400}
late_booking: {ngn: 420000, sar: 1300}
location: {ar: 'كادونا', en: 'Kaduna'}
start_date: "2026-11-18"
title: {ar: 'اختبار 1', en: 'test tour 1'}

*/



export default function Hero({ isRtl, fadeIn, staggerContainer, tour }) {

  const [isModalOpen, setIsModalOpen] = useState(false);

  console.log(tour);
  


  // Hero Featured Tour Data Object
  const heroTour = {
    title: isRtl ? 'محمية يانكاري للحياة البرية' : 'Yankari Sanctuary',
    startDate: isRtl ? '5 ديسمبر 2026' : 'DEC 5, 2026',
    endDate: isRtl ? '8 ديسمبر 2026' : 'DEC 8, 2026',
    location: isRtl ? 'ولاية باوشي ، نيجيريا' : 'Bauchi State, Nigeria',
    price: '$2,450',
    earlyPricingN: '190,000',
    latePricingN: '220,000',
    familyPricingN: '360,000',
    soloRoomN: '235,000',
    earlyPricingR: `550`,
    latePricingR: '622',
    familyPricingR: '1,020',
    soloRoomR: '665',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: isRtl 
      ? 'عِش مغامرة استثنائية في قلب الطبيعة النيجيرية مع سفاري لمشاهدة الحياة البرية، استكشاف المناظر الطبيعية، والاسترخاء في مياه Wikki Warm Spring الدافئة. رحلة تجمع بين المغامرة، الطبيعة، والاستكشاف في واحدة من أبرز الوجهات السياحية في نيجيريا.'
      : "Live an extraordinary adventure in the heart of Nigeria's natural beauty with a wildlife safari, scenic exploration, and relaxation in the warm waters of Wikki Warm Spring. A journey that blends adventure, nature, and discovery at one of Nigeria's top tourist destinations.",
    highlights: [
       isRtl ? 'ذهاب وعودة ' : 'Round trip (transportation)',
      isRtl ? 'حفلة شواء و تعارف' : 'Barbecue and get-to-know-each-other field/area',
      isRtl ? 'رحلة سفاري ' : 'Safari trip',
      isRtl ? 'زيارة متحف يانكري ' : 'Visit to the Yankari Museum',
      isRtl ? 'السباحة والاسترخاء في ينبوع ويكي الدافي' : 'Swimming and relaxing in the warm Wikki Spring',
      isRtl ? 'زيارة الكهوف الجبلية ' : 'Visit to the mountain caves',
      isRtl ? 'وجبة واحدة يومياً ' : 'One meal a day',
      isRtl ? 'غرفة مشتركة كهرباء 24 ساعة ومكيفه' : 'Shared room with 24-hour electricity and air conditioning',
      isRtl ? 'نشاطات جماعية' : 'Group activities'
    ]
  };

  

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    // <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#faf8ff] to-[#faf8ff] pt-6 pb-10 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-28">
    <section className="relative w-full overflow-hidden bg-black pt-6 pb-10 sm:pt-12 sm:pb-16 lg:pt-25 lg:pb-28">
      {/* Background Soft Glows */}
      <div className="absolute -left-24 top-0 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute right-0 top-1/4 h-[320px] w-[320px] sm:h-[480px] sm:w-[480px] rounded-full bg-[#10b981]/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:gap-10 lg:grid-cols-12">
          
          {/* Left Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-start lg:col-span-7"
          >
            {/* Catchphrase / Brand Tagline Badge */}
            <motion.div 
              variants={fadeIn} 
              className="inline-flex items-center gap-2 rounded-full bg-forestGreen border border-white/80 px-3.5 py-1.5 shadow-sm max-w-full"
            >
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
              </span>
              <span className="text-[11px] sm:text-[12px] font-bold text-white tracking-wide leading-tight truncate sm:whitespace-normal">
                {isRtl 
                  ? 'تروفيستا: حيث تلتقي الرحلات الاستثنائية بالمناسبات الفاخرة' 
                  : 'Troviesta: Where Extraordinary Escapes Meet Unforgettable Events'}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              variants={fadeIn} 
              className="mt-4 sm:mt-6 text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gold tracking-tight leading-[1.15] sm:leading-[1.1]"
            >
              {isRtl ? (
                <>وجهات استثنائية<br />فعاليات لا تنسى.</>
              ) : (
                <>Extraordinary Escapes.<br />Unforgettable events.</>
              )}
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={fadeIn} 
              className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base lg:text-lg text-white leading-relaxed"
            >
              {isRtl 
                ? '.ريادة في جولات السفر والسياحة، والملتقيات السيادية، والفعاليات الرائعة وإدارتها' 
                : 'Pioneering travel and tourism tours, sovereign retreats, and amazing events and event management'}
            </motion.p>

            {/* Responsive Search & Call to Action Bar */}
            <motion.div 
              variants={fadeIn} 
              className="mt-6 sm:mt-8 w-full max-w-xl rounded-2xl bg-white p-2 sm:p-2.5 shadow-lg border border-white flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
            >
              <div className="flex items-center gap-2.5 px-3 py-2 w-full">
                <Compass className="w-5 h-5 text-gold shrink-0" />
                <input 
                  type="text"
                  placeholder={isRtl ? 'أدخل الوجهة أو نوع الفعالية...' : 'Where to next or event type?'}
                  className="w-full bg-transparent text-sm text-forestGreen placeholder:text-neutral-400 focus:outline-none font-medium"
                />
              </div>

              <Link 
                to='/tours-and-services'
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }} 
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-forestGreen px-5 py-3 text-sm text-white font-semibold shadow-md hover:bg-white hover:text-forestGreen border border-forestGreen transition-all text-center"
              >
                <span>{isRtl ? 'استكشف الآن' : 'Explore Now'}</span>
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </Link>
            </motion.div>

            {/* Responsive Trust Indicators */}
            <motion.div variants={fadeIn} className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-semibold text-neutral-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                {isRtl ? 'نسبة الرضا %100' : '100% Satisfaction rate'}
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-gold fill-current shrink-0" />
                {isRtl ? 'رحلات مخصصة' : 'Curated Journeys'}
              </span>
            </motion.div>
          </motion.div>

          {/* Right Hero Image Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="relative lg:col-span-5 mt-2 lg:mt-0"
          >
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative z-10 overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl lg:shadow-2xl border-2 sm:border-4 border-white">
                <img 
                  src={tour.cover_image} 
                  alt="Troviesta luxury destination" 
                  className="h-[480px] lg:h-[420px] w-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent" />
                
                <div className="absolute flex flex-col gap-2 bg- bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5">
                  <div className="rounded-xl bg-gold/10 p-3 sm:p-3.5 backdrop-blur-md shadow-md border border-gold/60">
                    <p className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-wider">
                      {isRtl ? 'وجهة مميزة' : 'Featured Sanctuary'}
                    </p>
                    {/* TODO: ask the client what to add here */}
                    <p className="font-bold text-neutral-950 text-sm sm:text-base mt-0.5">
                      {isRtl ? tour.title['ar'] : tour.title['en']}
                    </p>
                      <div className='flex flex-row gap-3 rounded-lg bg- mt-3'>
                        {/* <button className='bg-white text-forestGreen font-semibold py-0.5 px-4 rounded-xl shadow-md border border-forestGreen hover:bg-forestGreen hover:text-white active:scale-85 transition-all duration-300 ease-in-out'>
                          {isRtl ? 'سعر الرحلة' : 'Tour price'}
                        </button> */}
                        <button onClick={() => setIsModalOpen(true)}
                         className='bg-forestGreen text-white font-semibold py-0.5 px-4 rounded-full shadow-md border border-forestGreen hover:bg-white hover:text-forestGreen active:scale-85 transition-all duration-300 ease-in-out'>
                          {isRtl ? 'تفاصيل الرحلة' : 'Tour Description'}
                        </button>
                      </div>
                  </div>
                  {/* <div className='bg-white rounded-lg p-2'>
                    <button className='bg-forestGreen text-white py-0.5 px-4 rounded-full shadow-md'>
                      {isRtl ? 'سعر الرحلة' : 'Tour price'}
                    </button>
                  </div> */}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Models and stuff */}
      {isModalOpen && (
        <TourInfoModal 
          isRtl={isRtl}
          heroTour={heroTour}
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          tour={tour}
        />
      )}

    </section>
  );
}