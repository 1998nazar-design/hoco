const fetch = require('node-fetch');

exports.handler = async function(event) {
  // Приймаємо лише POST-запити
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const data = JSON.parse(event.body);
    const name = data.name;
    const phone = data.phone;

    const token = "8266216809:AAFbg3Afcv-P1WhewadCnNhVbWMPHKKxxQg";
    const chat_id = "497341316"; // твій chat_id
    const text = Новий заказ!\nІмʼя: ${name}\nТелефон: ${phone};

    // Надсилаємо повідомлення у Telegram
    const res = await fetch(
      https://api.telegram.org/bot${token}/sendMessage?chat_id=${chat_id}&text=${encodeURIComponent(text)}
    );
    const result = await res.json();

    if(result.ok){
      return { statusCode: 200, body: JSON.stringify({ message: "Замовлення відправлено!" }) };
    } else {
      return { statusCode: 500, body: JSON.stringify({ message: "Помилка відправки" }) };
    }
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ message: error.message }) };
  }
};