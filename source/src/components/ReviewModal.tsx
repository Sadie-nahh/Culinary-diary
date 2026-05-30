import React, { useState } from 'react';
import { Star, Camera, X, Search, MapPin, Plus } from 'lucide-react';
import Modal from './Modal';
import Input from './ui/Input';
import Textarea from './ui/Textarea';
import Button from './ui/Button';
import FormLabel from './ui/FormLabel';
import FieldError from './ui/FieldError';
import { useLanguage } from '../contexts/LanguageContext';
import { Review, Shop, NewReview } from '../types/index';
import { useImageUpload } from '../hooks/useImageUpload';
import { isMissing } from '../utils/validation';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (review: NewReview) => void;
  shopName?: string;
  shopId?: string;
  shops?: Shop[];
  initialData?: Review;
  onRequestAddShop?: (shopName: string) => void;
}

// ── Local StarRating component ──────────────────────────────────────────────
function StarRating({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div>
      <FormLabel dot="brown">{label}</FormLabel>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <button key={star} type="button" onClick={() => onChange(star)}
            className={`p-1 transition-all ${star <= value ? 'text-yellow-400 scale-110' : 'text-zinc-200'}`}>
            <Star size={20} fill={star <= value ? 'currentColor' : 'none'} />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Local ShopAutocomplete component ──────────────────────────────────────────────
function ShopAutocomplete({
  value,
  onChange,
  shops,
  error,
  language,
  onRequestAddShop
}: {
  value: string;
  onChange: (id: string) => void;
  shops: Shop[];
  error?: boolean;
  language: string;
  onRequestAddShop?: (query: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const shop = shops.find(s => s.id === value);
    if (shop) setQuery(shop.name);
    else setQuery('');
  }, [value, shops]);

  React.useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        const shop = shops.find(s => s.id === value);
        if (shop && query !== shop.name) {
          setQuery(shop.name);
        }
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [value, shops, query]);

  const filtered = query.trim()
    ? shops.filter(s => s.name.toLowerCase().includes(query.toLowerCase()))
    : shops;

  const exactMatch = shops.find(s => s.name.toLowerCase() === query.trim().toLowerCase());

  return (
    <div className="relative" ref={wrapperRef}>
      <div className="relative">
        <Input
          variant="modal"
          value={query}
          error={error}
          onFocus={() => setIsOpen(true)}
          onChange={e => {
            setQuery(e.target.value);
            setIsOpen(true);
            if (e.target.value === '') onChange('');
          }}
          placeholder={language === 'vi' ? 'Nhập tên quán...' : 'Type place name...'}
        />
        <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-dusty-rose/50 pointer-events-none" />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-dusty-rose/20 rounded-2xl shadow-xl overflow-hidden max-h-56 flex flex-col">
          <div className="overflow-y-auto custom-scrollbar">
            {filtered.length > 0 ? (
              filtered.map(s => (
                <button
                  key={s.id}
                  type="button"
                  className="w-full text-left px-4 py-3 hover:bg-dusty-rose/5 text-text-main text-sm font-medium transition-colors border-b border-dusty-rose/5 last:border-0 flex items-center justify-between"
                  onClick={() => {
                    onChange(s.id);
                    setQuery(s.name);
                    setIsOpen(false);
                  }}
                >
                  <span>{s.name}</span>
                  <MapPin size={12} className="text-text-sub shrink-0 ml-2" />
                </button>
              ))
            ) : (
              <div className="px-4 py-6 text-center">
                <p className="text-sm text-text-sub font-medium mb-3">
                  {language === 'vi' ? 'Không tìm thấy quán này.' : 'Place not found.'}
                </p>
                {onRequestAddShop && query.trim() && (
                  <Button
                    variant="sage"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setIsOpen(false);
                      onRequestAddShop(query);
                    }}
                  >
                    <Plus size={16} className="mr-1" />
                    {language === 'vi' ? `Thêm mới "${query}"` : `Add "${query}"`}
                  </Button>
                )}
              </div>
            )}
          </div>
          {/* Always show Add new option if no exact match and query is not empty */}
          {filtered.length > 0 && query.trim() && !exactMatch && onRequestAddShop && (
            <div className="p-2 bg-bg-main/50 border-t border-dusty-rose/10 shrink-0">
              <Button
                variant="secondary"
                size="sm"
                className="w-full border-dashed"
                onClick={() => {
                  setIsOpen(false);
                  onRequestAddShop(query);
                }}
              >
                <Plus size={16} className="mr-1" />
                {language === 'vi' ? `Thêm quán mới` : `Add new place`}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ReviewModal({ isOpen, onClose, onSave, shopName, shopId, shops, initialData, onRequestAddShop }: ReviewModalProps) {
  const { language } = useLanguage();
  const [selectedShopId, setSelectedShopId] = useState('');
  const [date,         setDate]         = useState(new Date().toISOString().split('T')[0]);
  const [spaceRating,  setSpaceRating]  = useState(5);
  const [foodRating,   setFoodRating]   = useState(5);
  const [price,        setPrice]        = useState('');
  const [note,         setNote]         = useState('');
  const { images, setImages, handleImageUpload, removeImage } = useImageUpload([]);
  const [errors,       setErrors]       = useState<Record<string, string>>({});

  React.useEffect(() => {
    if (initialData) {
      setSelectedShopId(shopId || '');
      setDate(initialData.date);
      setSpaceRating(initialData.spaceRating);
      setFoodRating(initialData.foodRating);
      setPrice(initialData.price?.toString() || '');
      setNote(initialData.note);
      setImages(initialData.images || []);
    } else {
      setSelectedShopId(shopId || '');
      setDate(new Date().toISOString().split('T')[0]);
      setSpaceRating(5); setFoodRating(5);
      setPrice(''); setNote(''); setImages([]);
    }
  }, [initialData, shopId, isOpen, shops]);


  // Xử lý lưu nhật ký trải nghiệm
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    
    const finalShopId = shopName ? (shopId || '') : selectedShopId;

    if (!finalShopId) errs.shopId = language === 'vi' ? 'Vui lòng chọn quán' : 'Please select a place';
    if (isMissing(date)) errs.date = language === 'vi' ? 'Vui lòng chọn ngày' : 'Please select a date';
    if (isMissing(note)) errs.note = language === 'vi' ? 'Vui lòng nhập cảm nhận' : 'Please enter your note';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    onSave({
      shopId: finalShopId, date, spaceRating, foodRating,
      price: price ? parseInt(price) : undefined, note: note.trim(),
      images: images.length > 0 ? images : [],
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={language === 'vi' ? 'Viết Nhật Ký Trải Nghiệm' : 'Write Experience Diary'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-soft-pink/20 px-6 py-4 pb-6 w-full" noValidate>

        {/* Image Upload */}
        <div className="flex flex-wrap justify-center gap-3">
          <div className="relative w-24 h-24 border-2 border-dashed border-dusty-rose/30 rounded-2xl flex flex-col items-center justify-center text-dusty-rose/50 bg-dusty-rose/5 hover:bg-dusty-rose/10 hover:border-dusty-rose/50 transition-all cursor-pointer shrink-0">
            <Camera size={18} className="text-dusty-rose mb-1" />
            <span className="text-[7px] font-black text-dusty-rose uppercase tracking-widest text-center px-1">
              {language === 'vi' ? 'Thêm ảnh' : 'Add photo'}
            </span>
            <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
          </div>
          {images.map((img, i) => (
            <div key={i} className="relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden group/image border border-dusty-rose/20 shadow-sm">
              <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover" />
              <button type="button" onClick={() => removeImage(i)}
                className="absolute top-1 right-1 p-1 bg-white/90 rounded-full text-red-500 opacity-0 group-hover/image:opacity-100 transition-opacity shadow-sm">
                <X size={10} />
              </button>
            </div>
          ))}
        </div>

        <div className="space-y-5">
          {/* Chọn quán */}
          <div>
            <FormLabel dot="rose">{language === 'vi' ? 'Chọn quán' : 'Select place'}</FormLabel>
            {shopName ? (
              <Input variant="modal" value={shopName} readOnly className="text-text-sub cursor-not-allowed" />
            ) : (
              <ShopAutocomplete
                language={language}
                shops={shops || []}
                value={selectedShopId}
                onChange={val => { setSelectedShopId(val); if (errors.shopId) setErrors(p => ({ ...p, shopId: '' })); }}
                error={!!errors.shopId}
                onRequestAddShop={onRequestAddShop}
              />
            )}
            <FieldError error={errors.shopId} />
          </div>

          {/* Ngày ghé thăm */}
          <div>
            <FormLabel dot="green">{language === 'vi' ? 'Ngày ghé thăm' : 'Date visited'}</FormLabel>
            <Input variant="modal" type="date" error={!!errors.date} value={date}
              onChange={e => { setDate(e.target.value); if (errors.date) setErrors(p => ({ ...p, date: '' })); }} />
            <FieldError error={errors.date} />
          </div>

          {/* Giá */}
          <div>
            <FormLabel dot="brown">{language === 'vi' ? 'Giá món (VNĐ)' : 'Price (VND)'}</FormLabel>
            <Input variant="modal" type="text" inputMode="numeric" value={price}
              onChange={e => { const val = e.target.value.replace(/\D/g, ''); setPrice(val); }}
              placeholder={language === 'vi' ? 'VD: 35000' : 'e.g., 35000'} />
          </div>

          {/* Star rating */}
          <div className="grid grid-cols-2 gap-4">
            <StarRating label={language === 'vi' ? 'Không gian' : 'Space'} value={spaceRating} onChange={setSpaceRating} />
            <StarRating label={language === 'vi' ? 'Hương vị' : 'Taste'}  value={foodRating}  onChange={setFoodRating} />
          </div>

          {/* Cảm nhận */}
          <div>
            <FormLabel dot="rose">{language === 'vi' ? 'Cảm nhận cá nhân' : 'Personal Note'}</FormLabel>
            <Textarea error={!!errors.note} value={note} rows={4}
              maxLength={500}
              onChange={e => { setNote(e.target.value); if (errors.note) setErrors(p => ({ ...p, note: '' })); }}
              placeholder={language === 'vi' ? 'Món ngon không? Quán đẹp không?' : 'How was the food and vibe?'} />
            <FieldError error={errors.note} />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <Button variant="dark" size="xs" type="button" onClick={onClose}>
            {language === 'vi' ? 'Hủy' : 'Cancel'}
          </Button>
          <Button variant="primary" size="xs" type="submit">
            {language === 'vi' ? 'Lưu' : 'Save'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
