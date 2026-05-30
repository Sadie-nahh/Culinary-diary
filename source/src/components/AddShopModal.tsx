import React, { useState } from 'react';
import { Camera, Link as LinkIcon, Tag, X, Check } from 'lucide-react';
import Modal from './Modal';
import Input from './ui/Input';
import Select from './ui/Select';
import Button from './ui/Button';
import FormLabel from './ui/FormLabel';
import FieldError from './ui/FieldError';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import { NewShop } from '../types/index';
import { TAG_DEFINITIONS, AREAS_VI } from '../constants/data';
import { useImageUpload } from '../hooks/useImageUpload';
import { isMissing } from '../utils/validation';

interface AddShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (shop: NewShop) => void;
}

export default function AddShopModal({ isOpen, onClose, onAdd }: AddShopModalProps) {
  const { language } = useLanguage();
  const [name, setName] = useState('');
  const { images, setImages, handleImageUpload, removeImage } = useImageUpload([]);
  const [tags, setTags] = useState<string[]>([]);
  const [area, setArea] = useState('');
  const [link, setLink] = useState('');
  const [status, setStatus] = useState<'want-to-go' | 'visited'>('want-to-go');
  const [customArea, setCustomArea] = useState('');
  const [customTag, setCustomTag] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});


  // Xử lý nộp biểu mẫu và kiểm tra lỗi
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (isMissing(name)) errs.name = language === 'vi' ? 'Vui lòng nhập tên quán' : 'Please enter place name';
    if (isMissing(area)) errs.area = language === 'vi' ? 'Vui lòng chọn khu vực' : 'Please select an area';
    if (area === 'Khác' && isMissing(customArea)) errs.customArea = language === 'vi' ? 'Vui lòng nhập khu vực khác' : 'Please enter custom area';
    if (link.trim() && !/^https?:\/\//i.test(link.trim())) errs.link = language === 'vi' ? 'Link phải bắt đầu bằng http:// hoặc https://' : 'Link must start with http:// or https://';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const finalTags = [...tags, ...(customTag.trim() ? [customTag.trim()] : [])];
    onAdd({
      name: name.trim(),
      images: images.length > 0 ? images : [],
      tags: finalTags,
      area: area === 'Khác' ? customArea.trim() : area,
      link: link.trim(),
      status,
    });
    setName(''); setImages([]); setTags([]); setArea('');
    setCustomArea(''); setCustomTag(''); setLink(''); setStatus('want-to-go');
    onClose();
  };

  const toggleTag = (tag: string) =>
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={language === 'vi' ? 'Thêm Quán Mới' : 'Add New Place'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-soft-pink/20 px-6 py-4 pb-6 w-full" noValidate>

        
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
          
          <div>
            <FormLabel dot="rose">{language === 'vi' ? 'Tên quán' : 'Place name'}</FormLabel>
            <Input variant="modal" error={!!errors.name} value={name}
              maxLength={100}
              onChange={e => { setName(e.target.value); if (errors.name) setErrors(p => ({ ...p, name: '' })); }}
              placeholder={language === 'vi' ? 'VD: Cà phê Phê La...' : 'e.g., The Coffee House...'} />
            <FieldError error={errors.name} />
          </div>

          
          <div>
            <FormLabel dot="green">{language === 'vi' ? 'Khu vực' : 'Area'}</FormLabel>
            <div className="flex gap-3">
              <Select error={!!errors.area} value={area}
                onChange={e => { setArea(e.target.value); if (errors.area) setErrors(p => ({ ...p, area: '' })); }}>
                <option value="">{language === 'vi' ? '-- Chọn khu vực --' : '-- Select area --'}</option>
                {AREAS_VI.map(a => <option key={a} value={a}>{a}</option>)}
              </Select>
              <button type="button"
                onClick={() => setStatus(s => s === 'visited' ? 'want-to-go' : 'visited')}
                title={status === 'visited' ? (language === 'vi' ? 'Đã đi' : 'Visited') : (language === 'vi' ? 'Muốn đi' : 'Want to go')}
                className={cn(
                  'w-[46px] h-[46px] rounded-xl flex items-center justify-center transition-all shadow-sm border-2 shrink-0',
                  status === 'visited'
                    ? 'bg-sage-green text-white border-sage-green shadow-sage-green/20 scale-105'
                    : 'bg-white text-text-sub border-dusty-rose/10 hover:border-sage-green/30 hover:text-sage-green',
                )}>
                <Check size={20} strokeWidth={status === 'visited' ? 4 : 2} />
              </button>
            </div>
            <FieldError error={errors.area} />
          </div>

          
          {area === 'Khác' && (
            <div className="animate-in slide-in-from-top-2 duration-300">
              <FormLabel dot="rose">{language === 'vi' ? 'Nhập khu vực khác' : 'Enter custom area'}</FormLabel>
              <Input variant="modal" error={!!errors.customArea} value={customArea}
                maxLength={50}
                onChange={e => { setCustomArea(e.target.value); if (errors.customArea) setErrors(p => ({ ...p, customArea: '' })); }}
                placeholder={language === 'vi' ? 'VD: Quận 1, Gò Vấp...' : 'e.g., District 1...'} />
              <FieldError error={errors.customArea} />
            </div>
          )}

          
          <div>
            <FormLabel dot="brown"># {language === 'vi' ? 'Phân loại' : 'Tags'}</FormLabel>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
              {TAG_DEFINITIONS.map(tag => (
                <button key={tag.id} type="button" onClick={() => toggleTag(tag.id)}
                  className={cn(
                    'px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border-2 whitespace-nowrap shrink-0',
                    tags.includes(tag.id)
                      ? 'bg-coffee-brown text-white border-white shadow-md'
                      : 'bg-white text-text-sub border-dusty-rose/10 hover:border-coffee-brown/40',
                  )}>
                  #{language === 'vi' ? tag.labelVi : tag.labelEn}
                </button>
              ))}
            </div>
            <div className="relative mt-3">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-dusty-rose z-10" size={14} />
              <Input variant="modal" value={customTag} onChange={e => setCustomTag(e.target.value)}
                maxLength={30}
                className="pl-11"
                placeholder={language === 'vi' ? 'VD: View đẹp, Yên tĩnh...' : 'e.g., Nice view, quiet...'} />
            </div>
          </div>

          
          <div>
            <FormLabel dot="rose">Link (Facebook / Google Maps)</FormLabel>
            <div className="relative">
              <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-dusty-rose z-10" size={14} />
              <Input variant="modal" type="url" value={link} onChange={e => setLink(e.target.value)}
                maxLength={500}
                className="pl-11"
                placeholder={language === 'vi' ? 'Link Google Maps hoặc Fanpage...' : 'Maps or Fanpage link...'} />
            </div>
            <FieldError error={errors.link} />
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
