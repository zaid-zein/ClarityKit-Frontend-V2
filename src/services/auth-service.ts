import { getServerCookie, refreshCookie } from '@/actions/cookies';
import { LOGIN, REFRESH_TOKEN, RESEND_VERIFY_OTP, SIGNUP, VERIFY_ACCOUNT, VERIFY_OTP } from '@/constants/urls';
import { serializeResponseMessage } from '@/utils/services';

export const login = async (email: string, password: string) => {
  try {
    const res = await fetch(LOGIN, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const results = await res.json();

    if (res.status === 401) {
      return {
        success: false,
        status: 'pending',
        message: serializeResponseMessage(results.detail),
      };
    }

    if (results.access_token) {
      return {
        success: true,
        token: results.access_token,
      };
    }

    return {
      success: false,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const register = async ({ email, password, firstName, lastName }: Record<string, string>) => {
  try {
    const res = await fetch(SIGNUP, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        first_name: firstName,
        last_name: lastName,
        email,
        password,
      }),
    });

    const results = await res.json();

    if (res.ok) {
      return {
        success: true,
        message: serializeResponseMessage(results.detail),
      };
    }

    return {
      success: false,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const verifyOtp = async (email: string, otp: number) => {
  try {
    const res = await fetch(VERIFY_OTP, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        user_otp: otp,
      }),
    });

    const results = await res.json();

    if (res.ok) {
      return {
        success: true,
        message: serializeResponseMessage(results.detail),
        token: results.access_token,
      };
    }

    return {
      success: false,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const refreshToken = async () => {
  try {
    const token = await getServerCookie();

    if (!token) {
      throw new Error('Invalid or expired token');
    }

    const res = await fetch(REFRESH_TOKEN, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        authorization: `bearer ${token}`,
      },
    });

    const results = await res.json();

    if (res.ok) {
      refreshCookie(results.access_token);
      return;
    }

    console.error('something went wrong!', serializeResponseMessage(results.detail));
  } catch (e) {
    console.error('something went wrong!', serializeResponseMessage());
  }
};

export const verifyAccount = async (token: string) => {
  try {
    const res = await fetch(`${VERIFY_ACCOUNT}/${token}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const results = await res.json();

    if (res.ok) {
      return {
        success: true,
        message: serializeResponseMessage(results.detail),
        token: results.access_token,
      };
    }

    return {
      success: false,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};

export const resendVerifyOtp = async (email: string, password: string) => {
  try {
    const res = await fetch(RESEND_VERIFY_OTP, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const results = await res.json();

    if (res.ok) {
      return {
        success: true,
        message: serializeResponseMessage(results.detail),
      };
    }

    return {
      success: false,
      message: serializeResponseMessage(results.detail),
    };
  } catch (error) {
    return {
      success: false,
      message: serializeResponseMessage(),
    };
  }
};
