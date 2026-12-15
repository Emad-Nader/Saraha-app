import * as authService from '../auth/auth.service.js';

export async function register(req, res, next) {
  try {
    const { userName, email, password } = req.body;
    const user = await authService.register(userName, email, password);
    res.status(201).json({ message: 'User registered successfully', user });
  } catch (error) {
    next(error);
  }
}

export async function verifyAccounnt(req, res, next) {
  try {
    const { email, code } = req.body;
   const user = await authService.verifyAccounnt(email, code);
    res.status(200).json({ message: 'Account verified successfully', user });
  } catch (error) {
    next(error);
  }
}


export async function resendOtp(req, res, next) {
  try {
    const { email } = req.body;
    await authService.resendOtp(email);
    res.status(200).json({ message: 'OTP resent successfully' });
  } catch (error) {
    next(error);
  }
}


export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const token = await authService.login(email, password);
    res.status(200).json({ message: 'Login successful', token  });
  } catch (error) {
    next(error);
  }
}
