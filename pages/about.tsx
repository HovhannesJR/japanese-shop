import React from 'react';
import { withCommonGSP } from '@/lib/withCommonTranslations';
import { useTranslation } from 'next-i18next';
import Layout from '@/components/Layout';
import { Award, Users, Globe, Heart, Star, Shield, Truck, Headphones } from 'lucide-react';
import Image from 'next/image';

const AboutPage: React.FC = () => {
  const { t } = useTranslation('common');
  const stats = [
    { number: '10,000+', label: t('about.stats.clients') },
    { number: '5,000+', label: t('about.stats.products') },
    { number: '50+', label: t('about.stats.brands') },
    { number: '99%', label: t('about.stats.reviews') },
  ];

  const values = [
    {
      icon: <Shield size={32} />,
      title: t('about.quality'),
      description: t('about.qualityText'),
    },
    {
      icon: <Heart size={32} />,
      title: t('about.customerCare'),
      description: t('about.customerCareText'),
    },
    {
      icon: <Globe size={32} />,
      title: t('about.japaneseCulture'),
      description: t('about.japaneseCultureText'),
    },
    {
      icon: <Award size={32} />,
      title: t('about.innovation'),
      description: t('about.innovationText'),
    },
  ];

  const team = [
    {
      name: t('about.teamMembers.anna.name'),
      position: t('about.teamMembers.anna.position'),
      image: '/images/team/anna.jpg',
      description: t('about.teamMembers.anna.description'),
    },
    {
      name: t('about.teamMembers.mikhail.name'),
      position: t('about.teamMembers.mikhail.position'),
      image: '/images/team/mikhail.jpg',
      description: t('about.teamMembers.mikhail.description'),
    },
    {
      name: t('about.teamMembers.elena.name'),
      position: t('about.teamMembers.elena.position'),
      image: '/images/team/elena.jpg',
      description: t('about.teamMembers.elena.description'),
    },
  ];

  return (
    <Layout
      title={t('about.aboutPageMetaTitle')}
      description={t('about.aboutPageMetaDescription')}
    >
      <div className="container-custom py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-6xl font-bold text-japanese-black mb-6">
            {t('about.aboutPageTitle')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('about.aboutPageDescription')}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-japanese-red mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-japanese-black mb-6">{t('about.ourStory')}</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                {t('about.storyParagraph1')}
              </p>
              <p>
                {t('about.storyParagraph2')}
              </p>
              <p>
                {t('about.storyParagraph3')}
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square relative">
              <Image
                src="/images/about/japanese-culture.jpg"
                alt={t('about.japaneseCultureAlt')}
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-japanese-black text-center mb-12">
            {t('about.values')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card p-8 text-center">
                <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-japanese-black mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-japanese-black text-center mb-12">
            {t('about.ourTeam')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-32 h-32 relative mx-auto mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-semibold text-japanese-black mb-2">
                  {member.name}
                </h3>
                <p className="text-japanese-red font-medium mb-4">
                  {member.position}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12 mb-16">
          <h2 className="text-3xl font-bold text-japanese-black text-center mb-12">
            {t('about.whyChooseUs')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-japanese-black mb-2">{t('about.originalProducts')}</h3>
              <p className="text-sm text-gray-600">{t('about.originalProductsDesc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-japanese-black mb-2">{t('about.fastDelivery')}</h3>
              <p className="text-sm text-gray-600">{t('about.fastDeliveryDesc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-japanese-black mb-2">{t('about.support247')}</h3>
              <p className="text-sm text-gray-600">{t('about.support247Desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-japanese-red rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-white" size={32} />
              </div>
              <h3 className="font-semibold text-japanese-black mb-2">{t('about.highRating')}</h3>
              <p className="text-sm text-gray-600">{t('about.highRatingDesc')}</p>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-japanese-black mb-6">
            {t('about.ourMission')}
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {t('about.missionDescription')}
          </p>
        </div>
      </div>
    </Layout>
  );
};

export const getStaticProps = withCommonGSP();

export default AboutPage;
