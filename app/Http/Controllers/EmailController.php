<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;



class EmailController extends Controller
{

    public function send(Request $request)
    {
        $data = $request->only([
            'selectedService',
            'squareMeters',
            'frequency',
            'companyName',
            'placeOfExecution',
            'contactPerson',
            'phone',
            'email',
            'rooms',
            'windows',
            'bathrooms',
            'cleaningType',
            'consentChecked',
        ]);
        $request->validate([
            'file' => 'nullable|file|mimes:jpg,jpeg,png,pdf,doc,docx|max:10240', // 10MB max
            'email' => 'required|email',
            'companyName' => 'required|string',
            'contactPerson' => 'required|string',
        ]);


        $mail = new PHPMailer(true);

        try {
            // Server settings
            $mail->isSMTP();
            $mail->Host       = 'smtp.ionos.de'; // or smtp.ionos.de
            $mail->SMTPAuth   = true;
            $mail->Username   = env("MAIL_USERNAME"); // Your IONOS email address
            $mail->Password   = env("MAIL_PASSWORD"); // Your email password
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; // Use TLS
            $mail->Port       = 587;
        
            // Sender and recipient
            $mail->setFrom(env("MAIL_USERNAME"), 'Contact');
            $mail->addAddress(env("MAIL_USERNAME"), 'Quote Request');
        
            // Content
            $mail->isHTML(true);
            $mail->Subject = 'Cleaning Quote';
            $mail->Body    = $this->buildHtmlBody($data);
            $mail->AltBody = 'Cleaning Quote';
        
            $mail->send();
            return response()->json([
                'success' => true,
                'message' => $request
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Email failed to send: ' . $mail->ErrorInfo
            ], 500);
        }
    }
    private function buildHtmlBody(array $data): string
    {
        return "
            <html>
            <body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
                <div style='background-color: #f4f4f4; padding: 20px; border-radius: 5px;'>
                    <h2 style='color: #0066cc;'>Cleaning Service Quote Request</h2>
                    
                    <h3>Service Details</h3>
                    <p><strong>Service:</strong> {$data['selectedService']}</p>
                    <p><strong>Cleaning Area:</strong> {$data['squareMeters']} m²</p>
                    <p><strong>Frequency:</strong> {$data['frequency']}</p>
                    <p><strong>Cleaning Type:</strong> {$data['cleaningType']}</p>

                    <h3>Client Information</h3>
                    <p><strong>Company:</strong> {$data['companyName']}</p>
                    <p><strong>Contact Person:</strong> {$data['contactPerson']}</p>
                    <p><strong>Phone:</strong> {$data['phone']}</p>
                    <p><strong>Email:</strong> {$data['email']}</p>
                </div>
            </body>
            </html>
        ";
   }
}
