import { getServerCookie } from '@/actions/cookies';
import { USER_COOKIE_KEY } from '@/constants/auth';
import {
  CREDIT_BALANCE,
  DELETE_ACCOUNT,
  FORGET_PASSWORD,
  RESET_PASSWORD,
  UPDATE_PASSWORD,
  USER_INFO,
} from '@/constants/urls';
import { getClientCookie } from '@/utils/cookies';
import { serializeResponseMessage } from '@/utils/services';

export const forgetPassword = async (email: string) => {
  try {
    const res = await fetch(FORGET_PASSWORD, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
      }),
    });

    const results = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: serializeResponseMessage(results.detail),
      };
    }

    return {
      success: true,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const updatePassword = async (currentPassword: string, newPassword: string, confirmPassword: string) => {
  try {
    const token = getClientCookie(document.cookie, USER_COOKIE_KEY);

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(UPDATE_PASSWORD, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        authorization: `bearer ${token}`,
      },
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
        confirm_new_password: confirmPassword,
      }),
    });

    const results = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: serializeResponseMessage(results.detail),
      };
    }

    return {
      success: true,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const deleteAccount = async (fullName: string) => {
  try {
    const token = getClientCookie(document.cookie, USER_COOKIE_KEY);

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(DELETE_ACCOUNT, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        authorization: `bearer ${token}`,
      },
      body: JSON.stringify({
        full_name: fullName,
      }),
    });

    const results = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: serializeResponseMessage(results.detail),
      };
    }

    return {
      success: true,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const getUserInfo = async () => {
  try {
    const token = await getServerCookie();

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(`${USER_INFO}`, {
      headers: {
        'Content-Type': 'application/json',
        authorization: `bearer ${token}`,
      },
    });

    const results = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: serializeResponseMessage(results.detail),
      };
    }

    return {
      success: true,
      data: {
        firstName: results.first_name,
        lastName: results.last_name,
        email: results.email,
        image: results.profiles,
        token,
      },
    };
  } catch (error) {
    return {
      success: false,
      data: null,
    };
  }
};

export const getCreditBalance = async () => {
  try {
    const token = await getServerCookie();

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(CREDIT_BALANCE, {
      headers: {
        'Content-Type': 'application/json',
        authorization: `bearer ${token}`,
      },
    });

    const results = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: serializeResponseMessage(results.detail),
      };
    }

    return {
      success: true,
      data: results.credits,
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const resetPassword = async (password: string, otp: number, token: string) => {
  try {
    const res = await fetch(RESET_PASSWORD, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        authorization: `bearer ${token}`,
      },
      body: JSON.stringify({
        password,
        otp,
      }),
    });

    const results = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: serializeResponseMessage(results.detail),
      };
    }

    return {
      success: true,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};
