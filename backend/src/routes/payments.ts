import express from 'express';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import Purchase from '../models/Purchase';
import Course from '../models/Course';
import User from '../models/User';
import { authenticateToken } from './users';

const router = express.Router();

// Initialize SSLCommerz payment
router.post('/init', authenticateToken, async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = (req as any).user?.userId;

    // Get course details
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check if user already purchased this course
    const existingPurchase = await Purchase.findOne({ user: userId, course: courseId, status: 'completed' });
    if (existingPurchase) {
      return res.status(400).json({ message: 'Course already purchased' });
    }

    // Generate transaction ID
    const transactionId = uuidv4();

    // Create purchase record
    const purchase = new Purchase({
      user: userId,
      course: courseId,
      amount: course.price,
      transactionId,
      status: 'pending'
    });
    await purchase.save();

    // SSLCommerz payment data
    const paymentData = {
      store_id: process.env.SSLCOMMERZ_STORE_ID,
      store_passwd: process.env.SSLCOMMERZ_STORE_PASSWORD,
      total_amount: course.price,
      currency: 'BDT',
      tran_id: transactionId,
      success_url: process.env.SSLCOMMERZ_SUCCESS_URL,
      fail_url: process.env.SSLCOMMERZ_FAIL_URL,
      cancel_url: process.env.SSLCOMMERZ_CANCEL_URL,
      emi_option: 0,
      cus_name: req.body.customerName || 'Customer',
      cus_email: req.body.customerEmail || 'customer@example.com',
      cus_phone: req.body.customerPhone || '01234567890',
      cus_add1: req.body.customerAddress || 'Dhaka',
      cus_city: 'Dhaka',
      cus_country: 'Bangladesh',
      shipping_method: 'NO',
      product_name: course.title,
      product_category: 'Education',
      product_profile: 'general',
      value_a: userId,
      value_b: courseId
    };

    // For sandbox mode, use test URL
    const sslcommerzUrl = process.env.SSLCOMMERZ_SANDBOX === 'true' 
      ? 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php'
      : 'https://securepay.sslcommerz.com/gwprocess/v4/api.php';

    const response = await axios.post(sslcommerzUrl, paymentData);
    
    if (response.data.status === 'SUCCESS') {
      // Update purchase with session key
      purchase.sslcommerzSessionKey = response.data.sessionkey;
      await purchase.save();

      res.json({
        success: true,
        paymentUrl: response.data.GatewayPageURL,
        sessionKey: response.data.sessionkey
      });
    } else {
      res.status(400).json({ message: 'Payment initialization failed', error: response.data });
    }
  } catch (error) {
    console.error('Payment initialization error:', error);
    res.status(500).json({ message: 'Error initializing payment', error });
  }
});

// Handle payment success callback
router.post('/success', async (req, res) => {
  try {
    const { tran_id, status, val_id } = req.body;

    if (status === 'VALID') {
      // Verify payment with SSLCommerz
      const verifyData = {
        val_id,
        store_id: process.env.SSLCOMMERZ_STORE_ID,
        store_passwd: process.env.SSLCOMMERZ_STORE_PASSWORD,
        format: 'json'
      };

      const verifyUrl = process.env.SSLCOMMERZ_SANDBOX === 'true'
        ? 'https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php'
        : 'https://securepay.sslcommerz.com/validator/api/validationserverAPI.php';

      const verifyResponse = await axios.get(verifyUrl, { params: verifyData });

      if (verifyResponse.data.status === 'VALID') {
        // Update purchase status
        const purchase = await Purchase.findOne({ transactionId: tran_id });
        if (purchase) {
          purchase.status = 'completed';
          await purchase.save();

          // Add course to user's purchased courses
          await User.findByIdAndUpdate(
            purchase.user,
            { $addToSet: { purchasedCourses: purchase.course } }
          );
        }
      }
    }

    res.redirect('/success.html');
  } catch (error) {
    console.error('Payment success callback error:', error);
    res.redirect('/fail.html');
  }
});

// Handle payment failure callback
router.post('/fail', async (req, res) => {
  try {
    const { tran_id } = req.body;
    
    // Update purchase status to failed
    await Purchase.findOneAndUpdate(
      { transactionId: tran_id },
      { status: 'failed' }
    );

    res.redirect('/fail.html');
  } catch (error) {
    console.error('Payment failure callback error:', error);
    res.redirect('/fail.html');
  }
});

// Handle payment cancellation callback
router.post('/cancel', async (req, res) => {
  try {
    const { tran_id } = req.body;
    
    // Update purchase status to cancelled
    await Purchase.findOneAndUpdate(
      { transactionId: tran_id },
      { status: 'cancelled' }
    );

    res.redirect('/cancel.html');
  } catch (error) {
    console.error('Payment cancellation callback error:', error);
    res.redirect('/cancel.html');
  }
});

export default router;
