import nodemailer from 'nodemailer';
import { EMAIL_USER } from './env.js';
const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: ' Sadhana Sudha',
        pass: EMAIL_USER,
        
    },
});