"use client";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-bold text-green-600">Sheeza Care Hospital</h1>
          <ul className="flex space-x-6 font-medium">
            <li><a href="#home" className="hover:text-green-600">Home</a></li>
            <li><a href="#services" className="hover:text-green-600">Services</a></li>
            <li><a href="#about" className="hover:text-green-600">About</a></li>
            <li><a href="#doctors" className="hover:text-green-600">Doctors</a></li>
            <li><a href="#contact" className="hover:text-green-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-green-600 text-white text-center py-24 px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Your Health, Our Priority</h2>
        <p className="max-w-2xl mx-auto text-lg">
          Sheeza Care Hospital is dedicated to providing world-class healthcare with compassion,
          advanced medical technology, and expert doctors.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100">
          Book Appointment
        </button>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Our Medical Services</h3>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Emergency Care</h4>
            <p className="text-gray-600">24/7 emergency department with state-of-the-art facilities and quick response teams.</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Cardiology</h4>
            <p className="text-gray-600">Comprehensive heart care including diagnostics, surgery, and rehabilitation.</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Pediatrics</h4>
            <p className="text-gray-600">Specialized healthcare for infants, children, and adolescents with expert pediatricians.</p>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="bg-gray-100 py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About Sheeza Care Hospital</h3>
          <p className="text-gray-700 leading-relaxed">
            Established in 2015, Sheeza Care Hospital has become a trusted name in healthcare.
            With over 100 doctors and 500+ staff, we aim to deliver affordable and high-quality
            medical services. Our hospital is equipped with modern technology and advanced labs
            to ensure accurate diagnosis and effective treatments for patients of all ages.
          </p>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="doctors" className="py-20 max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Meet Our Doctors</h3>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Dr. Ali Khan</h4>
            <p className="text-gray-600">Cardiologist</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Dr. Sara Ahmed</h4>
            <p className="text-gray-600">Pediatrician</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold">Dr. Hamza Farooq</h4>
            <p className="text-gray-600">Neurologist</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-green-600 text-white py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
        <p className="mb-6">Have questions or need to book an appointment? Reach out to us today.</p>
        <form className="max-w-xl mx-auto">
          <input type="text" placeholder="Your Name" className="w-full p-3 rounded mb-4 text-black"/>
          <input type="email" placeholder="Your Email" className="w-full p-3 rounded mb-4 text-black"/>
          <textarea placeholder="Your Message" rows={4} className="w-full p-3 rounded mb-4 text-black"></textarea>
          <button className="w-full bg-white text-green-600 py-3 font-semibold rounded hover:bg-gray-100">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 Sheeza Care Hospital. All rights reserved.</p>
      </footer>
    </div>
  );
}
