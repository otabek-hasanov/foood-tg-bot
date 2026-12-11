
const { default: TelegramBot } = require("node-telegram-bot-api")
const { kategoriyalar, mahsulotlar } = require("./datas")
const token = "8242629474:AAHE8JqBkplkYuRaah9Fh9jDCqE6I_mXIgc"

const bot = new TelegramBot(token, {
    polling: true
})


bot.on("message", (message) => {

    const chat_id = message.chat.id;
    const text = message.text

    if (text == "/start") {
        bot.sendMessage(chat_id, "Assalomu alaykum mittivoyuzbot ga xush kelibsiz.\n\nMenulardan birini tanlang:", {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "Mahsulot sotib olish", callback_data: "order=kategoriyalar" }]
                ]
            }
        }
        )
    }
})

bot.on("callback_query", (query) => {
    const chat_id = query.message.chat.id
    const message_id = query.message.message_id
    const data = query.data
    const query_id = query.id
    const user_id = query.from.id


    const [...event] = data.split("=")

    const buttons = kategoriyalar.map(kategoriya => {
        return [{
            text: kategoriya.name,
            callback_data: `order=view_products=${kategoriya.id}`
        }]
    })

    if (event[1] == "kategoriyalar") {
        bot.answerCallbackQuery(query_id)
        bot.deleteMessage(chat_id, message_id);


        bot.sendMessage(chat_id, "Kerakli kategoriyalardan birini tanlang:", {
            reply_markup: {
                inline_keyboard: buttons
            }
        })
    } else if (event[1] == "view_products") {

        const tanlangan = mahsulotlar.filter(mahsulot => mahsulot.kategoriya_id == Number(event[2]))



        if (tanlangan.length == 0) {
            bot.answerCallbackQuery(query_id, {
                text: "Bu bo'limda mahsulotlar xozircha mavjud emas",
                show_alert: true
            })
        } else {

            const products = tanlangan.reduce((acc, mahsulot, index) => {



                const button = {
                    text: mahsulot.name,
                    callback_data: `order=order_product=${mahsulot.id}=${mahsulot.kategoriya_id}`
                };

                if (index % 2 === 0) {
                    acc.push([button]);
                } else {
                    acc[acc.length - 1].push(button);
                }

                if (index === tanlangan.length - 1) {
                    acc.push([{
                        text: "◀️ Orqaga",
                        callback_data: "order=kategoriyalar"
                    }]);
                }

                return acc;
            }, []);

            bot.deleteMessage(chat_id, message_id)
            bot.sendMessage(chat_id, "Kerakli mahsulotlardan birini tanlang", {
                reply_markup: {
                    inline_keyboard: products
                }
            })
        }

    } else if (event[1] == "order_product") {
        bot.deleteMessage(chat_id, message_id)
        const product = mahsulotlar.find(m => m.id == event[2])
        bot.sendMessage(chat_id, `Mahsulot haqida ma'lumotlar:\n\nMahsulot nomi: ${product.name}\nNarxi: ${product.price} so'm`, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "Orqaga", callback_data: `order=view_products=${event[3]}`}]
                ]
            }
        })
    }

})

bot.on("polling_error", (err) => {
    console.log(err.code, err.message, err.stack)
})