const client = require("../config/twilio");
const Whatsapp = require("../models/WhatsappModel");

exports.sendWhatsApp = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Save to MongoDB
    const newSubmission = await Whatsapp.create({ name, email, message });
    // Send WhatsApp message

    const sentMessage = await client.messages.create({
      
      from: process.env.TWILIO_PHONE, 
      to: process.env.MY_WHATSAPP,  
      body: `📩 Hello, there is a new message from: \n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });
    console.log(sentMessage);
    

    res.status(200).json({ success: true, sid: sentMessage.sid, data: newSubmission });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};
