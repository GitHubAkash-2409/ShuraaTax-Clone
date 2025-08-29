'use client';
import Services from '../components/sections/Services';
import About from '../components/sections/About';
import Features from '../components/sections/Features';
import Hero from '../components/sections/Hero'
import Counter from '../components/sections/Counter'
import WhyChoose from '../components/sections/WhyChoose';
import PopularSkills from '../components/sections/PopularSkills';
import HeroCta from '../components/sections/HeroCta';
import TeamSlider from '../components/sections/TeamSlider';
import Testimonial from '../components/sections/Testimonial';
import Review from '../components/sections/Review'
import ContactForm from '../components/sections/ContactForm';

const page = () => {
  return (
    <div>
      <Hero />
      <Features />
      <About />
      <Services/>
      <Counter />
      <WhyChoose/>
      <PopularSkills />
      <HeroCta/>
      <TeamSlider/>
      <Testimonial/>
      <Review />
      <ContactForm/>
    </div>
  )
}

export default page