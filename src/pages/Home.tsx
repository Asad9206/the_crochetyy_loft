import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AchievementSection } from '../components/AchievementSection';
import { BrandIntroduction } from '../components/BrandIntroduction';
import { CategorySection } from '../components/CategorySection';
import { CustomOrderSection } from '../components/CustomOrderSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';
import { InstagramGallery } from '../components/InstagramGallery';
import { FounderSection } from '../components/FounderSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { EnquiryModal, type EnquiryRequest } from '../components/EnquiryModal';
import type { Product } from '../data/products';

export const Home: React.FC = () => {
  const [enquiry, setEnquiry] = useState<EnquiryRequest | null>(null);

  const handleEnquireProduct = (product: Product) => {
    setEnquiry({
      title: product.name,
      subtitle: product.price
        ? `${product.price}${product.priceNote ? ` ${product.priceNote}` : ''} · Made to order with love`
        : 'Enquire for price · Made to order with love',
      message: `Hi The Crochetyy Loft! ♡\nI would love to order / enquire about: ${product.name}${
        product.price ? ` (${product.price}${product.priceNote ? ` ${product.priceNote}` : ''})` : ''
      }.\nPlease share availability and customization options!`,
    });
  };

  const handleCustomOrder = () => {
    setEnquiry({
      title: 'Create Your Custom Order',
      subtitle: 'Tell us your idea, colours, or occasion — we’ll bring it to life!',
      message:
        "Hi The Crochetyy Loft! ♡\nI'd love to create a custom handmade crochet order. Here's what I have in mind:\n• Item / Idea:\n• Preferred Colours:\n• Occasion / Deadline:\nLet's discuss!",
    });
  };

  const handleChatWithUs = () => {
    setEnquiry({
      title: 'Chat With The Crochetyy Loft',
      subtitle: 'Orders, price queries & custom gifts — always happy to chat ♡',
      message:
        "Hi The Crochetyy Loft! ♡ I just visited your website and I'd love to enquire about your handmade crochet creations.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection onCustomOrder={handleCustomOrder} />
        <AchievementSection />
        <BrandIntroduction />
        <CategorySection onEnquireProduct={handleEnquireProduct} />
        <CustomOrderSection onCustomOrder={handleCustomOrder} />
        <WhyChooseUs />
        <Testimonials />
        <InstagramGallery />
        <FounderSection />
        <ContactSection onChatWithUs={handleChatWithUs} />
      </main>
      <Footer onChatWithUs={handleChatWithUs} />
      <EnquiryModal request={enquiry} onClose={() => setEnquiry(null)} />
    </div>
  );
};
