import nodemailer from 'nodemailer';

export const sendEmail = async(email,token) => {
    // Create transporter inside function to ensure env vars are loaded
    const transporter = nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.EMAIL,
            pass:process.env.EMAIL_PASS
        }
    });
    
    const url = `http://localhost:3000/api/auth/verify/${token}`;
    
    await transporter.sendMail({
        from: process.env.EMAIL,
        to:email,
        subject:"Verify your Email",
        html: `
            <div style="font-family: Arial, sans-serif; text-align:center;">
                <h2>Email Verification</h2>
                <p>Please click the button below to verify your email.</p>

                <a href="${url}" 
                    style="
                    background-color:#4CAF50;
                    color:white;
                    padding:12px 20px;
                    text-decoration:none;
                    border-radius:5px;
                    font-size:16px;
                    display:inline-block;">
                    Verify Email
                </a>

                <p style="margin-top:20px;">
                    If you did not create this account, you can ignore this email.
                </p>

            </div>
        `
    });
};