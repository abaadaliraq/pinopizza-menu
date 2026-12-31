'use strict';

// Sample prices are integer amounts in Iraqi dinars. Paths are relative to index.html.
const menuData = {
  // Set to true to display prices on screen and in the printable menu.
  "showPrices": false,
  "cover": {
    "path": "assets/images/cover.webp",
    "alt": "Wood-fired Margherita pizza with mozzarella and basil",
    "placeholder": "Cover photograph pending"
  },
  "categories": [
    {
      "id": "pizza",
      "en": "Pizza",
      "ar": "بيتزا",
      "items": [
        {
          "en": "Margherita",
          "ar": "مارغريتا",
          "descriptionEn": "Tomato, fior di latte and fresh basil.",
          "descriptionAr": "طماطم وموزاريلا فيور دي لاتيه وريحان طازج.",
          "price": 0,
          "garnish": "assets/art/pizza-margherita.webp",
          "image": {
            "path": "assets/images/pizza/margherita.webp",
            "alt": "Margherita",
            "placeholder": "Photo pending · Margherita"
          }
        },
        {
          "en": "Beef Pepperoni",
          "ar": "بيبروني اللحم",
          "descriptionEn": "Beef pepperoni, melted mozzarella and tomato.",
          "descriptionAr": "بيبروني لحم بقري وموزاريلا ذائبة وصلصة طماطم.",
          "price": 0,
          "garnish": "assets/art/pizza-beef-pepperoni.webp",
          "image": {
            "path": "assets/images/pizza/beef-pepperoni.webp",
            "alt": "Beef Pepperoni",
            "placeholder": "Photo pending · Beef Pepperoni"
          }
        },
        {
          "en": "Quattro Formaggi",
          "ar": "أربعة أجبان",
          "descriptionEn": "Mozzarella, fontina, gorgonzola and Parmesan.",
          "descriptionAr": "موزاريلا وفونتينا وغورغونزولا وبارميزان.",
          "price": 0,
          "garnish": "assets/art/pizza-quattro-formaggi.webp",
          "image": {
            "path": "assets/images/pizza/quattro-formaggi.webp",
            "alt": "Quattro Formaggi",
            "placeholder": "Photo pending · Quattro Formaggi"
          }
        },
        {
          "en": "Chicken & Mushroom",
          "ar": "الدجاج والفطر",
          "descriptionEn": "Roasted chicken, sliced mushrooms and mozzarella.",
          "descriptionAr": "دجاج مشوي وشرائح فطر وجبن موزاريلا.",
          "price": 0,
          "garnish": "assets/art/pizza-chicken-mushroom.webp",
          "image": {
            "path": "assets/images/pizza/chicken-mushroom.webp",
            "alt": "Chicken & Mushroom",
            "placeholder": "Photo pending · Chicken & Mushroom"
          }
        },
        {
          "en": "Vegetarian",
          "ar": "بيتزا الخضروات",
          "descriptionEn": "Roasted peppers, zucchini, olives and red onion.",
          "descriptionAr": "فلفل مشوي وكوسا وزيتون وبصل أحمر.",
          "price": 0,
          "garnish": "assets/art/pizza-vegetarian.webp",
          "image": {
            "path": "assets/images/pizza/vegetarian.webp",
            "alt": "Vegetarian",
            "placeholder": "Photo pending · Vegetarian"
          }
        },
        {
          "en": "BBQ Chicken",
          "ar": "دجاج باربكيو",
          "descriptionEn": "Chicken, red onion and smoky barbecue glaze.",
          "descriptionAr": "دجاج وبصل أحمر وصلصة باربكيو مدخنة.",
          "price": 0,
          "garnish": "assets/art/pizza-bbq-chicken.webp",
          "image": {
            "path": "assets/images/pizza/bbq-chicken.webp",
            "alt": "BBQ Chicken",
            "placeholder": "Photo pending · BBQ Chicken"
          }
        }
      ]
    },
    {
      "id": "pasta",
      "en": "Pasta",
      "ar": "باستا",
      "items": [
        {
          "en": "Fettuccine Alfredo",
          "ar": "فيتوتشيني ألفريدو",
          "descriptionEn": "Ribbon pasta in a silky Parmesan cream sauce.",
          "descriptionAr": "شرائط باستا بصلصة كريمية ناعمة بالبارميزان.",
          "price": 0,
          "image": {
            "path": "assets/images/pasta/fettuccine-alfredo.webp",
            "alt": "Fettuccine Alfredo",
            "placeholder": "Photo pending · Fettuccine Alfredo"
          }
        },
        {
          "en": "Spaghetti Bolognese",
          "ar": "سباغيتي بولونيز",
          "descriptionEn": "Spaghetti with slow-cooked beef ragù and Parmesan.",
          "descriptionAr": "سباغيتي بصلصة لحم بقري مطهوة على نار هادئة وبارميزان.",
          "price": 0,
          "image": {
            "path": "assets/images/pasta/spaghetti-bolognese.webp",
            "alt": "Spaghetti Bolognese",
            "placeholder": "Photo pending · Spaghetti Bolognese"
          }
        },
        {
          "en": "Penne Arrabbiata",
          "ar": "بيني أرابياتا",
          "descriptionEn": "Penne in a lively tomato, garlic and chili sauce.",
          "descriptionAr": "بيني بصلصة الطماطم والثوم والفلفل الحار.",
          "price": 0,
          "image": {
            "path": "assets/images/pasta/penne-arrabbiata.webp",
            "alt": "Penne Arrabbiata",
            "placeholder": "Photo pending · Penne Arrabbiata"
          }
        },
        {
          "en": "Chicken Pesto Pasta",
          "ar": "باستا الدجاج والبيستو",
          "descriptionEn": "Fusilli with grilled chicken and fragrant basil pesto.",
          "descriptionAr": "فوسيلي مع دجاج مشوي وصلصة بيستو الريحان.",
          "price": 0,
          "image": {
            "path": "assets/images/pasta/chicken-pesto.webp",
            "alt": "Chicken Pesto Pasta",
            "placeholder": "Photo pending · Chicken Pesto Pasta"
          }
        },
        {
          "en": "Spaghetti Pomodoro",
          "ar": "سباغيتي بومودورو",
          "descriptionEn": "Spaghetti with tomatoes, fresh basil and olive oil.",
          "descriptionAr": "سباغيتي بالطماطم والريحان الطازج وزيت الزيتون.",
          "price": 0,
          "image": {
            "path": "assets/images/pasta/spaghetti-pomodoro.webp",
            "alt": "Spaghetti Pomodoro",
            "placeholder": "Photo pending · Spaghetti Pomodoro"
          }
        },
        {
          "en": "Four Cheese Pasta",
          "ar": "باستا أربعة أجبان",
          "descriptionEn": "Rigatoni in a creamy blend of four Italian cheeses.",
          "descriptionAr": "ريغاتوني بصلصة كريمية من أربعة أجبان إيطالية.",
          "price": 0,
          "image": {
            "path": "assets/images/pasta/four-cheese.webp",
            "alt": "Four Cheese Pasta",
            "placeholder": "Photo pending · Four Cheese Pasta"
          }
        }
      ]
    }
  ]
};

