import { useState, useMemo } from 'react';
import { MapPin, Star, TrendingUp, Heart, User as UserIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShopData } from '@/src/hooks/useShopData';
import ReviewModal from '@/src/components/ReviewModal';

import PageContainer from '@/src/components/layout/PageContainer';
import PageHeader from '@/src/components/layout/PageHeader';
import { useLanguage } from '../contexts/LanguageContext';
import { Shop } from '../types/index';
import { useGlobalNotification } from '../contexts/NotificationContext';
import { TAG_DEFINITIONS } from '../constants/data';
import { translateArea } from '../utils/translateArea';

import StatCard from '../components/stats/StatCard';
import MissingReviewsList from '../components/stats/MissingReviewsList';
import TopShopsList from '../components/stats/TopShopsList';
import ShopPieChart, { ChartType } from '../components/stats/ShopPieChart';

export default function StatsPage() {
  const { language } = useLanguage();
  const { currentUser, shops, saveReview } = useShopData();

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [chartType, setChartType] = useState<ChartType>('tag');
  const { showNotification } = useGlobalNotification();

  const stats = useMemo(() => {
    const visitedShops = shops.filter(s => s.status === 'visited');
    const unreviewedVisited = visitedShops.filter(s => s.reviews.length === 0);
    const totalVisits = shops.reduce((acc, s) => acc + s.visitCount, 0);

    return {
      total: shops.length,
      visited: visitedShops.length,
      noReview: unreviewedVisited.length,
      totalVisits,
      favorites: shops.filter(s => s.isFavorite).length,
      completionRate:
        visitedShops.length > 0
          ? Math.round(((visitedShops.length - unreviewedVisited.length) / visitedShops.length) * 100)
          : 0,
    };
  }, [shops]);

  const topShops = useMemo(
    () =>
      [...shops]
        .sort((a, b) => b.visitCount - a.visitCount)
        .slice(0, 3)
        .filter(s => s.visitCount > 0),
    [shops],
  );

  const missingReviews = useMemo(
    () => shops.filter(s => s.status === 'visited' && s.reviews.length === 0),
    [shops],
  );

  const chartData = useMemo(() => {
    const data: { [key: string]: number } = {};
    shops.forEach(shop => {
      if (chartType === 'area') {
        data[shop.area] = (data[shop.area] || 0) + 1;
      } else {
        shop.tags.forEach(tag => {
          data[tag] = (data[tag] || 0) + 1;
        });
      }
    });

    const tagLabels: { [key: string]: string } = {};
    TAG_DEFINITIONS.forEach(t => {
      tagLabels[t.id] = language === 'vi' ? t.labelVi : t.labelEn;
    });

    return Object.entries(data)
      .map(([name, value]) => ({
        name: chartType === 'tag' ? tagLabels[name] || name : translateArea(name, language),
        value,
      }))
      .sort((a, b) => b.value - a.value);
  }, [shops, chartType, language]);

  return (
    <PageContainer>
      <PageHeader
        title={language === 'vi' ? 'Thống Kê' : 'Statistics'}
        subtitle={language === 'vi' ? 'Phân tích thói quen ăn uống của bạn' : 'Analyze your dining habits'}
        actions={
          currentUser ? (
            <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl border border-dusty-rose/30 shadow-pink-soft">
              {currentUser.avatar && (
                <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white shadow-sm">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.displayName}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div>
                <p className="text-[10px] font-black text-text-sub uppercase tracking-widest leading-none mb-1">
                  {language === 'vi' ? 'Người dùng' : 'User'}
                </p>
                <p className="text-sm font-bold text-text-main leading-none">{currentUser.displayName}</p>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 px-5 py-2.5 bg-dusty-rose text-white rounded-xl font-black shadow-rose-lg hover:scale-105 transition-all text-xs uppercase tracking-widest border border-white/20"
            >
              <UserIcon size={14} />
              <span>{language === 'vi' ? 'Đăng nhập' : 'Log in'}</span>
            </Link>
          )
        }
      />

      <div className="flex-1 pb-20 space-y-8 overflow-y-auto scrollbar-hide">
        {/* Khung lưới số liệu */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label={language === 'vi' ? 'Tổng số quán' : 'Total shops'}
            value={stats.total}
            icon={MapPin}
            baseColors="bg-shimmer-subtle bg-coffee-brown/[0.08] border-coffee-brown/50 shadow-sm"
            baseIconColors="bg-coffee-brown/15 text-coffee-brown"
            hoverClasses="group-hover:bg-coffee-brown group-hover:border-coffee-brown group-active:bg-coffee-brown group-active:border-coffee-brown active:shadow-inner hover:shadow-brown-lg"
            glowStyle="shadow-[inset_0_0_20px_rgba(139,69,19,0.2)]"
            path="/"
          />
          <StatCard
            label={language === 'vi' ? 'Đã trải nghiệm' : 'Visited'}
            value={stats.visited}
            icon={Star}
            baseColors="bg-shimmer-subtle bg-sage-green/[0.08] border-sage-green/50 shadow-sm"
            baseIconColors="bg-sage-green/15 text-sage-green"
            hoverClasses="group-hover:bg-sage-green group-hover:border-sage-green group-active:bg-sage-green group-active:border-sage-green active:shadow-inner hover:shadow-sage-lg"
            glowStyle="shadow-[inset_0_0_20px_rgba(127,151,120,0.2)]"
            path="/diary"
          />
          <StatCard
            label={language === 'vi' ? 'Tổng lượt đi' : 'Total visits'}
            value={stats.totalVisits}
            icon={TrendingUp}
            baseColors="bg-shimmer-subtle bg-dusty-rose/[0.08] border-dusty-rose/50 shadow-sm"
            baseIconColors="bg-dusty-rose/15 text-dusty-rose"
            hoverClasses="group-hover:bg-dusty-rose group-hover:border-dusty-rose group-active:bg-dusty-rose group-active:border-dusty-rose active:shadow-inner hover:shadow-rose-lg"
            glowStyle="shadow-[inset_0_0_20px_rgba(224,138,153,0.2)]"
            path="/diary"
          />
          <StatCard
            label={language === 'vi' ? 'Yêu thích' : 'Favorites'}
            value={stats.favorites}
            icon={Heart}
            baseColors="bg-shimmer-subtle bg-red-400/[0.08] border-red-400/50 shadow-sm"
            baseIconColors="bg-red-400/20 text-red-500"
            hoverClasses="group-hover:bg-red-500 group-hover:border-red-500 group-active:bg-red-500 group-active:border-red-500 active:shadow-inner hover:shadow-rose-lg"
            glowStyle="shadow-[inset_0_0_20px_rgba(248,113,113,0.2)]"
            path="/?filter=favorites"
          />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
          {/* TRÁI: Dữ liệu bị thiếu */}
          <MissingReviewsList
            missingReviews={missingReviews}
            language={language}
            completionRate={stats.completionRate}
            totalVisited={stats.visited}
            onReview={shop => {
              setSelectedShop(shop);
              setIsReviewModalOpen(true);
            }}
          />

          {/* PHẢI: Top 3 đánh giá và Biểu đồ */}
          <div className="space-y-10 flex flex-col">
            <TopShopsList topShops={topShops} language={language} totalVisits={stats.totalVisits} />
            <ShopPieChart
              chartData={chartData}
              chartType={chartType}
              setChartType={setChartType}
              language={language}
            />
          </div>
        </div>
      </div>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => {
          setIsReviewModalOpen(false);
          setSelectedShop(null);
        }}
        onSave={review => {
          saveReview(review);
          showNotification('Đã lưu đánh giá thành công!', 'success');
        }}
        shopName={selectedShop?.name}
        shopId={selectedShop?.id}
      />
    </PageContainer>
  );
}
