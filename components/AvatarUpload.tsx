import React, { useState, useRef } from 'react';
import { Camera, Upload, X } from 'lucide-react';
import { useTranslation } from 'next-i18next';
import Image from 'next/image';

interface AvatarUploadProps {
  currentAvatar: string;
  onAvatarChange: (newAvatar: string) => void;
  onMessage: (type: 'success' | 'error', text: string) => void;
}

const AvatarUpload: React.FC<AvatarUploadProps> = ({ 
  currentAvatar, 
  onAvatarChange, 
  onMessage 
}) => {
  const { t } = useTranslation('common');
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      onMessage('error', t('profile.selectImage'));
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      onMessage('error', t('profile.fileSizeError'));
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload file
    uploadAvatar(file);
  };

  const uploadAvatar = async (file: File) => {
    setIsUploading(true);

    try {
      // Convert file to data URL
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      // Send to API
      const response = await fetch('/api/profile/avatar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ dataUrl }),
      });

      if (response.ok) {
        const result = await response.json();
        onAvatarChange(result.url);
        onMessage('success', t('profile.avatarUpdated'));
        setPreview(null);
      } else {
        const error = await response.json();
        onMessage('error', error.error || t('profile.avatarUploadError'));
        setPreview(null);
      }
    } catch (error) {
      onMessage('error', t('profile.avatarUploadError'));
      setPreview(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleCancel = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const displayAvatar = preview || currentAvatar;

  return (
    <div className="relative">
      <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 cursor-pointer group" onClick={handleClick}>
        <Image
          src={displayAvatar || '/uploads/default-avatar.png'}
          alt={t('profile.avatar')}
          width={96}
          height={96}
          className="w-full h-full object-cover group-hover:opacity-75 transition-opacity"
        />
        
        {/* Upload overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          {isUploading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
          ) : (
            <Camera size={24} className="text-white" />
          )}
        </div>
      </div>

      {/* Preview actions */}
      {preview && (
        <div className="absolute -top-2 -right-2 flex space-x-1">
          <button
            onClick={handleCancel}
            className="bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
            title={t('profile.cancel')}
          >
            <X size={12} />
          </button>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        disabled={isUploading}
      />

      {/* Upload button */}
      <button
        onClick={handleClick}
        disabled={isUploading}
        className="mt-2 w-full btn-secondary text-sm py-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isUploading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-japanese-red"></div>
            <span>{t('profile.uploading')}</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <Upload size={16} />
            <span>{t('profile.changeAvatar')}</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default AvatarUpload;

