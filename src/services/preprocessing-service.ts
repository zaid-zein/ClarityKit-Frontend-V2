import { USER_COOKIE_KEY } from '@/constants/auth';
import { BLUR_IMAGE, ENHANCE_PHOTO, FACE_EXTRACTION, PHOTO_COLORIZER, REMOVE_BACKGROUND } from '@/constants/urls';
import { getClientCookie } from '@/utils/cookies';
import { serializeResponseMessage } from '@/utils/services';

export const enhancePhoto = async (image: File, name: string, type: string) => {
  try {
    const formData = new FormData();
    formData.append('image', image);
    formData.append('name', name);
    formData.append('type', type);

    const token = getClientCookie(document.cookie, USER_COOKIE_KEY);

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(ENHANCE_PHOTO, {
      method: 'POST',
      headers: {
        authorization: `bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error();
    }

    const blob = await res.blob();
    const imageUrl = URL.createObjectURL(blob);

    return {
      success: true,
      data: imageUrl,
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const faceExtraction = async (image: File, name: string, type: string) => {
  try {
    const formData = new FormData();
    formData.append('image', image);
    formData.append('name', name);
    formData.append('type', type);

    const token = getClientCookie(document.cookie, USER_COOKIE_KEY);

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(FACE_EXTRACTION, {
      method: 'POST',
      headers: {
        authorization: `bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error();
    }

    const blob = await res.blob();
    const imageUrl = URL.createObjectURL(blob);

    return {
      success: true,
      data: imageUrl,
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const photoColorizer = async (image: File, name: string, type: string) => {
  try {
    const formData = new FormData();
    formData.append('image', image);
    formData.append('name', name);
    formData.append('type', type);

    const token = getClientCookie(document.cookie, USER_COOKIE_KEY);

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(PHOTO_COLORIZER, {
      method: 'POST',
      headers: {
        authorization: `bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error();
    }

    const blob = await res.blob();
    const imageUrl = URL.createObjectURL(blob);

    return {
      success: true,
      data: imageUrl,
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const removeBackground = async (image: File, name: string, type: string) => {
  try {
    const formData = new FormData();
    formData.append('image', image);
    formData.append('name', name);
    formData.append('type', type);

    const token = getClientCookie(document.cookie, USER_COOKIE_KEY);

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(REMOVE_BACKGROUND, {
      method: 'POST',
      headers: {
        authorization: `bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error();
    }

    const blob = await res.blob();
    const imageUrl = URL.createObjectURL(blob);

    return {
      success: true,
      data: imageUrl,
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const blurImage = async (image: File, mask: File, name: string, type: string, blurDegree: number = 21) => {
  try {
    const formData = new FormData();
    formData.append('source_image', image);
    formData.append('mask_image', mask);
    formData.append('name', name);
    formData.append('type', type);

    const token = getClientCookie(document.cookie, USER_COOKIE_KEY);

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(`${BLUR_IMAGE}?blur_degree=${blurDegree}`, {
      method: 'POST',
      headers: {
        authorization: `bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error();
    }

    const blob = await res.blob();
    const imageUrl = URL.createObjectURL(blob);

    return {
      success: true,
      data: imageUrl,
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};
