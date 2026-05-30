import React, { useState, useCallback } from 'react';

export function useImageUpload(initialImages: string[] = []) {
  const [images, setImages] = useState<string[]>(initialImages);

  // Xử lý nén ảnh (base64) và upload nhiều ảnh cùng lúc
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setImages(prev => [
        ...prev,
        ...Array.from(files).map(f => URL.createObjectURL(f as Blob)),
      ]);
    }
  }, []);

  const removeImage = useCallback((indexToRemove: number) => {
    setImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  }, []);

  return {
    images,
    setImages,
    handleImageUpload,
    removeImage,
  };
}
