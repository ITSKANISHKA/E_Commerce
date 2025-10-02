// const mongoose=require('mongoose');
// const Product=require('./models/Product');
// const products=[
//     {
//         name:"Iphone 14pro",
//         img:"https://m.media-amazon.com/images/I/71d7rfSl0wL.jpg",
//         price:130000,
//         desc:"very costly, aukaat ke bahaar"
//     },{
//         name:"MacBook mc pro",
//         img:"https://icon2.cleanpng.com/lnd/20240416/vry/transparent-iphone-15-pro-max-iphone-11-smartphone-camera-tech-black-iphone-11-with-camera-in-focus661f10098bf4a3.98402135.webp",
//         price:250000,
//         desc:"ye to bilkul aukkat ke bahar"
//     },{name:"Samsung Galaxy S23 Ultra",
//         img:"https://icon2.cleanpng.com/lnd/20240416/vry/transparent-iphone-15-pro-max-iphone-11-smartphone-camera-tech-black-iphone-11-with-camera-in-focus661f10098bf4a3.98402135.webp",
//         price:200000,
//         desc:"ye bhi bahut costly hai"

//     },{
//         name:"OnePlus 11R",
//         img:"https://icon2.cleanpng.com/lnd/20240416/vry/transparent-iphone-15-pro-max-iphone-11-smartphone-camera-tech-black-iphone-11-with-camera-in-focus661f10098bf4a3.98402135.webp",
//         price:45000,
//         desc:"ye to sasta hai"

//     },{
//         name:"Fridge",
//         img:"C:\Users\dell\OneDrive\Desktop\images.jpeg",
//         price:30000,
//         desc:"ghar ke kaam ke liye"

//     },{
//         name:"Washing Machine",
//         img:"https://icon2.cleanpng.com/lnd/20240416/vry/transparent-iphone-15-pro-max-iphone-11-smartphone-camera-tech-black-iphone-11-with-camera-in-focus661f10098bf4a3.98402135.webp",
//         price:25000,
//         desc:"ghar ke kaam ke liye"

//     },{
//         name:"Air Conditioner",
//         img:"https://icon2.cleanpng.com/lnd/20240416/vry/transparent-iphone-15-pro-max-iphone-11-smartphone-camera-tech-black-iphone-11-with-camera-in-focus661f10098bf4a3.98402135.webp",
//         price:35000,
//         desc:"ghar ke kaam ke liye"

//     }
// ]
// async function seedDB(){
//     await Product.insertMany(products);
//     await Product.deleteMany({});
// // await Product.insertMany(seedProducts);
//     console.log("data saved successfully");
// }

// module.exports=seedDB;



