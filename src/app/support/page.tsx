export default function Support() {
  const faqs = [
    {
      question: 'How do I track my order?',
      answer: 'You can track your order by logging into your account and visiting the "Orders" section, or by using the order tracking feature on our website.',
    },
    {
      question: 'What is your return policy?',
      answer: 'We accept returns within 30 days of delivery for unused items in original condition. Please contact our support team to initiate a return.',
    },
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 3-5 business days within Pakistan. Express shipping is available for 1-2 business days.',
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Currently, we only ship within Pakistan. International shipping will be available soon.',
    },
    {
      question: 'How do I change my order?',
      answer: 'Orders can be modified within 2 hours of placement. Please contact our support team immediately.',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Customer Support</h1>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold mb-2">Email Support</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Get help via email</p>
            <a href="mailto:support@wolfweft.com" className="text-blue-600 hover:underline">
              support@wolfweft.com
            </a>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Chat with us on WhatsApp</p>
            <a href="https://wa.me/921234567890" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              +92 123 456 7890
            </a>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold mb-2">Contact Form</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Send us a message</p>
            <a href="/contact" className="text-blue-600 hover:underline">
              Contact Us
            </a>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Support */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Need More Help?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Contact Support
            </a>
            <a
              href="https://wa.me/921234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            >
              WhatsApp Chat
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}