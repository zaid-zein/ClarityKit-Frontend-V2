import { env } from '@/env.mjs';

// clarity backend user endpoints
export const BACKEND_USER = `${env.NEXT_PUBLIC_CLARITY_KIT_URL}/user`;

export const CREDIT_BALANCE = `${BACKEND_USER}/credit-balance`;
export const USER_INFO = `${BACKEND_USER}/user-info/`;
export const UPDATE_PASSWORD = `${BACKEND_USER}/update-password/`;
export const FORGET_PASSWORD = `${BACKEND_USER}/forget-password/`;
export const RESET_PASSWORD = `${BACKEND_USER}/reset-password/`;
export const DELETE_ACCOUNT = `${BACKEND_USER}/delete-account/`;

// clarity backend authentication endpoints
export const BACKEND_AUTH = `${env.NEXT_PUBLIC_CLARITY_KIT_URL}/auth`;

export const SIGNUP = `${BACKEND_AUTH}/signup/`;
export const VERIFY_ACCOUNT = `${BACKEND_AUTH}/verify-account/`;
export const LOGIN = `${BACKEND_AUTH}/login/`;
export const VERIFY_OTP = `${BACKEND_AUTH}/verify-otp/`;
export const REFRESH_TOKEN = `${BACKEND_AUTH}/refresh-token/`;
export const RESEND_VERIFY_OTP = `${BACKEND_AUTH}/resend-verify-otp/`;

// clarity backend image preprocessing endpoints
export const BACKEND_PREPROCESSING = `${env.NEXT_PUBLIC_CLARITY_KIT_URL}/preprocessing`;

export const ENHANCE_PHOTO = `${BACKEND_PREPROCESSING}/enhance-photo/`;
export const REMOVE_BACKGROUND = `${BACKEND_PREPROCESSING}/remove-background/`;
export const PHOTO_COLORIZER = `${BACKEND_PREPROCESSING}/photo-colorizer/`;
export const FACE_EXTRACTION = `${BACKEND_PREPROCESSING}/face-extraction/`;
export const PHOTO_COLOR_CORRECTION = `${BACKEND_PREPROCESSING}/photo-color-correction/`;
export const CREATE_MASK_IMAGE = `${BACKEND_PREPROCESSING}/create-mask-image/`;
export const ENHANCE_PHOTO_LOCAL = `${BACKEND_PREPROCESSING}/enhance-photo-local/`;
export const BLUR_IMAGE = `${BACKEND_PREPROCESSING}/blur-image/`;
