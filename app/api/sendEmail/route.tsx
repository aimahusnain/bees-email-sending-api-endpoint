import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Generate Random 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Support Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Reset Your Password",
      html: `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Password Reset</title>
</head>

<body style="margin:0;padding:0;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0"
style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 5px 20px rgba(0,0,0,.08);">

<!-- Header -->
<tr>
<td
style="background:#FFE19A;padding:35px;text-align:center;">

<h1
style="margin:0;color:#333;font-size:30px;">
Password Reset
</h1>

</td>
</tr>

<!-- Body -->
<tr>
<td style="padding:40px;">

<h2
style="margin-top:0;color:#333;">
Hello,
</h2>

<p
style="font-size:16px;color:#555;line-height:1.8;">
We received a request to reset your password.
Use the verification code below to continue.
</p>

<div
style="margin:35px auto;
background:#FFE19A;
width:240px;
padding:20px;
text-align:center;
border-radius:10px;
font-size:38px;
font-weight:bold;
letter-spacing:8px;
color:#333;">
${otp}
</div>

<p
style="font-size:15px;color:#666;line-height:1.8;">
This verification code is valid for
<strong>10 minutes</strong>.
</p>

<p
style="font-size:15px;color:#666;line-height:1.8;">
If you didn't request a password reset,
you can safely ignore this email.
Your password will remain unchanged.
</p>

</td>
</tr>

<!-- Footer -->
<tr>
<td
style="background:#fafafa;
padding:25px;
text-align:center;
border-top:1px solid #eee;">

<p
style="margin:0;
font-size:13px;
color:#888;">
© ${new Date().getFullYear()} BEES. All rights reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      {
        success: true,
        otp, // Save this in DB instead of returning in production
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send password reset email.",
      },
      { status: 500 }
    );
  }
}