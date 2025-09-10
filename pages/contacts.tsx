import React from 'react';
import { withCommonGSP } from '@/lib/withCommonTranslations';
import { useTranslation } from 'next-i18next';
import Layout from '@/components/Layout';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import StoreYMap from '@/components/StoreYMap';

const ContactsPage: React.FC = () => {
  const { t } = useTranslation('common');
  const contactInfo = {
    phone: t('footer.phone'),
    email: t('footer.email'),
    address: t('footer.address'),
    workingHours: {
      weekdays: t('contacts.weekdays'),
      weekends: t('contacts.weekends'),
    },
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Implement contact form submission
    alert(t('contacts.messageSent'));
  };

  return (
    <Layout
      title={`${t('contacts.title')} - ${t('title')}`}
      description={t('contacts.description')}
    >
      <div className="container-custom py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-japanese-black mb-4">
            {t('contacts.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('contacts.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="card p-8">
              <h2 className="text-2xl font-semibold text-japanese-black mb-6">
                {t('contacts.subtitle')}
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-japanese-red rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-japanese-black mb-1">
                      {t('contacts.phone')}
                    </h3>
                    <p className="text-gray-600">{contactInfo.phone}</p>
                    <p className="text-sm text-gray-500">
                      {t('contacts.phoneNote')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-japanese-red rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-japanese-black mb-1">
                      {t('contacts.email')}
                    </h3>
                    <p className="text-gray-600">{contactInfo.email}</p>
                    <p className="text-sm text-gray-500">
                      {t('contacts.emailNote')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-japanese-red rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-japanese-black mb-1">
                      {t('contacts.address')}
                    </h3>
                    <p className="text-gray-600">{contactInfo.address}</p>
                    <p className="text-sm text-gray-500">
                      {t('contacts.addressNote')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-japanese-red rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-japanese-black mb-1">
                      {t('contacts.workingHoursTitle')}
                    </h3>
                    <p className="text-gray-600">
                      {contactInfo.workingHours.weekdays}
                    </p>
                    <p className="text-gray-600">
                      {contactInfo.workingHours.weekends}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="card p-8">
              <h2 className="text-2xl font-semibold text-japanese-black mb-6">
                {t('contacts.faqTitle')}
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-japanese-black mb-2">
                    {t('contacts.faq.deliveryTime.question')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {t('contacts.faq.deliveryTime.answer')}
                  </p>
                </div>

                <div>
                  <h3 className="font-medium text-japanese-black mb-2">
                    {t('contacts.faq.canReturn.question')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {t('contacts.faq.canReturn.answer')}
                  </p>
                </div>

                <div>
                  <h3 className="font-medium text-japanese-black mb-2">
                    {t('contacts.faq.originalProducts.question')}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {t('contacts.faq.originalProducts.answer')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card p-8">
            <h2 className="text-2xl font-semibold text-japanese-black mb-6">
              {t('contacts.writeToUs')}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('contacts.nameRequired')}
                  </label>
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder={t('contacts.yourNamePlaceholder')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="input-field"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('contacts.form.subject')}
                </label>
                <select className="input-field">
                  <option value="">{t('contacts.selectSubject')}</option>
                  <option value="question">
                    {t('contacts.productQuestion')}
                  </option>
                  <option value="order">{t('contacts.orderQuestion')}</option>
                  <option value="delivery">
                    {t('contacts.deliveryQuestion')}
                  </option>
                  <option value="return">
                    {t('contacts.returnQuestion')}
                  </option>
                  <option value="other">{t('contacts.otherQuestion')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('contacts.messageRequired')}
                </label>
                <textarea
                  required
                  rows={5}
                  className="input-field"
                  placeholder={t('contacts.messageDescriptionPlaceholder')}
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>{t('contacts.sendMessage')}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <div className="card p-8">
            <h2 className="text-2xl font-semibold text-japanese-black mb-6 text-center">
              {t('contacts.howToFindUs')}
            </h2>

            {/* Яндекс.Карта */}
            <div className="w-full h-96 rounded-lg overflow-hidden">
              <StoreYMap lat={40.180454} lng={44.505593} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const getStaticProps = withCommonGSP();

export default ContactsPage;