const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
    {
        name: "Iphone 14pro",
        img: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121031-iphone-16-pro.png",
        price: 130000,
        desc: "very costly, aukaat ke bahaar"
    },
    {
        name: "MacBook mc pro",
        img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFjYm9vayUyMHByb3xlbnwwfHwwfHx8MA%3D%3D",
        price: 250000,
        desc: "ye to bilkul aukkat ke bahar"
    },
    {
        name: "Samsung Galaxy S23 Ultra",
        img: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBw8QEhUPDxAPDw8PERAPDw8PFQ8PDxAPFREWFhURFRUYHSggGBomHRUWITEhJSkrLi4uFx8zODMtNyktLisBCgoKDg0OFRAPFS0dFh0rKystKy0tKy0tKysrKysrLS0rLSsrLS03Ky0tKy0tKy0tLSsrLSstKysrKystKy0rK//AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAQUBAQAAAAAAAAAAAAAABAEDBQcIAgb/xABMEAABAwIABgoOCAQGAwAAAAAAAQIDBBEFEhMhMVEHCEFhcXKBkbHRBhQWIiMzNFNUdZKTs8EVMjVVdKGi8CRSssRCYoKEw/FDY3P/xAAZAQEBAQEBAQAAAAAAAAAAAAAAAQIDBAX/xAAhEQEBAQEAAQQCAwAAAAAAAAAAARECAwQSMUETISIyYf/aAAwDAQACEQMRAD8A3iAALNRVRx2ykjI8bMmO5rb8F9JZ+lqb0iD3kfWar2f/AK9BwVv9uaqxE1JzFHVP0tS+kQe8j6x9LUvpEHvI+s5VxG6m8tiuImpOFLKgwdU/S1L6RB7yPrKfS1L6RB7yPrOV8RNScyDETUnMgwdUphWm9Ig95H1ntMIQLomi9tnWcqNYl9CcyGKV7rJ3y6NajB2D2/D52L22dY7eh87F7bes48xna151KY7ta86j20didvQ+di9tnWO3ofOxe2zrOO8o7WvOoyjv5nc6jB2J29D52L22dY7fh87F7bOs46WV38zudQr3JmVVum+qjB2GuEYPPQ+2zrH0lT+fh9tnWcd5R2tedRlHa151GDsT6Sp/Pw+2zrH0lT+fh9tnWcd47ta86hJHa151GDsT6Sp/Pw+2zrL8UrXpjMc1zV0OaqOTnQ41bI7WvOp0JsDqq0VQ5VVVXCM6qq51VclDnVSDZIAAAAAAAAAAAADT+z/9eg/3v9uapkdZL6v+jau2A+vQf73+3NUvbdLayiC1r3uRqZ3PcjURVRExlWyXVcyaUzqXKKazsV31VzLrRUPL0c26Z8+Zd26Hqmgut10J+e8BLkdioq6iCtS7TfktmJz0vdF3dJDWkdozcIEynkxkRTHtbmTgQyEDMVET93IkTbtbwIdPHNqVbbGVyJJawvtjQ9E8bGscsIWEyeRQLTj8JrDvjLatsZZ9ORpoDn14rGpUAFx8di2pxsxQFAQemnQuwL5DP6wn+FCc8tOhtgTyGf1hP8KElVsoAEAAAAAAAAAAAae2wC9/QcFb/bmqjZ+z/K1Z6JiL3zI6pzk1Ne6FGry5N/Maue+yKupL/L5lHpbaFciby3+RXfvdNafvMY2JivciXaiqqIrnrisbdbXcu4mfSXqKfFWy/VddHJucKATD6elr8Fpg18L4FXCKvVWS4vffXu1ySXzNRuZW7qpoz3PlpFxUXdsQ8pJZX3zNVEXOiZ13t0DINIMT7NTgJlG/Gsq79+Yhwt71OBDt4flnp6yy7x6bUOKJGekiPVNYXWVbt4kR1abreYipEekYblsMZBisdoXPqXMeZqRSKxCZTzqmbSmpTrMvyjF1FKY6WJUPr1hZImbMurdMRW0St0ocPN6f9bGp0wSgvzRWLCng6lny2NOh9gTyCf1hP8KE54adB7AUzVoqliL37a+Vzm7qNdFFiry4q8xmq2cACAAAAAAAAAAANG7PPltP+G/5XmuXIipZdCpY2Ls8r/HU/wCF/wCV5rsoguic3XbRdNCoXaanW6OclkTOiayQsiN0usu9pPSWXOi3TWAVL6d0ivpnX0pbTu9BKAHukbZUTh6FI9K3vG8CF+Nc4omeDbwHo9P/AGrPSrWFxsZeZGX2RHvkjCMkR7SAmMhLrYTWRWP7XPSQGSSA9drlyGIESKnWTVYkjbOTP+85VYD1E2ymubiY+cwlQqxd5dCmFmjspsKrpEe2y6F3f5XHx2EaVWqrVSyoeT1PinzF5rFsTOb12vi+DrvxTP6FNFomc3nte/F134pn9Cnzq6NuAAgAAAAAAAAAADRmzy1e3qdbLZaVERdxVSWS6IvKnOhrl7rIq6k+dvmbU2wXjKDi13TTGrM2hdCpZSjHJZdKrjZrIm7vEmnkRkiol8VcyovB+0PPaz2rdqX1Kl1/6LsUCouO/Te9t2++X9Z/qL6pbNqzAoVCqtJGD2eDZxUI7SdgxvgmcVDt4L/KpUiOMkxxiJhKjYev3JjyyIkMiLkcZJZEX3riw2EutpyVHEX2RD8i4xy05bdTGZSAo6nJ+QxjaeNF71dC5jAdklAqtV9u+jzO32a/3uKfWZCxYwrAitR6pdF8G9NaKmb5pzGue/d/G/adc/bVEzLKbv2vaeCrvxTP6FNOYRp8nI6Nf8LlRF1puLzWN4bBMrWYPqHPc1jUwhUXc5UaieCh3VPn+XnKRs4EejrYZkVYZY5Ua7FcsTmyI12KjsVVauZbOattTk1kg5KAAAAAAAAAADSWz9U41VSQ2tkoZpMa/wBbKva21ty2R/VvGtDYWzz5fB+Eb8aU16WAVKAoqAAPTTJ4JTwMfFQxbdJmcDp4GPiJ0nTxX9kTomEyJhZiaTYWnb3NYuRRkuOM8xMJkTCXpcUZGX2xntrC+yMnuTFtkZ7yRfYwuNYZ9wgSQEWqgxo3s3Vaqpxkzp+aGZfGRHMsoneXVzWqeyWLv2SfztsvC1epU5iTSNp1wZO56K2piwkiROu9coySJcaJG/VaqYquVd3FTUX+yuC0ap5uZW8nfJ8kK4EocrgjCT0S7qaupKhN5O+jevsyOXkL6n+2ucbb2HsPR1FG2lRrmzUjG5VVRqNc18kqMVFRc6okdl5D740RsKV+JXZJV72eGWO2t7cWRvM1kvOb3PMoAAAAAAAAAANLbYGFqT0UiJ3746pjnbqtY6FWpyLI/wBo1ebT2wfjKDi13TTmrCwVBQqVAqUAHuNLqZzAqeAi4idKmEgWzk5egz2A2+Ai4ifM1x8tcsnC0nQtI8LSfC03a2vQtJkbS1E0lxtM2i4xhfY0oxpea0moNaXEaVRD2iDUeHNIUzc5kFQgzkaj4Hswj72b/wCjV53p1n1OxHgdlTgjCMVu/qp6unV3+3YjN7Mr1U+a7LV72XfkanM5Oo+62AvIJ/WNR8KE6eb6c2qewTCCw1dNNoxZoVdfNitc5I5F5GPedRHLnZLQdr4Qqqb6qNqZkbbNixyqr2W4GyNOk+x+v7ZpYKjz8EUqpuormIqou+iqqHAZAAAAAAAAAAAaZ2wfjKDi13TTmrDae2E8ZQcWu6ac1WWCoKAqKgAD0zSfS4CT+Hi4idKnzLNJ9TgBP4eLiJ0qXn5ajLwIT4UIcKE6FDVbSokJkaEeJCVGhkX2IXmoW2IXmkZemtPSIEKlR5eY+ocTJXGIwlLZq7+bnLJtWV8V2USXbxnq7p6zYOwF5BP6xqPhQmseyOa7sX+VPzXP1GztgLyCf1hUfChN+b6ZfG7NVDksJ5VEslVTxSX1yxqsbuZrY+c2VsR12Vwc1mNjOglmiXeRXZVjeRkrU5D5zZ+oLw0tUiZ45pKdy6myx4915YUTlLewRX+UU6qllbFMxN1XIro5F5sicBtsAAAAAAAAAAaZ2wnjKDi13TTmqjau2E8ZQcWu6ac1UWCoKAqKgoAPbNJ9X2P+TxcROlT5Nmk+t7HvJouInSpeflYzMBOhIUBPhNVpLiJUZGjQlxmTV9heaWWF1FCLiFHKeMY8OcEeJ3nz+GKhERVXQ1LqZaqlsh8R2T13/jRd93yT58x14g+awnNdVVdK3U3BsA+QT+sKj4UJpCul0m79gHyCf1hUfChM+X6Gd2WaDL4KqdcLW1Kb2Rekjv0tcnKar2H67JYRiTcmbLAq7iI9mUT9ULE5TfldTNmjfC9LslY+Nya2uarV/JTlvANS6kqGPetn0szHS21wSosjf0OTlOI6rBRFKgAAAAAAAAaY2wvjKDi13TTmqjau2F8ZQcWu6ac1UWIqCgKKgoAPbNJ9X2Pr/DxcROlT5OPSh9PgF/gIuInSpribR9DApPhUxMMhPhkOl5XWSjUlMUgRyEhkhjDU1rj3jERJCqyjBIc8sSzFiScxmEcJNjS66dxN1SznUeMN4TSJuty/VTf18Br6vqFVVVVuq3VV1qTcKVrnqrnLnX8k1GBqZDvOcjOo1Q+9+A31sAfZ8/rCo+FCc/yLp4DoDYA+z5/WE/woTzeS/tqNmHNHZ7RJT4Vqo7WY6fLJqVs7WyOVN7Ge5OQ6XNG7PFDiVkFQmiop3RrqxoZL34bTJzHNW1+wquWegppXLd6wMZIuuViYj/1NcZs19sJ1+UoXRLmWCd6In+WRGyKvtukTkNggAAAAAAAAaY2wvjKDi1vTTmqTa22F8ZQcWu6ac1SWIqCgKKgoW0nTNmXPfVmtrAvs0oZ3A0toY+L8z5yCdFVMy7n5mUwdNaNiakOvgm9VK+lhmJsM587FUEuOqPTeE19HFUEhlQfOx1ZfZV75i+M1n0qTy+qMGtchGnrFXdJ+M1lKzCaNzJnX8j52vqlddVW6luecxlVOdJzImrNXKYyV5dmluRHqc++sWKKuk6B2APs+f1hP8KE59Q6C2v8A9nz+sJ/hQnl6abNNa7O9Dj0UU6aaepZjL/65GuYqe0sfMbKPntkLB/bGDauJExnZB8jE1yReEYntMQyrW2wRW4tRNAqr4aFJETcRYZM/KvbH6d43Uc3bF+EMjhCndezXyJE7fSVjo2p7bo15DpEAAAAAAAADTG2F8ZQcWt6ac1SbW2wvjKDi1vTTmqCxFQAUDyjE1JzIegBWNqXTMmkuUi943gPEelDzTO7xvAd/T3OqnXwnxvUlRvIEb/3vkhkttHBc9uuadG/cVVTQt9w9JNnzLyaSGrvz07x5SXnW+8TYMg+ot+8+cjS1O6RpJU18mohyzb5m9RV+eoMdNMqnmWYjOcceu1kVe4tqLlFPP1dairToLa//AGfP6wn+FCc+tOgtr99nz+sJ/hQmK02aUc1FRUXOipZU1oVBkcpLE6jqXxtTv6SeSNl918Eq4i87GqdU007ZGNkbnbI1r2rra5Lp0nPGytRJT4WmVNE6Q1SJa1sZuI5N+7o3L/qNy7G1ak2DaZUv4KPtZcZbreByxX5UYi8CoB9MAAAAAAADTG2G8ZQcWt6ac1QbX2w3jKDi1vTTmqCoAAoAAD1HpQtxL3reAuR6UIzHd6m8b8dylSo3lzKZ/wBpuEPKlFlO/vZxPyyfvWeFqCCsh5c8l7TEh0xYfIW1ceFUxelxVynm4uUMWqFADKqtOg9r99nzesJ/hQnPjPkdBbX77Pm9YT/ChM1WzgAQaa2faC0lLUon1mTU7132q18afnKZnYMr8enngVbrHKyVE1MkjRtvahevKZHZowdlsGPkRLupZYqhOC+TevI2Ry8h8RsGVqtrHw/4Zqd6/wCuORisTmfIBvIAAAAAAAGmNsN4yg4tb005qc6vwtgOkq8XtqninyeNiLI1HKzGtjIi6UvipfgQxvcLgn0Cm9hCjmIHTydg+CfQKb2EHcPgn0Cl920aOYQdPdw+CfQKX3bSvcRgn7vpPdsGjmKPSnCY1ZkRLZ8x1gnYTgr0Cl920qvYXgr0Ck92zqGjkzLp+7Fcun7sdY9xWCvQKT3bOodxWCvQKT3TOovuqY5Ny6DLIdZdxOCfu+k90zqHcTgn7vo/dM6h7qY5MyqDKodZdxGCfu+j91H1DuIwT930fuo+omq5MyiDHQ6z7iME/d9H7qPqHcRgn7vpPdM6ho5Mx0GUQ6z7h8E+gUnu2juIwT6BS+7aNHJrZE3zoTa/fZ83rCf4UJ9d3EYJ9ApPdtMrg3BlPTMydNDHBGrlerImtY1XrpcqJpXMmfeIJYAAjYToWVEMlPKl4543xPT/ACvarV6TTOxj2OVVLhd0MzVRaWKV73aGyMd4OORutrs6pqxVRc6G7y3kWY2UxW5TFxMeyY+Je+LfTa+ewFwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/9k=",
        price: 200000,
        desc: "ye bhi bahut costly hai"
    },
    {
        name: "OnePlus 11R",
        img: "https://m.media-amazon.com/images/I/61amb0CfMGL._SL1500_.jpg",
        price: 45000,
        desc: "ye to sasta hai"
    },
    {
        name: "Fridge",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gyWThPpOVaFyQabbcjlfLdMGURSsY3aVgw&s",
        price: 30000,
        desc: "ghar ke kaam ke liye"
    },
    {
        name: "Washing Machine",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwzo5KwBYAnxjsVsmMiZWqaZsBjLSODvHzRw&s",
        price: 25000,
        desc: "ghar ke kaam ke liye"
    },
    {
        name: "Air Conditioner",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbiQ9BeTeYm3zSWWwFdq1fFKlMe3g0TtdSiw&s",
        price: 35000,
        desc: "ghar ke kaam ke liye"
    }
];

async function seedDB() {
    await Product.deleteMany({});   
    await Product.insertMany(products);  
    console.log("Data saved successfully ✅");
}

module.exports = seedDB;
