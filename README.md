# Hola Brownie

A mobile dessert menu built with HTML, CSS and JavaScript. Customers browse the menu, add desserts to a cart and review a prefilled WhatsApp message before sending their order.

## Preview

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [the menu](http://127.0.0.1:8000/). The storefront can read product data from Supabase. Use a separate test configuration when developing against a database.

## Check the customer flow

1. Open the menu on a narrow screen and choose a category.
2. Add two items, change a quantity and compare the total against the listed prices.
3. Open checkout and verify that the WhatsApp draft matches the cart. Close the draft without sending it during tests.

The site prepares the message. A WhatsApp click alone does not confirm an order or payment.
